import { Hono } from "hono";
import { Database } from "bun:sqlite";
import { mkdirSync } from "node:fs";
import path from "node:path";

const PORT = Number(process.env.PORT || 56332);
const HOST = process.env.HOST || "127.0.0.1";
const MAX_HTML_BYTES = 2_000_000;
const FETCH_TIMEOUT_MS = 8_000;
const CHUNK_MAX = 700;

mkdirSync(path.join(import.meta.dir, "data"), { recursive: true });
const db = new Database(path.join(import.meta.dir, "data", "crawler.db"));
db.exec(`
  PRAGMA journal_mode = WAL;
  CREATE TABLE IF NOT EXISTS pages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    url TEXT UNIQUE NOT NULL,
    title TEXT,
    host TEXT,
    text_length INTEGER,
    chunk_count INTEGER,
    crawled_at TEXT DEFAULT (datetime('now'))
  );
  CREATE TABLE IF NOT EXISTS chunks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    page_id INTEGER NOT NULL REFERENCES pages(id) ON DELETE CASCADE,
    chunk_index INTEGER NOT NULL,
    content TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS idx_chunks_page ON chunks(page_id);
`);

let useFts = true;
try {
  db.exec(`
    CREATE VIRTUAL TABLE IF NOT EXISTS chunks_fts USING fts5(content);
    CREATE TRIGGER IF NOT EXISTS chunks_fts_insert AFTER INSERT ON chunks BEGIN
      INSERT INTO chunks_fts(rowid, content) VALUES (new.id, new.content);
    END;
    CREATE TRIGGER IF NOT EXISTS chunks_fts_delete AFTER DELETE ON chunks BEGIN
      DELETE FROM chunks_fts WHERE rowid = old.id;
    END;
  `);
} catch {
  useFts = false;
}

function isAllowedUrl(raw: string): URL | null {
  let u: URL;
  try {
    u = new URL(raw);
  } catch {
    return null;
  }
  if (u.protocol !== "http:" && u.protocol !== "https:") return null;
  const h = u.hostname.toLowerCase();
  if (!h || h.includes(":")) return null;
  if (h === "localhost" || h.endsWith(".localhost") || h.endsWith(".local") || h.endsWith(".internal")) return null;
  if (/^(127\.|10\.|192\.168\.|169\.254\.|0\.)/.test(h)) return null;
  if (/^172\.(1[6-9]|2\d|3[01])\./.test(h)) return null;
  return u;
}

function decodeEntities(s: string): string {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

const BLOCK_SELECTOR = "p,br,div,li,h1,h2,h3,h4,h5,h6,td,th,blockquote,section,article";

async function extract(html: string): Promise<{ title: string; text: string }> {
  const clean = html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ");

  let title = "";
  const m = clean.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  if (m) title = decodeEntities(m[1]).replace(/\s+/g, " ").trim();

  const parts: string[] = [];
  await new HTMLRewriter()
    .on(BLOCK_SELECTOR, {
      element() {
        parts.push("\n");
      },
    })
    .on("*", {
      text(t) {
        parts.push(t.text);
        if (t.lastInTextNode) parts.push(" ");
      },
    })
    .transform(new Response(clean))
    .text();

  const text = parts
    .join("")
    .replace(/[ \t]+/g, " ")
    .replace(/\s*\n\s*/g, "\n")
    .replace(/\n{2,}/g, "\n")
    .trim();

  return { title, text };
}

function chunkText(text: string, max = CHUNK_MAX): string[] {
  const chunks: string[] = [];
  let cur = "";
  const pushChunk = () => {
    if (cur.trim()) chunks.push(cur.trim());
  };
  for (const para of text.split(/\n+/)) {
    const p = para.trim();
    if (!p) continue;
    if ((cur + " " + p).trim().length <= max) {
      cur = cur ? cur + " " + p : p;
      continue;
    }
    pushChunk();
    if (p.length <= max) {
      cur = p;
      continue;
    }
    cur = "";
    for (const sentence of p.split(/(?<=[.!?])\s+/)) {
      if ((cur + " " + sentence).length > max) {
        pushChunk();
        cur = sentence;
      } else {
        cur = cur ? cur + " " + sentence : sentence;
      }
    }
  }
  pushChunk();
  return chunks;
}

const app = new Hono();

app.get("/api/health", (c) => {
  const pages = (db.query("SELECT COUNT(*) AS n FROM pages").get() as any).n;
  const chunks = (db.query("SELECT COUNT(*) AS n FROM chunks").get() as any).n;
  return c.json({ ok: true, useFts, pages, chunks });
});

app.post("/api/crawl", async (c) => {
  const body = await c.req.json().catch(() => null);
  const u = isAllowedUrl(String(body?.url || ""));
  if (!u) return c.json({ error: "Invalid or blocked URL" }, 400);

  let res: Response;
  try {
    res = await fetch(u.toString(), {
      redirect: "follow",
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      headers: {
        "user-agent": "CRWLR-Bot/0.1 (research prototype; ethical crawling)",
        accept: "text/html",
      },
    });
  } catch (e) {
    return c.json({ error: "Fetch failed", detail: String(e) }, 502);
  }
  if (!res.ok) return c.json({ error: `Target returned HTTP ${res.status}` }, 502);
  const ct = res.headers.get("content-type") || "";
  if (!ct.includes("text/html")) return c.json({ error: `Unsupported content-type: ${ct || "unknown"}` }, 415);

  let html = await res.text();
  if (html.length > MAX_HTML_BYTES) html = html.slice(0, MAX_HTML_BYTES);

  const { title, text } = await extract(html);
  if (text.length < 50) return c.json({ error: "No readable content extracted" }, 422);

  const chunks = chunkText(text);
  const existing = db.query("SELECT id FROM pages WHERE url = ?").get(u.toString()) as any;
  if (existing) {
    db.query("DELETE FROM chunks WHERE page_id = ?").run(existing.id);
    db.query("DELETE FROM pages WHERE id = ?").run(existing.id);
  }
  const info = db
    .query("INSERT INTO pages (url, title, host, text_length, chunk_count) VALUES (?, ?, ?, ?, ?)")
    .run(u.toString(), title || u.hostname, u.hostname, text.length, chunks.length);
  const pageId = Number(info.lastInsertRowid);
  const insert = db.prepare("INSERT INTO chunks (page_id, chunk_index, content) VALUES (?, ?, ?)");
  db.transaction(() => {
    chunks.forEach((content, i) => insert.run(pageId, i, content));
  })();

  return c.json({
    ok: true,
    pageId,
    url: u.toString(),
    title,
    textLength: text.length,
    chunkCount: chunks.length,
  });
});

app.get("/api/pages", (c) => {
  const pages = db
    .query("SELECT id, url, title, host, text_length AS textLength, chunk_count AS chunkCount, crawled_at AS crawledAt FROM pages ORDER BY crawled_at DESC")
    .all();
  return c.json({ pages });
});

app.get("/api/pages/:id", (c) => {
  const id = Number(c.req.param("id"));
  const page = db
    .query("SELECT id, url, title, host, text_length AS textLength, chunk_count AS chunkCount, crawled_at AS crawledAt FROM pages WHERE id = ?")
    .get(id) as any;
  if (!page) return c.json({ error: "Page not found" }, 404);
  const chunks = db
    .query("SELECT id, chunk_index AS chunkIndex, content FROM chunks WHERE page_id = ? ORDER BY chunk_index")
    .all(id);
  return c.json({ page, chunks });
});

app.get("/api/search", (c) => {
  const q = (c.req.query("q") || "").trim();
  if (!q) return c.json({ error: "Missing q" }, 400);

  if (useFts) {
    try {
      const match = q
        .replace(/["*()]/g, " ")
        .split(/\s+/)
        .filter(Boolean)
        .map((w) => `"${w}"*`)
        .join(" ");
      if (match) {
        const rows = db
          .query(
            `SELECT ch.id, ch.content, p.id AS pageId, p.url, p.title,
                    snippet(chunks_fts, 0, '', '', '…', 16) AS snippet,
                    bm25(chunks_fts) AS rank
             FROM chunks_fts f
             JOIN chunks ch ON ch.id = f.rowid
             JOIN pages p ON p.id = ch.page_id
             WHERE chunks_fts MATCH ?
             ORDER BY rank LIMIT 10`
          )
          .all(match);
        if (rows.length) return c.json({ mode: "fts", results: rows });
      }
    } catch {}
  }
  const rows = db
    .query(
      `SELECT ch.id, ch.content, p.id AS pageId, p.url, p.title,
              substr(ch.content, 1, 200) AS snippet
       FROM chunks ch JOIN pages p ON p.id = ch.page_id
       WHERE ch.content LIKE ?
       ORDER BY p.id DESC, ch.chunk_index LIMIT 10`
    )
    .all(`%${q}%`);
  return c.json({ mode: "like", results: rows });
});

Bun.serve({ hostname: HOST, port: PORT, fetch: app.fetch });
console.log(`crawler API listening on ${HOST}:${PORT} (fts=${useFts})`);
