
import { useState, useEffect } from "react";
import Layout from "@/components/layout/Layout";
import ChatInterface from "@/components/chat/ChatInterface";
import ToolsPanel from "@/components/research/ToolsPanel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { Settings, Maximize2, Minimize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { useToast } from "@/hooks/use-toast";
import { AuthProps } from "@/types/common";

interface ResearchProps extends AuthProps {}

const Research = ({ isLoggedIn = false, onLogin }: ResearchProps) => {
  const [isToolsPanelCollapsed, setIsToolsPanelCollapsed] = useState(false);
  const [savedPanelSize, setSavedPanelSize] = useState(30);
  const isMobile = useIsMobile();
  const { toast } = useToast();

  // Initialize based on remembered panel size
  useEffect(() => {
    const savedSize = localStorage.getItem("webcrawler-tools-panel-size");
    if (savedSize) {
      setSavedPanelSize(Number(savedSize));
    }
    
    const collapsed = localStorage.getItem("webcrawler-tools-panel-collapsed");
    if (collapsed) {
      setIsToolsPanelCollapsed(collapsed === "true");
    }
    
    // Check if we arrived here from a search query
    const lastQuery = localStorage.getItem("webcrawler-last-query");
    if (lastQuery) {
      toast({
        title: "Research Query",
        description: `Researching: ${lastQuery}`,
      });
      // Remove the query so it doesn't show again on page refresh
      localStorage.removeItem("webcrawler-last-query");
    }
  }, [toast]);
  
  // Save panel state to localStorage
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

  return (
    <Layout isLoggedIn={isLoggedIn}>
      <div className="h-[calc(100vh-4rem)]">
        {isMobile ? (
          <Tabs defaultValue="chat" className="h-full">
            <TabsList className="grid grid-cols-2 sticky top-16 z-10 bg-background">
              <TabsTrigger value="chat">Research</TabsTrigger>
              <TabsTrigger value="tools">Tools</TabsTrigger>
            </TabsList>
            
            <TabsContent value="chat" className="h-[calc(100%-2.5rem)] mt-0">
              <ChatInterface />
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
              <ChatInterface />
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
