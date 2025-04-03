
import { useState, useEffect, useRef } from "react";
import { Send, Copy, Loader2, ExternalLink, ThumbsUp, ThumbsDown, Search, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { cn } from "@/lib/utils";

interface Source {
  title: string;
  url: string;
  snippet: string;
}

interface Message {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
  sources?: Source[];
  status?: 'typing' | 'complete';
}

const ChatInterface = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [savedSources, setSavedSources] = useState<Source[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  
  useEffect(() => {
    // Scroll to bottom whenever messages change
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);
  
  const handleSendMessage = async () => {
    if (input.trim() === "") return;
    
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      content: input,
      role: 'user',
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsProcessing(true);
    
    // Simulate AI processing with typing indicator
    const aiMessageId = (Date.now() + 1).toString();
    const aiMessageTyping: Message = {
      id: aiMessageId,
      content: "",
      role: 'assistant',
      timestamp: new Date(),
      status: 'typing'
    };
    
    setMessages(prev => [...prev, aiMessageTyping]);
    
    try {
      // Simulate API call and streaming response
      let responseText = "";
      const mockResponse = {
        content: "Based on my research, I found several interesting insights about your query. According to recent studies, this topic has gained significant attention in academic circles.\n\nResearchers at MIT have published findings that suggest new approaches to this problem. Their methodology involved extensive data analysis and validation through peer review.",
        sources: [
          {
            title: "Recent Advances in Research Methodology",
            url: "https://example.com/research-paper-1",
            snippet: "This paper outlines the latest methodologies in the field, with specific focus on data collection techniques and analysis frameworks."
          },
          {
            title: "Comprehensive Analysis of Current Trends",
            url: "https://example.com/research-paper-2",
            snippet: "A systematic review of literature published between 2018-2023, highlighting key trends and emerging patterns in this domain."
          },
          {
            title: "Practical Applications and Case Studies",
            url: "https://example.com/research-paper-3",
            snippet: "Multiple case studies demonstrating the practical implementation of theoretical concepts in real-world scenarios."
          }
        ]
      };
      
      // Simulate streaming effect
      const words = mockResponse.content.split(' ');
      for (let i = 0; i < words.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 50));
        responseText += (i > 0 ? ' ' : '') + words[i];
        
        setMessages(prev => 
          prev.map(msg => 
            msg.id === aiMessageId 
              ? { ...msg, content: responseText, status: i === words.length - 1 ? 'complete' : 'typing' } 
              : msg
          )
        );
      }
      
      // Add sources after completion
      setMessages(prev => 
        prev.map(msg => 
          msg.id === aiMessageId 
            ? { ...msg, sources: mockResponse.sources, status: 'complete' } 
            : msg
        )
      );
      
    } catch (error) {
      console.error("Error processing message:", error);
      toast({
        title: "Error",
        description: "Failed to process your request. Please try again.",
        variant: "destructive"
      });
      
      // Remove typing message on error
      setMessages(prev => prev.filter(msg => msg.id !== aiMessageId));
    } finally {
      setIsProcessing(false);
    }
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !isProcessing) {
      e.preventDefault();
      handleSendMessage();
    }
  };
  
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      description: "Copied to clipboard",
    });
  };
  
  const saveSource = (source: Source) => {
    setSavedSources(prev => {
      // Check if source is already saved
      const exists = prev.some(s => s.url === source.url);
      if (exists) {
        toast({
          description: "Source already saved",
        });
        return prev;
      }
      
      toast({
        description: "Source saved successfully",
      });
      return [...prev, source];
    });
  };
  
  const removeSavedSource = (url: string) => {
    setSavedSources(prev => prev.filter(source => source.url !== url));
    toast({
      description: "Source removed",
    });
  };

  return (
    <div className="flex flex-col h-full">
      <Tabs defaultValue="chat" className="w-full h-full">
        <TabsList className="grid grid-cols-2">
          <TabsTrigger value="chat">Chat</TabsTrigger>
          <TabsTrigger value="sources">Saved Sources ({savedSources.length})</TabsTrigger>
        </TabsList>
        
        <TabsContent value="chat" className="flex flex-col h-full">
          <ScrollArea className="flex-grow px-4 py-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div 
                  key={message.id} 
                  className={cn(
                    "flex flex-col",
                    message.role === 'user' ? "items-end" : "items-start"
                  )}
                >
                  <div 
                    className={cn(
                      "max-w-[80%] rounded-xl p-4",
                      message.role === 'user' 
                        ? "bg-webcrawler-primary text-white" 
                        : "bg-gray-100 dark:bg-slate-800"
                    )}
                  >
                    {message.content}
                    {message.status === 'typing' && (
                      <span className="inline-block ml-1 animate-pulse-slow">▌</span>
                    )}
                    
                    {message.role === 'assistant' && message.status === 'complete' && (
                      <div className="mt-2 flex items-center space-x-2">
                        <Button variant="ghost" size="sm" onClick={() => copyToClipboard(message.content)}>
                          <Copy className="h-4 w-4 mr-1" /> Copy
                        </Button>
                        <div className="flex items-center space-x-1">
                          <Button size="icon" variant="ghost" className="h-7 w-7">
                            <ThumbsUp className="h-4 w-4" />
                          </Button>
                          <Button size="icon" variant="ghost" className="h-7 w-7">
                            <ThumbsDown className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {message.sources && message.sources.length > 0 && (
                    <div className="mt-3 space-y-2 w-full max-w-[80%]">
                      <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Sources:</p>
                      {message.sources.map((source, idx) => (
                        <div 
                          key={idx} 
                          className="border rounded-lg p-3 bg-white dark:bg-slate-900 shadow-sm"
                        >
                          <div className="flex justify-between">
                            <h4 className="text-sm font-medium">{source.title}</h4>
                            <div className="flex space-x-1">
                              <Button 
                                size="icon" 
                                variant="ghost" 
                                className="h-6 w-6" 
                                onClick={() => saveSource(source)}
                              >
                                <Bookmark className="h-3 w-3" />
                              </Button>
                              <Button 
                                size="icon" 
                                variant="ghost" 
                                className="h-6 w-6" 
                                as="a" 
                                href={source.url} 
                                target="_blank" 
                                rel="noopener noreferrer"
                              >
                                <ExternalLink className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                          <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{source.snippet}</p>
                          <a 
                            href={source.url} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="text-xs text-webcrawler-primary dark:text-webcrawler-accent hover:underline mt-1 block truncate"
                          >
                            {source.url}
                          </a>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>
          
          <div className="p-4 border-t">
            <div className="flex space-x-2">
              <Input
                placeholder="Ask a research question..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isProcessing}
                className="flex-grow"
              />
              <Button 
                onClick={handleSendMessage} 
                disabled={isProcessing || input.trim() === ""}
                className="bg-webcrawler-primary hover:bg-webcrawler-primary/90"
              >
                {isProcessing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              </Button>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              WEBCRAWLER provides real-time research assistance with cited sources.
            </p>
          </div>
        </TabsContent>
        
        <TabsContent value="sources" className="h-full">
          <ScrollArea className="h-full">
            <div className="p-4">
              <div className="relative mb-6">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input 
                  placeholder="Search saved sources..." 
                  className="pl-10"
                />
              </div>
              
              {savedSources.length === 0 ? (
                <div className="text-center py-12">
                  <Bookmark className="h-12 w-12 mx-auto mb-4 text-gray-300 dark:text-gray-600" />
                  <h3 className="text-lg font-medium text-gray-700 dark:text-gray-300">No saved sources yet</h3>
                  <p className="text-gray-500 dark:text-gray-400 mt-1">
                    Sources you save will appear here for easy reference.
                  </p>
                </div>
              ) : (
                <div className="grid gap-4">
                  {savedSources.map((source, idx) => (
                    <Card key={idx} className="overflow-hidden">
                      <CardContent className="p-4">
                        <div className="flex justify-between">
                          <h4 className="font-medium">{source.title}</h4>
                          <div className="flex space-x-1">
                            <Button 
                              size="icon" 
                              variant="ghost" 
                              className="h-7 w-7" 
                              onClick={() => removeSavedSource(source.url)}
                            >
                              <ThumbsDown className="h-4 w-4" />
                            </Button>
                            <Button 
                              size="icon" 
                              variant="ghost" 
                              className="h-7 w-7"
                              as="a" 
                              href={source.url} 
                              target="_blank" 
                              rel="noopener noreferrer"
                            >
                              <ExternalLink className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{source.snippet}</p>
                        <a 
                          href={source.url} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="text-sm text-webcrawler-primary dark:text-webcrawler-accent hover:underline mt-2 block truncate"
                        >
                          {source.url}
                        </a>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </ScrollArea>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ChatInterface;
