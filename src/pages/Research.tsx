
import { useState } from "react";
import Layout from "@/components/layout/Layout";
import ChatInterface from "@/components/chat/ChatInterface";
import ToolsPanel from "@/components/research/ToolsPanel";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable";
import { Settings, Maximize2, Minimize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { AuthProps } from "@/types/common";

interface ResearchProps extends AuthProps {}

const Research = ({ isLoggedIn = false, onLogin }: ResearchProps) => {
  const [isToolsPanelCollapsed, setIsToolsPanelCollapsed] = useState(false);
  const isMobile = useIsMobile();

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
          <ResizablePanelGroup direction="horizontal" className="h-full">
            <ResizablePanel defaultSize={70} minSize={30} className="h-full">
              <ChatInterface />
            </ResizablePanel>
            
            <ResizableHandle withHandle />
            
            <ResizablePanel defaultSize={30} minSize={20} maxSize={50} className="h-full">
              <div className="h-full flex flex-col">
                <div className="bg-muted/20 p-2 flex justify-between items-center border-b">
                  <h2 className="font-medium flex items-center">
                    <Settings className="h-4 w-4 mr-2" />
                    Research Tools
                  </h2>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => setIsToolsPanelCollapsed(!isToolsPanelCollapsed)}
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
