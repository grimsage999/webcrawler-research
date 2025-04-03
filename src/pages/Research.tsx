import { useState, useEffect } from "react";
import Layout from "@/components/layout/Layout";
import ChatInterface from "@/components/chat/ChatInterface";
import ToolsPanel from "@/components/research/ToolsPanel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { Settings, Maximize2, Minimize2, Search, Book, AlertCircle, CheckCircle, Clock, Globe, AlignLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { useToast } from "@/hooks/use-toast";
import { AuthProps } from "@/types/common";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

interface ResearchProps extends AuthProps {}

const Research = ({ isLoggedIn = false, onLogin }: ResearchProps) => {
  const [isToolsPanelCollapsed, setIsToolsPanelCollapsed] = useState(false);
  const [savedPanelSize, setSavedPanelSize] = useState(30);
  const [isPageLoaded, setIsPageLoaded] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const [searchUrl, setSearchUrl] = useState("");
  const [keywordSearch, setKeywordSearch] = useState("");
  const [searchType, setSearchType] = useState<"url" | "keyword">("url");
  const [resultsPlaceholder, setResultsPlaceholder] = useState(true);
  const [researchHistory, setResearchHistory] = useState<any[]>([]);
  const isMobile = useIsMobile();
  const { toast } = useToast();

  useEffect(() => {
    const savedSize = localStorage.getItem("webcrawler-tools-panel-size");
    if (savedSize) {
      setSavedPanelSize(Number(savedSize));
    }
    
    const collapsed = localStorage.getItem("webcrawler-tools-panel-collapsed");
    if (collapsed) {
      setIsToolsPanelCollapsed(collapsed === "true");
    }
    
    const lastQuery = localStorage.getItem("webcrawler-last-query");
    if (lastQuery) {
      toast({
        title: "Research Query",
        description: `Researching: ${lastQuery}`,
      });
      localStorage.removeItem("webcrawler-last-query");
    }
    
    const history = localStorage.getItem("webcrawler-research-history");
    if (history) {
      try {
        setResearchHistory(JSON.parse(history));
      } catch (e) {
        console.error("Failed to parse research history:", e);
      }
    }
    
    setTimeout(() => {
      setIsPageLoaded(true);
    }, 100);
  }, [toast]);
  
  const handlePanelResize = (sizes: number[]) => {
    if (sizes.length >= 2) {
      const rightPanelSize = sizes[1];
      localStorage.setItem("webcrawler-tools-panel-size", String(rightPanelSize));
      setSavedPanelSize(rightPanelSize);
    }
  };
  
  const toggleToolsPanel = () => {
    const newState = !isToolsPanelCollapsed;
    setIsToolsPanelCollapsed(newState);
    localStorage.setItem("webcrawler-tools-panel-collapsed", String(newState));
  };
  
  const handleStartResearch = () => {
    if (searchType === "url") {
      if (!searchUrl.trim()) {
        toast({
          title: "URL Required",
          description: "Please enter a valid URL to research.",
          variant: "destructive"
        });
        return;
      }
      
      let url = searchUrl;
      if (!/^https?:\/\//i.test(url)) {
        url = 'https://' + url;
      }
      
      setIsSearching(true);
      setResultsPlaceholder(false);
      
      toast({
        title: "Research Started",
        description: `Analyzing ${url}`,
      });
      
      setTimeout(() => {
        const newResearch = {
          id: Date.now(),
          url: url,
          date: new Date().toISOString(),
          status: "completed",
          summary: "Research completed successfully.",
          type: "url"
        };
        
        const updatedHistory = [newResearch, ...researchHistory].slice(0, 10);
        setResearchHistory(updatedHistory);
        localStorage.setItem("webcrawler-research-history", JSON.stringify(updatedHistory));
        
        setIsSearching(false);
        
        toast({
          title: "Research Complete",
          description: "Results are now available.",
        });
      }, 3000);
    } else {
      if (!keywordSearch.trim()) {
        toast({
          title: "Keywords Required",
          description: "Please enter keywords to research.",
          variant: "destructive"
        });
        return;
      }
      
      setIsSearching(true);
      setResultsPlaceholder(false);
      
      toast({
        title: "Research Started",
        description: `Researching: ${keywordSearch}`,
      });
      
      setTimeout(() => {
        const newResearch = {
          id: Date.now(),
          keywords: keywordSearch,
          date: new Date().toISOString(),
          status: "completed",
          summary: "Keyword research completed successfully.",
          type: "keyword"
        };
        
        const updatedHistory = [newResearch, ...researchHistory].slice(0, 10);
        setResearchHistory(updatedHistory);
        localStorage.setItem("webcrawler-research-history", JSON.stringify(updatedHistory));
        
        setIsSearching(false);
        
        toast({
          title: "Research Complete",
          description: "Results are now available.",
        });
      }, 3000);
    }
  };
  
  const renderStatusBadge = (status: string) => {
    switch(status) {
      case "completed":
        return <Badge variant="success" className="gap-1 shadow-sm"><CheckCircle className="h-3 w-3" /> Completed</Badge>;
      case "in-progress":
        return <Badge variant="inProgress" className="gap-1 shadow-sm"><Clock className="h-3 w-3" /> In Progress</Badge>;
      case "failed":
        return <Badge variant="destructive" className="gap-1 shadow-sm"><AlertCircle className="h-3 w-3" /> Failed</Badge>;
      case "pending":
        return <Badge variant="pending" className="gap-1 shadow-sm"><Clock className="h-3 w-3" /> Pending</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', { 
      month: 'short', 
      day: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit' 
    }).format(date);
  };
  
  const renderResearchItem = (item: any) => {
    return (
      <div 
        key={item.id} 
        className="flex items-center justify-between p-2 bg-background/50 hover:bg-background rounded-md border border-border/50 transition-colors hover:border-webcrawler-primary/30 hover:shadow-sm cursor-pointer"
      >
        <div className="flex items-center">
          {renderStatusBadge(item.status)}
          <span className="ml-2 text-sm truncate max-w-[180px] hover:text-webcrawler-primary transition-colors">
            {item.type === "keyword" ? item.keywords : item.url}
          </span>
          {item.type && (
            <Badge variant="outline" className="ml-2">
              {item.type === "keyword" ? (
                <><AlignLeft className="h-3 w-3 mr-1" /> Keywords</>
              ) : (
                <><Globe className="h-3 w-3 mr-1" /> URL</>
              )}
            </Badge>
          )}
        </div>
        <span className="text-xs text-muted-foreground">{formatDate(item.date)}</span>
      </div>
    );
  };

  return (
    <Layout isLoggedIn={isLoggedIn}>
      <div className={`h-[calc(100vh-4rem)] transition-opacity duration-500 ${isPageLoaded ? 'opacity-100' : 'opacity-0'}`}>
        {isMobile ? (
          <Tabs defaultValue="chat" className="h-full">
            <TabsList className="grid grid-cols-2 sticky top-16 z-10 bg-background">
              <TabsTrigger value="chat">Research</TabsTrigger>
              <TabsTrigger value="tools">Tools</TabsTrigger>
            </TabsList>
            
            <TabsContent value="chat" className="h-[calc(100%-2.5rem)] mt-0">
              <div className="flex flex-col h-full">
                <div className="p-4 bg-muted/10 border border-border rounded-md mb-4 shadow-sm">
                  <div className="mb-4">
                    <h2 className="text-lg font-medium mb-2">Start New Research</h2>
                    
                    <Tabs defaultValue="url" onValueChange={(value) => setSearchType(value as "url" | "keyword")}>
                      <TabsList className="mb-4">
                        <TabsTrigger value="url" className="flex items-center gap-1">
                          <Globe className="h-4 w-4" /> URL Analysis
                        </TabsTrigger>
                        <TabsTrigger value="keyword" className="flex items-center gap-1">
                          <AlignLeft className="h-4 w-4" /> Keyword Research
                        </TabsTrigger>
                      </TabsList>
                      
                      <TabsContent value="url" className="mt-0">
                        <div className="flex gap-2">
                          <div className="flex-grow input-focus-effect group">
                            <Input
                              value={searchUrl}
                              onChange={(e) => setSearchUrl(e.target.value)}
                              placeholder="https://example.com or enter website URL"
                              aria-label="URL to research"
                              className="enhanced-focus group-hover:border-webcrawler-primary/30 transition-all"
                            />
                            <p className="text-xs text-muted-foreground mt-1">Enter the website URL you want to analyze</p>
                          </div>
                          <Button 
                            onClick={handleStartResearch} 
                            disabled={isSearching}
                            className="button-hover-effect transition-all shadow-md hover:shadow-lg"
                          >
                            {isSearching ? (
                              <>
                                <div className="h-4 w-4 rounded-full border-2 border-t-transparent border-white animate-spin mr-2"></div>
                                Processing...
                              </>
                            ) : (
                              <>
                                <Search className="h-4 w-4 mr-1" />
                                Start Research
                              </>
                            )}
                          </Button>
                        </div>
                      </TabsContent>
                      
                      <TabsContent value="keyword" className="mt-0">
                        <div className="flex gap-2">
                          <div className="flex-grow input-focus-effect group">
                            <Input
                              value={keywordSearch}
                              onChange={(e) => setKeywordSearch(e.target.value)}
                              placeholder="Enter keywords or topic to research"
                              aria-label="Keywords to research"
                              className="enhanced-focus group-hover:border-webcrawler-primary/30 transition-all"
                            />
                            <p className="text-xs text-muted-foreground mt-1">Enter keywords or a topic you want to research</p>
                          </div>
                          <Button 
                            onClick={handleStartResearch} 
                            disabled={isSearching}
                            className="button-hover-effect transition-all shadow-md hover:shadow-lg"
                          >
                            {isSearching ? (
                              <>
                                <div className="h-4 w-4 rounded-full border-2 border-t-transparent border-white animate-spin mr-2"></div>
                                Processing...
                              </>
                            ) : (
                              <>
                                <Search className="h-4 w-4 mr-1" />
                                Start Research
                              </>
                            )}
                          </Button>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </div>
                  
                  <div className="section-separator" />
                  
                  <div>
                    <h3 className="text-md font-medium mb-3 flex items-center">
                      <Book className="h-4 w-4 mr-2" />
                      Recent Research
                    </h3>
                    
                    {researchHistory.length > 0 ? (
                      <div className="space-y-2 max-h-40 overflow-y-auto pr-2">
                        {researchHistory.map((item) => renderResearchItem(item))}
                      </div>
                    ) : (
                      <div className="text-sm text-muted-foreground p-3 bg-muted/5 border border-dashed border-muted/20 rounded-md text-center">
                        No recent research history
                      </div>
                    )}
                  </div>
                </div>
                
                {resultsPlaceholder ? (
                  <div className="results-placeholder flex-grow flex items-center justify-center">
                    <div className="opacity-70 mb-2 bg-muted/5 p-12 rounded-lg border border-dashed border-muted/20 text-center max-w-md mx-auto transition-all hover:bg-muted/10">
                      <Search className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                      <h3 className="text-lg font-medium mb-2">Start Your Research</h3>
                      <p className="text-muted-foreground">Enter a URL or keywords to begin analyzing</p>
                      <p className="text-xs text-muted-foreground/70 mt-2">Results will appear here once processing is complete</p>
                    </div>
                  </div>
                ) : (
                  <ChatInterface />
                )}
              </div>
            </TabsContent>
            
            <TabsContent value="tools" className="h-[calc(100%-2.5rem)] mt-0">
              <ToolsPanel />
            </TabsContent>
          </Tabs>
        ) : (
          <ResizablePanelGroup 
            direction="horizontal" 
            className="h-full"
            onLayout={handlePanelResize}
          >
            <ResizablePanel defaultSize={70} minSize={30} className="h-full">
              <div className="flex flex-col h-full">
                <div className="p-4 bg-muted/10 border border-border rounded-md mb-4 shadow-sm">
                  <div className="mb-4">
                    <h2 className="text-lg font-medium mb-2">Start New Research</h2>
                    
                    <Tabs defaultValue="url" onValueChange={(value) => setSearchType(value as "url" | "keyword")}>
                      <TabsList className="mb-4">
                        <TabsTrigger value="url" className="flex items-center gap-1">
                          <Globe className="h-4 w-4" /> URL Analysis
                        </TabsTrigger>
                        <TabsTrigger value="keyword" className="flex items-center gap-1">
                          <AlignLeft className="h-4 w-4" /> Keyword Research
                        </TabsTrigger>
                      </TabsList>
                      
                      <TabsContent value="url" className="mt-0">
                        <div className="flex gap-3">
                          <div className="flex-grow input-focus-effect group">
                            <Input
                              value={searchUrl}
                              onChange={(e) => setSearchUrl(e.target.value)}
                              placeholder="https://example.com or enter website URL"
                              aria-label="URL to research"
                              className="enhanced-focus group-hover:border-webcrawler-primary/30 transition-all"
                            />
                            <p className="text-xs text-muted-foreground mt-1">Enter the website URL you want to analyze</p>
                          </div>
                          <Button 
                            onClick={handleStartResearch} 
                            disabled={isSearching}
                            className="button-hover-effect transition-all shadow-md hover:shadow-lg"
                          >
                            {isSearching ? (
                              <>
                                <div className="h-4 w-4 rounded-full border-2 border-t-transparent border-white animate-spin mr-2"></div>
                                Processing...
                              </>
                            ) : (
                              <>
                                <Search className="h-4 w-4 mr-1" />
                                Start Research
                              </>
                            )}
                          </Button>
                        </div>
                      </TabsContent>
                      
                      <TabsContent value="keyword" className="mt-0">
                        <div className="flex gap-3">
                          <div className="flex-grow input-focus-effect group">
                            <Input
                              value={keywordSearch}
                              onChange={(e) => setKeywordSearch(e.target.value)}
                              placeholder="Enter keywords or topic to research"
                              aria-label="Keywords to research"
                              className="enhanced-focus group-hover:border-webcrawler-primary/30 transition-all"
                            />
                            <p className="text-xs text-muted-foreground mt-1">Enter keywords or a topic you want to research</p>
                          </div>
                          <Button 
                            onClick={handleStartResearch} 
                            disabled={isSearching}
                            className="button-hover-effect transition-all shadow-md hover:shadow-lg"
                          >
                            {isSearching ? (
                              <>
                                <div className="h-4 w-4 rounded-full border-2 border-t-transparent border-white animate-spin mr-2"></div>
                                Processing...
                              </>
                            ) : (
                              <>
                                <Search className="h-4 w-4 mr-1" />
                                Start Research
                              </>
                            )}
                          </Button>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </div>
                  
                  <div className="section-separator" />
                  
                  <div>
                    <h3 className="text-md font-medium mb-3 flex items-center">
                      <Book className="h-4 w-4 mr-2" />
                      Recent Research
                    </h3>
                    
                    {researchHistory.length > 0 ? (
                      <div className="space-y-2 max-h-40 overflow-y-auto pr-2">
                        {researchHistory.map((item) => (
                          <div 
                            key={item.id} 
                            className="flex items-center justify-between p-2 bg-background/50 hover:bg-background rounded-md border border-border/50 transition-colors hover:border-webcrawler-primary/30 hover:shadow-sm cursor-pointer"
                          >
                            <div className="flex items-center">
                              {renderStatusBadge(item.status)}
                              <span className="ml-2 text-sm truncate max-w-[300px] hover:text-webcrawler-primary transition-colors">
                                {item.type === "keyword" ? item.keywords : item.url}
                              </span>
                              {item.type && (
                                <Badge variant="outline" className="ml-2">
                                  {item.type === "keyword" ? (
                                    <><AlignLeft className="h-3 w-3 mr-1" /> Keywords</>
                                  ) : (
                                    <><Globe className="h-3 w-3 mr-1" /> URL</>
                                  )}
                                </Badge>
                              )}
                            </div>
                            <span className="text-xs text-muted-foreground">{formatDate(item.date)}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-sm text-muted-foreground p-3 bg-muted/5 border border-dashed border-muted/20 rounded-md text-center">
                        No recent research history
                      </div>
                    )}
                  </div>
                </div>
                
                {resultsPlaceholder ? (
                  <div className="results-placeholder flex-grow flex items-center justify-center">
                    <div className="opacity-70 bg-muted/5 p-12 rounded-lg border border-dashed border-muted/20 text-center max-w-md mx-auto transition-all hover:bg-muted/10">
                      <Search className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                      <h3 className="text-lg font-medium mb-2">Start Your Research</h3>
                      <p className="text-muted-foreground mb-2">Enter a URL or keywords to begin analyzing</p>
                      <p className="text-xs text-muted-foreground/70">Results will be displayed here once processing is complete</p>
                    </div>
                  </div>
                ) : (
                  <ChatInterface />
                )}
              </div>
            </ResizablePanel>
            
            <ResizableHandle withHandle />
            
            <ResizablePanel defaultSize={savedPanelSize} minSize={20} maxSize={50} className="h-full">
              <div className="h-full flex flex-col">
                <div className="bg-muted/20 p-2 flex justify-between items-center border-b">
                  <h2 className="font-medium flex items-center">
                    <Settings className="h-4 w-4 mr-2" />
                    Research Tools
                  </h2>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={toggleToolsPanel}
                    className="transition-all hover:bg-muted/20 hover:scale-105 active:scale-95"
                  >
                    {isToolsPanelCollapsed ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
                  </Button>
                </div>
                {!isToolsPanelCollapsed && <ToolsPanel />}
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        )}
      </div>
    </Layout>
  );
};

export default Research;
