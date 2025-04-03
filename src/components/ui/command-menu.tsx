
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import {
  Home,
  Search,
  FileText,
  BookOpen,
  Layers,
  Settings,
  HelpCircle,
  Layout,
  Globe,
  History,
  Bookmark,
  BarChart,
  AlignLeft,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

// Interface for recent research items
interface ResearchItem {
  id: string;
  url?: string;
  keywords?: string;
  timestamp: Date;
  status: string;
  title?: string;
  type?: "url" | "keyword";
}

export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [recentResearch, setRecentResearch] = useState<ResearchItem[]>([]);
  const navigate = useNavigate();
  const { toast } = useToast();

  // Load recent research from localStorage
  useEffect(() => {
    const savedResearch = localStorage.getItem("webcrawler-research-history");
    if (savedResearch) {
      try {
        const parsedResearch = JSON.parse(savedResearch);
        const researchWithProperDates = parsedResearch.map((item: any) => ({
          ...item,
          timestamp: new Date(item.timestamp || item.date), // Handle both timestamp and date fields
          type: item.type || (item.url ? "url" : "keyword")
        }));
        setRecentResearch(researchWithProperDates);
      } catch (e) {
        console.error("Failed to parse saved research:", e);
      }
    }
  }, []);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runCommand = (command: () => void) => {
    setOpen(false);
    setSearchQuery("");
    command();
  };

  // Filter results based on search query
  const filterResults = (items: any[]) => {
    if (!searchQuery) return items;
    return items.filter(item => 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()));
  };

  // Define navigation items
  const navigationItems = [
    { name: "Home", icon: <Home className="mr-2 h-4 w-4" />, action: () => navigate("/") },
    { name: "Research", icon: <Search className="mr-2 h-4 w-4" />, action: () => navigate("/research") },
    { name: "Sources", icon: <FileText className="mr-2 h-4 w-4" />, action: () => navigate("/sources") },
    { name: "Tools", icon: <Layers className="mr-2 h-4 w-4" />, action: () => navigate("/tools") },
  ];

  const toolItems = [
    { 
      name: "All Tools", 
      icon: <Layout className="mr-2 h-4 w-4" />, 
      action: () => {
        navigate("/tools");
        toast({ description: "Tools section opened" });
      }
    },
    { 
      name: "Templates", 
      icon: <FileText className="mr-2 h-4 w-4" />, 
      action: () => {
        navigate("/tools");
        toast({ description: "Templates section opened" });
      }
    },
    { 
      name: "Citations", 
      icon: <BookOpen className="mr-2 h-4 w-4" />, 
      action: () => {
        navigate("/tools");
        toast({ description: "Citations tools opened" });
      }
    },
  ];

  const researchItems = [
    { 
      name: "URL Research", 
      icon: <Globe className="mr-2 h-4 w-4" />, 
      action: () => {
        navigate("/research");
        toast({ description: "Ready to research a new website" });
      }
    },
    { 
      name: "Keyword Research", 
      icon: <AlignLeft className="mr-2 h-4 w-4" />, 
      action: () => {
        navigate("/research");
        toast({ description: "Ready to research keywords" });
      }
    },
    { 
      name: "Research History", 
      icon: <History className="mr-2 h-4 w-4" />, 
      action: () => {
        navigate("/research");
        toast({ description: "Research history displayed" });
      }
    },
    { 
      name: "Saved Sources", 
      icon: <Bookmark className="mr-2 h-4 w-4" />, 
      action: () => {
        navigate("/sources");
        toast({ description: "Viewing saved sources" });
      }
    },
    { 
      name: "Analytics", 
      icon: <BarChart className="mr-2 h-4 w-4" />, 
      action: () => {
        navigate("/research");
        toast({ description: "Research analytics displayed" });
      }
    },
  ];

  // Get recent research (up to 3 items)
  const recentResearchItems = recentResearch.slice(0, 3).map(item => ({
    name: item.title || (item.type === "keyword" ? `Keywords: ${item.keywords}` : `URL: ${item.url}`),
    icon: item.type === "keyword" ? <AlignLeft className="mr-2 h-4 w-4" /> : <Globe className="mr-2 h-4 w-4" />,
    action: () => {
      navigate("/research");
      // Save the last query to localStorage for the Research page to pick up
      localStorage.setItem("webcrawler-last-query", item.keywords || item.url || "");
      toast({ 
        title: "Opening Research",
        description: `Opening research for: ${item.keywords || item.url}` 
      });
    }
  }));

  const supportItems = [
    { 
      name: "Help Center", 
      icon: <HelpCircle className="mr-2 h-4 w-4" />, 
      action: () => toast({ description: "Help documentation opened" }) 
    },
    { 
      name: "Settings", 
      icon: <Settings className="mr-2 h-4 w-4" />, 
      action: () => navigate("/profile") 
    },
  ];

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput 
        placeholder="Type a command or search..." 
        value={searchQuery}
        onValueChange={setSearchQuery}
        className={cn("border-b border-border/40 focus:outline-none focus:border-webcrawler-primary/40")}
      />
      <CommandList className={cn("scrollbar-thin scrollbar-thumb-muted scrollbar-track-transparent")}>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Navigation">
          {filterResults(navigationItems).map((item, index) => (
            <CommandItem
              key={`nav-${index}`}
              onSelect={() => runCommand(item.action)}
              className="cursor-pointer hover:bg-muted/30 transition-colors"
            >
              {item.icon}
              <span>{item.name}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        
        <CommandSeparator />
        <CommandGroup heading="Research">
          {filterResults(researchItems).map((item, index) => (
            <CommandItem
              key={`research-${index}`}
              onSelect={() => runCommand(item.action)}
              className="cursor-pointer hover:bg-muted/30 transition-colors"
            >
              {item.icon}
              <span>{item.name}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        
        {recentResearchItems.length > 0 && (
          <>
            <CommandSeparator />
            <CommandGroup heading="Recent Research">
              {filterResults(recentResearchItems).map((item, index) => (
                <CommandItem
                  key={`recent-${index}`}
                  onSelect={() => runCommand(item.action)}
                  className="cursor-pointer hover:bg-muted/30 transition-colors"
                >
                  {item.icon}
                  <span>{item.name}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </>
        )}

        <CommandSeparator />
        <CommandGroup heading="Tools">
          {filterResults(toolItems).map((item, index) => (
            <CommandItem
              key={`tool-${index}`}
              onSelect={() => runCommand(item.action)}
              className="cursor-pointer hover:bg-muted/30 transition-colors"
            >
              {item.icon}
              <span>{item.name}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Support">
          {filterResults(supportItems).map((item, index) => (
            <CommandItem
              key={`support-${index}`}
              onSelect={() => runCommand(item.action)}
              className="cursor-pointer hover:bg-muted/30 transition-colors"
            >
              {item.icon}
              <span>{item.name}</span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
