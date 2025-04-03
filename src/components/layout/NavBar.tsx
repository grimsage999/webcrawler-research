
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { 
  Search, User, Menu, X, Bell, BookOpen, 
  ChevronDown, LogIn, LogOut, Settings,
  Command
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { CommandMenu } from "@/components/ui/command-menu";
import { useToast } from "@/hooks/use-toast";
import { useIsMobile } from "@/hooks/use-mobile";
import { SpiderLogo } from "@/components/common/SpiderLogo";

interface NavBarProps {
  isLoggedIn?: boolean;
  onLogin?: () => void;
  onLogout?: () => void;
}

const NavBar = ({ isLoggedIn = false, onLogin, onLogout }: NavBarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isMobile = useIsMobile();
  const { toast } = useToast();
  
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };
    
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [scrolled]);
  
  const handleLogin = () => {
    if (onLogin) {
      onLogin();
    } else {
      toast({
        title: "Authentication",
        description: "Login functionality will be implemented here.",
      });
    }
  };
  
  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    } else {
      toast({
        title: "Authentication",
        description: "Logout functionality will be implemented here.",
      });
    }
  };

  const handleOpenCommandMenu = () => {
    const event = new KeyboardEvent("keydown", {
      key: "k",
      metaKey: true,
      ctrlKey: true,
    });
    document.dispatchEvent(event);
  };

  return (
    <>
      <CommandMenu />
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled ? "bg-white/90 dark:bg-slate-900/90 backdrop-blur-md shadow-md" : "bg-white dark:bg-slate-900"
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link to="/" className="flex items-center gap-1">
                <SpiderLogo className="h-6 w-6 text-webcrawler-primary spider-logo animate-pulse" />
                <span className="font-montserrat font-bold text-2xl bg-gradient-to-r from-webcrawler-primary via-webcrawler-secondary to-webcrawler-accent bg-clip-text text-transparent">
                  WEBCRAWLER
                </span>
              </Link>
            </div>

            {/* Navigation - Desktop */}
            {!isMobile && (
              <div className="hidden md:block">
                <div className="ml-10 flex items-center space-x-4">
                  <Link to="/" className="text-gray-700 dark:text-gray-200 hover:text-webcrawler-primary dark:hover:text-webcrawler-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">
                    Home
                  </Link>
                  <Link to="/research" className="text-gray-700 dark:text-gray-200 hover:text-webcrawler-primary dark:hover:text-webcrawler-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">
                    Research
                  </Link>
                  <Link to="/sources" className="text-gray-700 dark:text-gray-200 hover:text-webcrawler-primary dark:hover:text-webcrawler-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">
                    Sources
                  </Link>
                  <Link to="/tools" className="text-gray-700 dark:text-gray-200 hover:text-webcrawler-primary dark:hover:text-webcrawler-accent px-3 py-2 rounded-md text-sm font-medium transition-colors">
                    Tools
                  </Link>
                </div>
              </div>
            )}

            {/* Right side - User section */}
            <div className="flex items-center space-x-2">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="hidden md:flex items-center gap-2"
                      onClick={handleOpenCommandMenu}
                    >
                      <Search className="h-4 w-4" /> 
                      <span>Search</span>
                      <kbd className="ml-2 pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
                        <span className="text-xs">⌘</span>K
                      </kbd>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Search or use commands (⌘K)</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>

              {isLoggedIn ? (
                <>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" className="relative">
                          <Bell className="h-5 w-5" />
                          <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-webcrawler-secondary" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Notifications</p>
                      </TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                  
                  <DropdownMenu>
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                              <Avatar>
                                <AvatarImage src="/placeholder.svg" alt="User" />
                                <AvatarFallback>U</AvatarFallback>
                              </Avatar>
                            </Button>
                          </DropdownMenuTrigger>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Your account</p>
                        </TooltipContent>
                      </Tooltip>
                    </TooltipProvider>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>My Account</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild>
                        <Link to="/profile" className="flex items-center gap-2 cursor-pointer">
                          <User className="h-4 w-4" /> Profile
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link to="/settings" className="flex items-center gap-2 cursor-pointer">
                          <Settings className="h-4 w-4" /> Settings
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link to="/history" className="flex items-center gap-2 cursor-pointer">
                          <BookOpen className="h-4 w-4" /> History
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={handleLogout} className="flex items-center gap-2 cursor-pointer">
                        <LogOut className="h-4 w-4" /> Logout
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </>
              ) : (
                <Button 
                  variant="default" 
                  size="sm" 
                  className="bg-webcrawler-primary hover:bg-webcrawler-primary/90 transition-colors"
                  onClick={handleLogin}
                >
                  <LogIn className="mr-2 h-4 w-4" /> Login
                </Button>
              )}

              {/* Command menu button - mobile only */}
              {isMobile && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex md:hidden items-center gap-1"
                  onClick={handleOpenCommandMenu}
                >
                  <Command className="h-4 w-4" />
                  <span className="sr-only">Open command menu</span>
                </Button>
              )}

              {/* Mobile menu button */}
              {isMobile && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="md:hidden"
                  aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                >
                  {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobile && isMenuOpen && (
          <div className="md:hidden bg-white dark:bg-slate-900 shadow-lg animate-slide-in-right">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link to="/" className="block text-gray-700 dark:text-gray-200 hover:text-webcrawler-primary dark:hover:text-webcrawler-accent px-3 py-2 rounded-md text-base font-medium" onClick={() => setIsMenuOpen(false)}>
                Home
              </Link>
              <Link to="/research" className="block text-gray-700 dark:text-gray-200 hover:text-webcrawler-primary dark:hover:text-webcrawler-accent px-3 py-2 rounded-md text-base font-medium" onClick={() => setIsMenuOpen(false)}>
                Research
              </Link>
              <Link to="/sources" className="block text-gray-700 dark:text-gray-200 hover:text-webcrawler-primary dark:hover:text-webcrawler-accent px-3 py-2 rounded-md text-base font-medium" onClick={() => setIsMenuOpen(false)}>
                Sources
              </Link>
              <Link to="/tools" className="block text-gray-700 dark:text-gray-200 hover:text-webcrawler-primary dark:hover:text-webcrawler-accent px-3 py-2 rounded-md text-base font-medium" onClick={() => setIsMenuOpen(false)}>
                Tools
              </Link>
              <div className="flex items-center px-3 py-2">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="w-full pl-10 pr-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-webcrawler-primary"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
};

export default NavBar;
