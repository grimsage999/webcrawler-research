import { useState, useEffect, useRef } from "react";
import { Send, Copy, Loader2, ExternalLink, ThumbsUp, ThumbsDown, Search, Bookmark, Trash, Clock, CheckCircle, AlertCircle, FileText, Download, List } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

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
  summary?: string;
  keyPoints?: string[];
}

interface ResearchItem {
  id: string;
  url?: string;
  keywords?: string;
  timestamp: Date;
  status: 'completed' | 'in-progress' | 'failed';
  title?: string;
  type?: 'url' | 'keyword';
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
  const [urlInput, setUrlInput] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [savedSources, setSavedSources] = useState<Source[]>([]);
  const [sourceQuery, setSourceQuery] = useState("");
  const [suggestedTopics, setSuggestedTopics] = useState<string[]>([]);
  const [recentResearch, setRecentResearch] = useState<ResearchItem[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  
  useEffect(() => {
    const savedMessages = localStorage.getItem("webcrawler-messages");
    const savedSourcesList = localStorage.getItem("webcrawler-saved-sources");
    const savedResearch = localStorage.getItem("webcrawler-recent-research");
    
    if (savedMessages) {
      try {
        const parsedMessages = JSON.parse(savedMessages);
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
    
    if (savedResearch) {
      try {
        const parsedResearch = JSON.parse(savedResearch);
        const researchWithProperDates = parsedResearch.map(item => ({
          ...item,
          timestamp: new Date(item.timestamp)
        }));
        setRecentResearch(researchWithProperDates);
      } catch (e) {
        console.error("Failed to parse saved research:", e);
      }
    } else {
      const sampleResearch: ResearchItem[] = [
        {
          id: "r1",
          url: "https://example.com/climate-report",
          timestamp: new Date(Date.now() - 86400000),
          status: "completed",
          title: "Climate Change 2023 Report"
        },
        {
          id: "r2",
          url: "https://example.com/ai-ethics",
          timestamp: new Date(Date.now() - 3600000),
          status: "in-progress",
          title: "AI Ethics Framework"
        },
        {
          id: "r3",
          url: "https://example.com/quantum-computing",
          timestamp: new Date(Date.now() - 7200000),
          status: "failed",
          title: "Quantum Computing Research"
        }
      ];
      setRecentResearch(sampleResearch);
      localStorage.setItem("webcrawler-recent-research", JSON.stringify(sampleResearch));
    }
  }, []);
  
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem("webcrawler-messages", JSON.stringify(messages));
    }
  }, [messages]);
  
  useEffect(() => {
    if (savedSources.length > 0) {
      localStorage.setItem("webcrawler-saved-sources", JSON.stringify(savedSources));
    }
  }, [savedSources]);
  
  useEffect(() => {
    if (recentResearch.length > 0) {
      localStorage.setItem("webcrawler-recent-research", JSON.stringify(recentResearch));
    }
  }, [recentResearch]);
  
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);
  
  useEffect(() => {
    if (input === "") {
      const shuffledTopics = [...researchTopics].sort(() => 0.5 - Math.random());
      setSuggestedTopics(shuffledTopics.slice(0, 4));
    } else {
      const filteredTopics = researchTopics.filter(
        topic => topic.toLowerCase().includes(input.toLowerCase())
      );
      setSuggestedTopics(filteredTopics.length > 0 ? filteredTopics.slice(0, 4) : []);
    }
  }, [input]);
  
  const handleSendMessage = async () => {
    if (input.trim() === "") return;
    
    const userMessage: Message = {
      id: Date.now().toString(),
      content: input,
      role: 'user',
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsProcessing(true);
    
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
        ],
        summary: `Research on "${input}" has shown significant progress in recent years. Studies indicate that this area is expanding rapidly with new methodologies and applications emerging across various sectors. The field is characterized by interdisciplinary approaches combining data science, behavioral analysis, and practical implementation strategies.`,
        keyPoints: [
          `Advanced techniques in ${input} have demonstrated 30% improved efficiency in real-world applications`,
          `Three major research institutions have published breakthrough findings in this domain during 2022-2025`,
          `Industry adoption of these methodologies has increased by 45% in the past two years`,
          `Ethical considerations remain a critical aspect of ongoing research`,
          `Future directions point toward integrated systems and AI-enhanced applications`
        ]
      };
      
      const words = mockResponse.content.split(' ');
      for (let i = 0; i < words.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 30));
        responseText += (i > 0 ? ' ' : '') + words[i];
        
        setMessages(prev => 
          prev.map(msg => 
            msg.id === aiMessageId 
              ? { ...msg, content: responseText, status: i === words.length - 1 ? 'complete' : 'typing' } 
              : msg
          )
        );
      }
      
      setMessages(prev => 
        prev.map(msg => 
          msg.id === aiMessageId 
            ? { 
                ...msg, 
                sources: mockResponse.sources, 
                status: 'complete',
                summary: mockResponse.summary,
                keyPoints: mockResponse.keyPoints
              } 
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
      
      setMessages(prev => prev.filter(msg => msg.id !== aiMessageId));
    } finally {
      setIsProcessing(false);
    }
  };
  
  const handleStartWebsiteResearch = () => {
    if (!urlInput.trim()) {
      toast({
        title: "Invalid URL",
        description: "Please enter a valid URL to research",
        variant: "destructive"
      });
      return;
    }
    
    let url = urlInput.trim();
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'https://' + url;
    }
    
    setIsProcessing(true);
    toast({
      title: "Research Started",
      description: `Analyzing content from ${url}`,
    });
    
    const newResearchItem: ResearchItem = {
      id: Date.now().toString(),
      url: url,
      timestamp: new Date(),
      status: "in-progress",
      title: "Website Analysis: " + new URL(url).hostname
    };
    
    setRecentResearch(prev => [newResearchItem, ...prev]);
    
    setTimeout(() => {
      const userMessage: Message = {
        id: Date.now().toString(),
        content: `Analyze website: ${url}`,
        role: 'user',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, userMessage]);
      
      const aiMessageId = (Date.now() + 1).toString();
      const aiMessageTyping: Message = {
        id: aiMessageId,
        content: "",
        role: 'assistant',
        timestamp: new Date(),
        status: 'typing'
      };
      
      setMessages(prev => [...prev, aiMessageTyping]);
      
      setTimeout(async () => {
        let responseText = "";
        const mockResponse = {
          content: `I've analyzed the content from ${url}. The website appears to be about ${url.includes('example.com') ? 'examples and demonstrations' : 'technology and innovation'}. Key topics covered include data analysis, research methodologies, and practical applications. The site has approximately 25 pages with relevant content to your query.`,
          sources: [
            {
              title: `Main Overview - ${new URL(url).hostname}`,
              url: url,
              snippet: "The primary resource contains comprehensive information about the subject matter with detailed explanations."
            },
            {
              title: "Related Resources",
              url: `${url}/resources`,
              snippet: "A collection of additional materials that supplement the main content with examples and case studies."
            }
          ],
          summary: `The website ${url} focuses on ${url.includes('example.com') ? 'providing examples and demonstrations of web technologies' : 'technology innovations and applications across various industries'}. Content is structured around educational resources, case studies, and practical implementation guides. The site maintains an up-to-date repository of information with regular updates on emerging trends.`,
          keyPoints: [
            "Primary focus areas include data analysis, research methodologies, and implementation strategies",
            "Website structure follows a logical progression from basic concepts to advanced applications",
            "Resources section contains downloadable materials and supplementary content",
            "Technical documentation is comprehensive and includes code examples",
            "Case studies demonstrate practical applications in real-world scenarios"
          ]
        };
        
        const words = mockResponse.content.split(' ');
        for (let i = 0; i < words.length; i++) {
          await new Promise(resolve => setTimeout(resolve, 30));
          responseText += (i > 0 ? ' ' : '') + words[i];
          
          setMessages(prev => 
            prev.map(msg => 
              msg.id === aiMessageId 
                ? { ...msg, content: responseText, status: i === words.length - 1 ? 'complete' : 'typing' } 
                : msg
            )
          );
        }
        
        setMessages(prev => 
          prev.map(msg => 
            msg.id === aiMessageId 
              ? { 
                  ...msg, 
                  sources: mockResponse.sources, 
                  status: 'complete',
                  summary: mockResponse.summary,
                  keyPoints: mockResponse.keyPoints
                } 
              : msg
          )
        );
        
        setRecentResearch(prev => 
          prev.map(item => 
            item.id === newResearchItem.id
              ? { ...item, status: "completed" }
              : item
          )
        );
        
        setIsProcessing(false);
        setUrlInput("");
        
        toast({
          title: "Research Completed",
          description: `Analysis of ${url} is ready`,
        });
      }, 3000);
    }, 2000);
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !isProcessing) {
      e.preventDefault();
      handleSendMessage();
    }
  };
  
  const handleUrlKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !isProcessing) {
      e.preventDefault();
      handleStartWebsiteResearch();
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
  
  const viewResearchItem = (item: ResearchItem) => {
    if (item.status === "in-progress") {
      toast({
        description: "This research is still in progress",
      });
      return;
    }
    
    if (item.status === "failed") {
      toast({
        title: "Research Failed",
        description: "This research task encountered an error",
        variant: "destructive"
      });
      return;
    }
    
    const userMessage: Message = {
      id: Date.now().toString(),
      content: `Show me research results for: ${item.url || item.keywords}`,
      role: 'user',
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    
    setTimeout(async () => {
      const aiMessageId = (Date.now() + 1).toString();
      const aiMessage: Message = {
        id: aiMessageId,
        content: `Here are the research results for ${item.url || item.keywords}:`,
        role: 'assistant',
        timestamp: new Date(),
        status: 'complete',
        sources: [
          {
            title: item.title || `Analysis of ${item.url || item.keywords}`,
            url: item.url || `https://example.com/research/${item.id}`,
            snippet: `This analysis was completed on ${item.timestamp.toLocaleDateString()} at ${item.timestamp.toLocaleTimeString()}.`
          },
          {
            title: "Related Content",
            url: item.url ? `${item.url}/related` : `https://example.com/topics/${item.keywords?.replace(/\s+/g, '-').toLowerCase()}`,
            snippet: "The resource contains related information that may be relevant to your research."
          }
        ],
        summary: `This ${item.type === 'url' ? 'website analysis' : 'keyword research'} covers the main aspects of ${item.url || item.keywords}. The research identifies key topics, trends, and relevant information sources. Content was analyzed for accuracy, relevance, and comprehensive coverage of the subject matter.`,
        keyPoints: [
          `Analysis completed on ${item.timestamp.toLocaleDateString()}`,
          `${item.type === 'url' ? 'Website structure analyzed for content organization and accessibility' : 'Keywords analyzed for relevance and search patterns'}`,
          "Related resources identified and included in the report",
          "Content evaluation based on accuracy, comprehensiveness, and relevance",
          "References and citations verified for academic integrity"
        ]
      };
      
      setMessages(prev => [...prev, aiMessage]);
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 1000);
  };

  const clearChat = () => {
    if (messages.length === 0) return;
    
    setMessages([]);
    localStorage.removeItem("webcrawler-messages");
    toast({
      description: "Chat history cleared",
    });
  };

  const clearResearch = () => {
    if (recentResearch.length === 0) return;
    
    setRecentResearch([]);
    localStorage.removeItem("webcrawler-recent-research");
    toast({
      description: "Research history cleared",
    });
  };

  const filteredSources = sourceQuery
    ? savedSources.filter(source => 
        source.title.toLowerCase().includes(sourceQuery.toLowerCase()) ||
        source.snippet.toLowerCase().includes(sourceQuery.toLowerCase()) ||
        source.url.toLowerCase().includes(sourceQuery.toLowerCase())
      )
    : savedSources;

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'completed':
        return <Badge className="bg-green-500"><CheckCircle className="h-3 w-3 mr-1" /> Completed</Badge>;
      case 'in-progress':
        return <Badge className="bg-blue-500"><Clock className="h-3 w-3 mr-1 animate-spin" /> In Progress</Badge>;
      case 'failed':
        return <Badge className="bg-red-500"><AlertCircle className="h-3 w-3 mr-1" /> Failed</Badge>;
      default:
        return <Badge className="bg-gray-500">Unknown</Badge>;
    }
  };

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
          
          <div className="px-4 py-2 border-b">
            <div className="flex flex-col space-y-2">
              <label htmlFor="website-url" className="text-sm font-medium">
                Enter URL to research
              </label>
              <div className="flex space-x-2">
                <Input
                  id="website-url"
                  placeholder="https://example.com or enter website URL"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  onKeyDown={handleUrlKeyDown}
                  disabled={isProcessing}
                  className="flex-grow"
                />
                <Button
                  onClick={handleStartWebsiteResearch}
                  disabled={isProcessing || urlInput.trim() === ""}
                  className="bg-webcrawler-primary hover:bg-webcrawler-primary/90"
                >
                  {isProcessing ? <Loader2 className="h-4 w-4 animate-spin" /> : "Research"}
                </Button>
              </div>
              <p className="text-xs text-gray-500">Enter a website URL to analyze its content and extract relevant information</p>
            </div>

            {recentResearch.length > 0 && (
              <div className="mt-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium">Recent Research</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearResearch}
                    className="text-xs text-gray-500 hover:text-red-500"
                  >
                    <Trash className="h-3 w-3 mr-1" /> Clear
                  </Button>
                </div>
                <div className="mt-2 space-y-2 max-h-40 overflow-y-auto">
                  {recentResearch.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-2 rounded-md bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer"
                      onClick={() => viewResearchItem(item)}
                    >
                      <div className="flex flex-col flex-grow mr-2 min-w-0">
                        <div className="flex items-center">
                          <span className="font-medium truncate text-sm">
                            {item.title || item.url}
                          </span>
                        </div>
                        <div className="flex items-center text-xs text-gray-500">
                          <span className="truncate">{item.url}</span>
                          <span className="mx-1">•</span>
                          <span>{item.timestamp.toLocaleDateString()} {item.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                        </div>
                      </div>
                      <div className="flex-shrink-0">
                        {getStatusBadge(item.status)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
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
                  Ask any research question or enter a website URL to get AI-powered insights with reliable sources and citations.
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
                    
                    {message.role === 'assistant' && message.status === 'complete' && message.summary && (
                      <div className="mt-3 space-y-2 w-full max-w-[80%]">
                        <Card className="border shadow-sm">
                          <CardHeader className="py-3 px-4">
                            <CardTitle className="text-md flex items-center">
                              <FileText className="h-4 w-4 mr-2" />
                              Research Summary
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="py-3 px-4">
                            <p className="text-sm">{message.summary}</p>
                            
                            {message.keyPoints && message.keyPoints.length > 0 && (
                              <Accordion type="single" collapsible className="mt-3">
                                <AccordionItem value="key-points">
                                  <AccordionTrigger className="text-sm font-medium py-2">
                                    Key Points
                                  </AccordionTrigger>
                                  <AccordionContent>
                                    <ul className="space-y-1 list-disc pl-5">
                                      {message.keyPoints.map((point, idx) => (
                                        <li key={idx} className="text-sm">{point}</li>
                                      ))}
                                    </ul>
                                  </AccordionContent>
                                </AccordionItem>
                              </Accordion>
                            )}
                            
                            <div className="flex justify-end mt-2">
                              <Button 
                                size="sm" 
                                variant="outline" 
                                className="text-xs"
                                onClick={() => copyToClipboard(message.summary + '\n\nKey Points:\n' + message.keyPoints?.join('\n- '))}
                              >
                                <Copy className="h-3 w-3 mr-1" /> Copy Summary
                              </Button>
                              <Button 
                                size="sm" 
                                variant="outline" 
                                className="text-xs ml-2"
                                onClick={() => toast({ description: "Download functionality coming soon" })}
                              >
                                <Download className="h-3 w-3 mr-1" /> Download
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    )}
                    
                    {message.sources && message.sources.length > 0 && (
                      <div className="mt-3 space-y-2 w-full max-w-[80%]">
                        <Card className="border shadow-sm">
                          <CardHeader className="py-3 px-4">
                            <CardTitle className="text-md flex items-center">
                              <List className="h-4 w-4 mr-2" />
                              Sources ({message.sources.length})
                            </CardTitle>
                          </CardHeader>
                          <CardContent className="py-0 px-0">
                            {message.sources.map((source, idx) => (
                              <div 
                                key={idx} 
                                className={cn(
                                  "p-3 border-b last:border-0",
                                  idx % 2 === 0 ? "bg-gray-50 dark:bg-gray-900/30" : ""
                                )}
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
                          </CardContent>
                        </Card>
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
