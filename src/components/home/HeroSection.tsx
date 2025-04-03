
import { useState } from "react";
import { ArrowRight, Search, BookOpen, FileText, Spider } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/use-toast";

interface HeroSectionProps {
  onStartResearch: () => void;
  isLoggedIn: boolean;
  onOpenAuthModal: () => void;
}

const HeroSection = ({ onStartResearch, isLoggedIn, onOpenAuthModal }: HeroSectionProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const { toast } = useToast();
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!searchQuery.trim()) {
      toast({
        title: "Empty search",
        description: "Please enter a search query",
        variant: "destructive"
      });
      return;
    }
    
    if (!isLoggedIn) {
      onOpenAuthModal();
      return;
    }
    
    onStartResearch();
    toast({
      title: "Starting research",
      description: `Researching: ${searchQuery}`,
    });
  };

  return (
    <div className="relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-50 to-white dark:from-slate-900 dark:to-slate-800 -z-10" />
      
      {/* Abstract shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-0 right-0 bg-webcrawler-primary/10 dark:bg-webcrawler-primary/20 rounded-full w-72 h-72 blur-3xl transform translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 bg-webcrawler-secondary/10 dark:bg-webcrawler-secondary/20 rounded-full w-96 h-96 blur-3xl transform -translate-x-1/2 translate-y-1/2" />
        <div className="absolute top-1/2 left-1/2 bg-webcrawler-accent/10 dark:bg-webcrawler-accent/20 rounded-full w-64 h-64 blur-3xl transform -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            <div className="flex items-center justify-center gap-3 mb-2">
              <Spider className="h-10 w-10 text-webcrawler-primary animate-pulse-slow" />
              <span className="bg-gradient-to-r from-webcrawler-primary via-webcrawler-secondary to-webcrawler-accent bg-clip-text text-transparent">
                WEBCRAWLER
              </span>
            </div>
            <span className="text-gray-800 dark:text-gray-100">
              Research Reimagined with AI
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
            Discover, analyze and organize web information efficiently with our AI-powered research assistant.
          </p>
          
          <form onSubmit={handleSearch} className="max-w-3xl mx-auto relative mb-8">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-grow">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Ask a research question..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-lg border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-webcrawler-primary focus:border-transparent shadow-sm text-gray-800 dark:text-gray-200 bg-white dark:bg-gray-900"
                />
              </div>
              
              <Button 
                type="submit"
                className="bg-webcrawler-primary hover:bg-webcrawler-primary/90 text-white py-4 px-8 rounded-lg shadow-md transition-all duration-300 text-base font-medium"
              >
                Research Now <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </form>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Button 
              variant="outline" 
              className="group"
              onClick={onStartResearch}
            >
              <BookOpen className="mr-2 h-4 w-4 group-hover:text-webcrawler-primary transition-colors" />
              Start Researching
            </Button>
            
            <Button 
              variant="outline"
              className="group"
            >
              <FileText className="mr-2 h-4 w-4 group-hover:text-webcrawler-secondary transition-colors" />
              Browse Templates
            </Button>
          </div>
        </div>
      </div>
      
      {/* Feature badges */}
      <div className="container mx-auto px-4 mb-12">
        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
          <div className="bg-white dark:bg-gray-800 rounded-full px-6 py-2 shadow-md flex items-center">
            <div className="h-2 w-2 rounded-full bg-green-500 mr-2"></div>
            <span className="text-sm font-medium">AI-Powered Research</span>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-full px-6 py-2 shadow-md flex items-center">
            <div className="h-2 w-2 rounded-full bg-webcrawler-primary mr-2"></div>
            <span className="text-sm font-medium">Source Attribution</span>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-full px-6 py-2 shadow-md flex items-center">
            <div className="h-2 w-2 rounded-full bg-webcrawler-secondary mr-2"></div>
            <span className="text-sm font-medium">Source Management</span>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-full px-6 py-2 shadow-md flex items-center">
            <div className="h-2 w-2 rounded-full bg-webcrawler-accent mr-2"></div>
            <span className="text-sm font-medium">Data Visualization</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
