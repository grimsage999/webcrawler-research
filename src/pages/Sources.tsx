
import { useEffect, useState } from "react";
import Layout from "@/components/layout/Layout";
import { AuthProps } from "@/types/common";
import { Button } from "@/components/ui/button";
import { PlusCircle, FileText, List, Grid3X3, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

interface SourcesProps extends AuthProps {}

interface Source {
  id: number;
  url: string;
  title: string;
  host: string;
  textLength: number;
  chunkCount: number;
  crawledAt: string;
}

const Sources = ({ isLoggedIn = false }: SourcesProps) => {
  const [viewType, setViewType] = useState<"grid" | "list">("grid");
  const { toast } = useToast();
  
  const [sources, setSources] = useState<Source[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [url, setUrl] = useState("");
  const [crawling, setCrawling] = useState(false);

  const loadSources = async () => {
    try {
      const res = await fetch("/api/pages", { headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setSources(data.pages ?? []);
      setError(null);
    } catch (e) {
      setError(`Could not reach the crawl API (${String(e)}).`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSources();
  }, []);

  const handleViewSource = (source: Source) => {
    window.open(source.url, "_blank", "noopener,noreferrer");
  };

  const handleAddSource = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!url.trim() || crawling) return;
    setCrawling(true);
    try {
      const res = await fetch("/api/crawl", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ url: url.trim() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
      toast({ title: "Source added", description: `${data.title || data.url} — ${data.chunkCount} chunks indexed.` });
      setUrl("");
      await loadSources();
    } catch (err) {
      toast({ title: "Crawl failed", description: String(err instanceof Error ? err.message : err), variant: "destructive" });
    } finally {
      setCrawling(false);
    }
  };

  const formatDate = (s: string) => {
    const d = new Date(s.includes("T") ? s : s.replace(" ", "T") + "Z");
    return isNaN(d.getTime()) ? s : d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
  };

  const tagsFor = (s: Source) => [s.host, `${s.chunkCount} chunks`, `${Math.round(s.textLength / 1000)}k chars`];

  return (
    <Layout isLoggedIn={isLoggedIn}>
      <div className="container mx-auto py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold">Research Sources</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">Browse, manage and organize your research sources.</p>
          </div>
          <div className="mt-4 md:mt-0 flex items-center gap-4">
            <form onSubmit={handleAddSource} className="flex items-center gap-2">
              <Input
                type="url"
                placeholder="https://example.com/article"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="w-64"
                aria-label="URL to crawl"
              />
              <Button type="submit" disabled={crawling || !url.trim()} className="flex items-center gap-2">
                {crawling ? <Loader2 className="h-4 w-4 animate-spin" /> : <PlusCircle className="h-4 w-4" />}
                {crawling ? "Crawling…" : "Add Source"}
              </Button>
            </form>
            <div className="bg-gray-100 dark:bg-gray-800 rounded-md p-1 flex items-center">
              <Button 
                variant={viewType === "grid" ? "default" : "ghost"} 
                size="sm"
                onClick={() => setViewType("grid")}
                className="h-8 w-8 p-0"
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button 
                variant={viewType === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewType("list")}
                className="h-8 w-8 p-0"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
        
        <Tabs defaultValue="all">
          <TabsList>
            <TabsTrigger value="all">All Sources</TabsTrigger>
            <TabsTrigger value="papers">Papers</TabsTrigger>
            <TabsTrigger value="websites">Websites</TabsTrigger>
            <TabsTrigger value="books">Books</TabsTrigger>
          </TabsList>
        </Tabs>

        {loading ? (
          <p className="mt-6 text-sm text-gray-500">Loading sources…</p>
        ) : error ? (
          <p className="mt-6 text-sm text-red-600">{error}</p>
        ) : sources.length === 0 ? (
          <p className="mt-6 text-sm text-gray-500">No sources yet. Paste a URL above to crawl and index your first page.</p>
        ) : viewType === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6 animate-fade-in">
            {sources.map((source) => (
              <div key={source.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow bg-white dark:bg-gray-800">
                <div className="flex items-start">
                  <FileText className="h-5 w-5 mr-2 text-webcrawler-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg">{source.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm mt-1 break-all">
                      {source.url}
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-1">
                  {tagsFor(source).map((tag, idx) => (
                    <span key={idx} className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex justify-between items-center">
                  <span className="text-xs text-gray-500">{formatDate(source.crawledAt)}</span>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="text-webcrawler-primary text-sm hover:underline"
                    onClick={() => handleViewSource(source)}
                  >
                    Open Page
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-6 space-y-3 animate-fade-in">
            {sources.map((source) => (
              <div key={source.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow bg-white dark:bg-gray-800 flex items-center justify-between">
                <div className="flex items-center">
                  <FileText className="h-5 w-5 mr-3 text-webcrawler-primary flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold">{source.title}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-gray-500">{formatDate(source.crawledAt)}</span>
                      <div className="flex gap-1">
                        {tagsFor(source).slice(0, 2).map((tag, idx) => (
                          <span key={idx} className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-full">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => handleViewSource(source)}
                >
                  View
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Sources;
