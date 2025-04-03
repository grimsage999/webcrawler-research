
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
    command();
  };

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Navigation">
          <CommandItem
            onSelect={() => runCommand(() => navigate("/"))}
          >
            <Home className="mr-2 h-4 w-4" />
            <span>Home</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runCommand(() => navigate("/research"))}
          >
            <Search className="mr-2 h-4 w-4" />
            <span>Research</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runCommand(() => navigate("/sources"))}
          >
            <FileText className="mr-2 h-4 w-4" />
            <span>Sources</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runCommand(() => navigate("/tools"))}
          >
            <Layers className="mr-2 h-4 w-4" />
            <span>Tools</span>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Tools">
          <CommandItem
            onSelect={() => runCommand(() => {
              navigate("/tools");
              toast({
                title: "Tools Loading",
                description: "Navigating to the tools section",
              });
            })}
          >
            <Layout className="mr-2 h-4 w-4" />
            <span>All Tools</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runCommand(() => {
              navigate("/tools");
              toast({
                title: "Templates",
                description: "Opening templates section",
              });
            })}
          >
            <FileText className="mr-2 h-4 w-4" />
            <span>Templates</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runCommand(() => {
              navigate("/tools");
              toast({
                title: "Citations",
                description: "Opening citations tools",
              });
            })}
          >
            <BookOpen className="mr-2 h-4 w-4" />
            <span>Citations</span>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Support">
          <CommandItem
            onSelect={() => runCommand(() => {
              toast({
                title: "Help Center",
                description: "Opening help documentation",
              });
            })}
          >
            <HelpCircle className="mr-2 h-4 w-4" />
            <span>Help Center</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runCommand(() => navigate("/profile"))}
          >
            <Settings className="mr-2 h-4 w-4" />
            <span>Settings</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
