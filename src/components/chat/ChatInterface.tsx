
import { useState, useEffect, useRef } from "react";
import { Send, Copy, Loader2, ExternalLink, ThumbsUp, ThumbsDown, Search, Bookmark, Trash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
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

// Sample research topics for demonstration
const researchTopics = [
  "Artificial Intelligence ethics",
  "Climate change solutions",
  "Quantum computing applications",
  "Renewable energy advances",
  "Modern education methods",
  "Space exploration technologies",
  "Biotechnology breakthroughs",
  "Sustainable agriculture",
  "Digital privacy concerns",
  "Smart cities development"
];

const ChatInterface = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [savedSources, setSavedSources] = useState<Source[]>([]);
  const [sourceQuery, setSourceQuery] = useState("");
  const [suggestedTopics, setSuggestedTopics] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  
  // Load messages from localStorage on component mount
  useEffect(() => {
    const savedMessages = localStorage.getItem("webcrawler-messages");
    const savedSourcesList = localStorage.getItem("webcrawler-saved-sources");
    
    if (savedMessages) {
      try {
        const parsedMessages = JSON.parse(savedMessages);
        // Convert timestamp strings back to Date objects
        const messagesWithProperDates = parsedMessages.map(msg => ({
          ...msg,
          timestamp: new Date(msg.timestamp)
        }));
        setMessages(messagesWithProperDates);
      } catch (e) {
        console.error("Failed to parse saved messages:", e);
      }
    }
    
    if (savedSourcesList) {
      try {
        setSavedSources(JSON.parse(savedSourcesList));
      } catch (e) {
        console.error("Failed to parse saved sources:", e);
      }
    }
  }, []);
  
  // Save messages to localStorage when they change
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem("webcrawler-messages", JSON.stringify(messages));
    }
  }, [messages]);
  
  // Save sources to localStorage when they change
  useEffect(() => {
    if (savedSources.length > 0) {
      localStorage.setItem("webcrawler-saved-sources", JSON.stringify(savedSources));
    }
  }, [savedSources]);
  
  useEffect(() => {
    // Scroll to bottom whenever messages change
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);
  
  // Show suggested topics when input is empty
  useEffect(() => {
    if (input === "") {
      // Randomize topics to show different suggestions
      const shuffledTopics = [...researchTopics].sort(() => 0.5 - Math.random());
      setSuggestedTopics(shuffledTopics.slice(0, 4));
    } else {
      // Filter topics based on input
      const filteredTopics = researchTopics.filter(
        topic => topic.toLowerCase().includes(input.toLowerCase())
      );
      setSuggestedTopics(filteredTopics.length > 0 ? filteredTopics.slice(0, 4) : []);
    }
  }, [input]);
  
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
        content: `Based on my research about "${input}", I found several interesting insights. This topic has gained significant attention in academic circles recently.\n\nResearchers have published findings that suggest new approaches to this problem. Their methodology involved extensive data analysis and validation through peer review. The implications of these findings could lead to substantial advancements in this field.`,
        sources: [
          {
            title: `Recent Advances in ${input} Research`,
            url: `https://example.com/research-paper-1-${input.replace(/\s+/g, '-').toLowerCase()}`,
            snippet: "This paper outlines the latest methodologies in the field, with specific focus on data collection techniques and analysis frameworks."
          },
          {
            title: `Comprehensive Analysis of ${input} Trends`,
            url: `https://example.com/research-paper-2-${input.replace(/\s+/g, '-').toLowerCase()}`,
            snippet: "A systematic review of literature published between 2023-2025, highlighting key trends and emerging patterns in this domain."
          },
          {
            title: `Practical Applications of ${input} in Industry`,
            url: `https://example.com/research-paper-3-${input.replace(/\s+/g, '-').toLowerCase()}`,
            snippet: "Multiple case studies demonstrating the practical implementation of theoretical concepts in real-world scenarios."
          }
        ]
      };
      
      // Simulate streaming effect
      const words = mockResponse.content.split(' ');
      for (let i = 0; i < words.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 30)); // Speed up slightly for demo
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

  const clearChat = () => {
    if (messages.length === 0) return;
    
    setMessages([]);
    localStorage.removeItem("webcrawler-messages");
    toast({
      description: "Chat history cleared",
    });
  };

  // Filter saved sources based on search query
  const filteredSources = sourceQuery
    ? savedSources.filter(source => 
        source.title.toLowerCase().includes(sourceQuery.toLowerCase()) ||
        source.snippet.toLowerCase().includes(sourceQuery.toLowerCase()) ||
        source.url.toLowerCase().includes(sourceQuery.toLowerCase())
      )
    : savedSources;

  return (
    <div className="flex flex-col h-full">
      <Tabs defaultValue="chat" className="w-full h-full">
        <TabsList className="grid grid-cols-2">
          <TabsTrigger value="chat">Chat</TabsTrigger>
          <TabsTrigger value="sources">Saved Sources ({savedSources.length})</TabsTrigger>
        </TabsList>
        
        <TabsContent value="chat" className="flex flex-col h-full">
          <div className="flex justify-between items-center px-4 py-2">
            <h2 className="text-lg font-medium">Research Assistant</h2>
            {messages.length > 0 && (
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={clearChat}
                className="text-gray-500 hover:text-red-500"
              >
                <Trash className="h-4 w-4 mr-1" /> Clear Chat
              </Button>
            )}
          </div>
          
          <ScrollArea className="flex-grow px-4 py-2">
            {messages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-8">
                <div className="bg-webcrawler-primary/10 dark:bg-webcrawler-primary/20 p-6 rounded-full mb-4">
                  <Search className="h-10 w-10 text-webcrawler-primary" />
                </div>
                <h3 className="text-xl font-medium mb-2">Start Your Research</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md">
                  Ask any research question and get AI-powered insights with reliable sources and citations.
                </p>
              </div>
            ) : (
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
                                  onClick={() => window.open(source.url, '_blank', 'noopener,noreferrer')}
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
            )}
          </ScrollArea>
          
          <div className="p-4 border-t">
            {suggestedTopics.length > 0 && input === "" && messages.length === 0 && (
              <div className="mb-4 flex flex-wrap gap-2">
                <p className="text-xs text-gray-500 dark:text-gray-400 w-full mb-1">Suggested topics:</p>
                {suggestedTopics.map((topic, idx) => (
                  <Button
                    key={idx}
                    variant="outline"
                    size="sm"
                    className="text-xs"
                    onClick={() => setInput(topic)}
                  >
                    {topic}
                  </Button>
                ))}
              </div>
            )}
            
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
                  value={sourceQuery}
                  onChange={(e) => setSourceQuery(e.target.value)}
                />
              </div>
              
              {filteredSources.length === 0 && (
                <div className="text-center py-12">
                  <Bookmark className="h-12 w-12 mx-auto mb-4 text-gray-300 dark:text-gray-600" />
                  <h3 className="text-lg font-medium text-gray-700 dark:text-gray-300">
                    {sourceQuery ? "No matching sources found" : "No saved sources yet"}
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 mt-1">
                    {sourceQuery 
                      ? "Try adjusting your search terms" 
                      : "Sources you save will appear here for easy reference."}
                  </p>
                </div>
              )}
              
              {filteredSources.length > 0 && (
                <div className="grid gap-4">
                  {filteredSources.map((source, idx) => (
                    <Card key={idx} className="overflow-hidden animate-fade-in">
                      <CardContent className="p-4">
                        <div className="flex justify-between">
                          <h4 className="font-medium">{source.title}</h4>
                          <div className="flex space-x-1">
                            <Button 
                              size="icon" 
                              variant="ghost" 
                              className="h-7 w-7 hover:text-red-500" 
                              onClick={() => removeSavedSource(source.url)}
                            >
                              <Trash className="h-4 w-4" />
                            </Button>
                            <Button 
                              size="icon" 
                              variant="ghost" 
                              className="h-7 w-7"
                              onClick={() => window.open(source.url, '_blank', 'noopener,noreferrer')}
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
