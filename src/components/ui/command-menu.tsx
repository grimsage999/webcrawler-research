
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
  Command,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const { toast } = useToast();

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
  const filterResults = (items) => {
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
      />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Navigation">
          {filterResults(navigationItems).map((item, index) => (
            <CommandItem
              key={`nav-${index}`}
              onSelect={() => runCommand(item.action)}
            >
              {item.icon}
              <span>{item.name}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Tools">
          {filterResults(toolItems).map((item, index) => (
            <CommandItem
              key={`tool-${index}`}
              onSelect={() => runCommand(item.action)}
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
