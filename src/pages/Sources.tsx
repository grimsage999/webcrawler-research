
import { useState } from "react";
import { Search, Filter, Plus, FolderPlus, Trash2, Tag, Star, BarChart3 } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/components/ui/use-toast";

interface Source {
  id: string;
  title: string;
  url: string;
  snippet: string;
  date: Date;
  type: string;
  tags: string[];
  project?: string;
  starred?: boolean;
}

const mockSources: Source[] = [
  {
    id: "1",
    title: "Machine Learning Approaches for Natural Language Processing",
    url: "https://example.com/research-paper-1",
    snippet: "This comprehensive review examines recent advances in applying machine learning techniques to natural language processing tasks, with particular focus on transformer architectures.",
    date: new Date("2023-08-05"),
    type: "Journal",
    tags: ["ML", "NLP", "Review"],
    project: "AI Research",
    starred: true
  },
  {
    id: "2",
    title: "Climate Change Effects on Marine Ecosystems",
    url: "https://example.com/research-paper-2",
    snippet: "An analysis of how changing ocean temperatures and acidification levels impact various marine ecosystems, with case studies from coral reefs and polar regions.",
    date: new Date("2023-04-22"),
    type: "Report",
    tags: ["Climate", "Marine Biology", "Ecology"],
    project: "Environmental Studies"
  },
  {
    id: "3",
    title: "Economic Impacts of Remote Work Trends",
    url: "https://example.com/research-paper-3",
    snippet: "This paper evaluates the economic consequences of increased remote work adoption following the COVID-19 pandemic, including effects on commercial real estate, urban development, and workforce distribution.",
    date: new Date("2023-01-15"),
    type: "Article",
    tags: ["Economics", "Remote Work", "Urban Planning"],
    project: "Post-Pandemic Economy"
  },
  {
    id: "4",
    title: "Advancements in Quantum Computing Algorithms",
    url: "https://example.com/research-paper-4",
    snippet: "A technical overview of recent breakthroughs in quantum algorithms, with emphasis on practical applications in cryptography and optimization problems.",
    date: new Date("2023-09-10"),
    type: "Conference Paper",
    tags: ["Quantum Computing", "Algorithms", "Cryptography"],
    project: "Quantum Research",
    starred: true
  },
  {
    id: "5",
    title: "Healthcare Accessibility in Rural Communities",
    url: "https://example.com/research-paper-5",
    snippet: "This study examines barriers to healthcare access in rural areas and evaluates various telehealth initiatives designed to address these challenges.",
    date: new Date("2023-06-30"),
    type: "Case Study",
    tags: ["Healthcare", "Rural", "Telehealth"],
    project: "Healthcare Equity"
  }
];

const projectColors: Record<string, string> = {
  "AI Research": "bg-webcrawler-primary/20 text-webcrawler-primary",
  "Environmental Studies": "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  "Post-Pandemic Economy": "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
  "Quantum Research": "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400",
  "Healthcare Equity": "bg-webcrawler-secondary/20 text-webcrawler-secondary",
};

const typeIcons: Record<string, any> = {
  "Journal": BarChart3,
  "Report": FolderPlus,
  "Article": Tag,
  "Conference Paper": Star,
  "Case Study": Search,
};

const Sources = () => {
  const [sources, setSources] = useState<Source[]>(mockSources);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [selectedSourceType, setSelectedSourceType] = useState<string | null>(null);
  const { toast } = useToast();

  const filteredSources = sources.filter(source => {
    // Search term filter
    const matchesSearch = searchTerm === "" || 
      source.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      source.snippet.toLowerCase().includes(searchTerm.toLowerCase()) ||
      source.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    // Project filter
    const matchesProject = selectedProject === null || source.project === selectedProject;
    
    // Type filter
    const matchesType = selectedSourceType === null || source.type === selectedSourceType;
    
    return matchesSearch && matchesProject && matchesType;
  });
  
  const projects = Array.from(new Set(sources.map(source => source.project).filter(Boolean) as string[]));
  const sourceTypes = Array.from(new Set(sources.map(source => source.type)));
  
  const handleRemoveSource = (id: string) => {
    setSources(sources.filter(source => source.id !== id));
    toast({
      description: "Source removed successfully",
    });
  };
  
  const handleToggleStarred = (id: string) => {
    setSources(sources.map(source => 
      source.id === id 
        ? { ...source, starred: !source.starred } 
        : source
    ));
    toast({
      description: "Source updated",
    });
  };

  return (
    <Layout isLoggedIn={true}>
      <div className="container mx-auto py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Your Research Sources</h1>
          <Button className="bg-webcrawler-primary hover:bg-webcrawler-primary/90">
            <Plus className="h-4 w-4 mr-2" /> Add New Source
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Filters sidebar */}
          <div className="md:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Filters</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Search</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input 
                      className="pl-10"
                      placeholder="Search sources..." 
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Project</label>
                  <Select 
                    value={selectedProject || "all"} 
                    onValueChange={(value) => setSelectedProject(value === "all" ? null : value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="All Projects" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Projects</SelectItem>
                      {projects.map((project) => (
                        <SelectItem key={project} value={project}>{project}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-medium">Type</label>
                  <Select 
                    value={selectedSourceType || "all"} 
                    onValueChange={(value) => setSelectedSourceType(value === "all" ? null : value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="All Types" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      {sourceTypes.map((type) => (
                        <SelectItem key={type} value={type}>{type}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedProject(null);
                    setSelectedSourceType(null);
                  }}
                >
                  Clear Filters
                </Button>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Projects</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {projects.map((project) => (
                    <div 
                      key={project} 
                      className={`px-3 py-2 rounded-md cursor-pointer transition-colors ${
                        selectedProject === project 
                          ? "bg-webcrawler-primary/10 dark:bg-webcrawler-primary/20" 
                          : "hover:bg-gray-100 dark:hover:bg-gray-800"
                      }`}
                      onClick={() => setSelectedProject(selectedProject === project ? null : project)}
                    >
                      <span className="text-sm font-medium">{project}</span>
                      <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">
                        ({sources.filter(source => source.project === project).length})
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="ghost" className="w-full text-webcrawler-primary">
                  <Plus className="h-4 w-4 mr-2" /> Create New Project
                </Button>
              </CardFooter>
            </Card>
          </div>
          
          {/* Main content */}
          <div className="md:col-span-3">
            <Tabs defaultValue="all">
              <div className="flex justify-between items-center mb-4">
                <TabsList>
                  <TabsTrigger value="all">All Sources ({sources.length})</TabsTrigger>
                  <TabsTrigger value="starred">Starred ({sources.filter(s => s.starred).length})</TabsTrigger>
                </TabsList>
                
                <Select defaultValue="date-new">
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="date-new">Newest First</SelectItem>
                    <SelectItem value="date-old">Oldest First</SelectItem>
                    <SelectItem value="alpha">Alphabetical</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <TabsContent value="all" className="mt-0">
                <div className="space-y-4">
                  {filteredSources.length > 0 ? (
                    filteredSources.map((source) => {
                      const Icon = source.type ? typeIcons[source.type] : null;
                      return (
                        <Card key={source.id} className="card-hover border">
                          <CardHeader className="pb-2">
                            <div className="flex justify-between">
                              <div className="space-y-1">
                                <CardTitle className="text-lg hover:text-webcrawler-primary transition-colors">
                                  <a href={source.url} target="_blank" rel="noopener noreferrer">
                                    {source.title}
                                  </a>
                                </CardTitle>
                                <CardDescription>
                                  {source.date.toLocaleDateString()} • {source.type}
                                </CardDescription>
                              </div>
                              <Button
                                variant="ghost"
                                size="icon"
                                className={`h-8 w-8 ${source.starred ? 'text-yellow-500' : ''}`}
                                onClick={() => handleToggleStarred(source.id)}
                              >
                                <Star className={`h-5 w-5 ${source.starred ? 'fill-current' : ''}`} />
                              </Button>
                            </div>
                          </CardHeader>
                          <CardContent className="pb-2">
                            <p className="text-sm text-gray-600 dark:text-gray-400">{source.snippet}</p>
                            <div className="mt-3 flex flex-wrap gap-2">
                              {source.project && (
                                <Badge variant="outline" className={projectColors[source.project]}>
                                  {source.project}
                                </Badge>
                              )}
                              {source.tags.map((tag, index) => (
                                <Badge key={index} variant="secondary">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </CardContent>
                          <CardFooter className="flex justify-between pt-2">
                            <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                              {Icon && <Icon className="h-3 w-3 mr-1" />}
                              <a 
                                href={source.url} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="hover:text-webcrawler-primary transition-colors"
                              >
                                {new URL(source.url).hostname}
                              </a>
                            </div>
                            <div>
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="sm">
                                    <Filter className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem>
                                    <FolderPlus className="h-4 w-4 mr-2" /> Add to Project
                                  </DropdownMenuItem>
                                  <DropdownMenuItem onClick={() => handleToggleStarred(source.id)}>
                                    <Star className="h-4 w-4 mr-2" /> {source.starred ? 'Remove Star' : 'Add Star'}
                                  </DropdownMenuItem>
                                  <DropdownMenuItem>
                                    <Tag className="h-4 w-4 mr-2" /> Manage Tags
                                  </DropdownMenuItem>
                                  <DropdownMenuSeparator />
                                  <DropdownMenuItem onClick={() => handleRemoveSource(source.id)} className="text-red-500 focus:text-red-500">
                                    <Trash2 className="h-4 w-4 mr-2" /> Delete
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                          </CardFooter>
                        </Card>
                      );
                    })
                  ) : (
                    <div className="text-center py-16 bg-gray-50 dark:bg-gray-800 rounded-lg border border-dashed">
                      <Search className="h-10 w-10 mx-auto mb-4 text-gray-400" />
                      <h3 className="text-lg font-medium mb-2">No sources found</h3>
                      <p className="text-gray-500 dark:text-gray-400 max-w-sm mx-auto mb-6">
                        {searchTerm || selectedProject || selectedSourceType
                          ? "Try changing your search or filters to find what you're looking for."
                          : "You haven't saved any sources yet. Start researching to save sources."}
                      </p>
                      <Button className="bg-webcrawler-primary hover:bg-webcrawler-primary/90">
                        Start Research
                      </Button>
                    </div>
                  )}
                </div>
              </TabsContent>
              
              <TabsContent value="starred" className="mt-0">
                <div className="space-y-4">
                  {filteredSources.filter(source => source.starred).length > 0 ? (
                    filteredSources
                      .filter(source => source.starred)
                      .map((source) => {
                        const Icon = source.type ? typeIcons[source.type] : null;
                        return (
                          <Card key={source.id} className="card-hover border">
                            <CardHeader className="pb-2">
                              <div className="flex justify-between">
                                <div className="space-y-1">
                                  <CardTitle className="text-lg hover:text-webcrawler-primary transition-colors">
                                    <a href={source.url} target="_blank" rel="noopener noreferrer">
                                      {source.title}
                                    </a>
                                  </CardTitle>
                                  <CardDescription>
                                    {source.date.toLocaleDateString()} • {source.type}
                                  </CardDescription>
                                </div>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="h-8 w-8 text-yellow-500"
                                  onClick={() => handleToggleStarred(source.id)}
                                >
                                  <Star className="h-5 w-5 fill-current" />
                                </Button>
                              </div>
                            </CardHeader>
                            <CardContent className="pb-2">
                              <p className="text-sm text-gray-600 dark:text-gray-400">{source.snippet}</p>
                              <div className="mt-3 flex flex-wrap gap-2">
                                {source.project && (
                                  <Badge variant="outline" className={projectColors[source.project]}>
                                    {source.project}
                                  </Badge>
                                )}
                                {source.tags.map((tag, index) => (
                                  <Badge key={index} variant="secondary">
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                            </CardContent>
                            <CardFooter className="flex justify-between pt-2">
                              <div className="flex items-center text-xs text-gray-500 dark:text-gray-400">
                                {Icon && <Icon className="h-3 w-3 mr-1" />}
                                <a 
                                  href={source.url} 
                                  target="_blank" 
                                  rel="noopener noreferrer"
                                  className="hover:text-webcrawler-primary transition-colors"
                                >
                                  {new URL(source.url).hostname}
                                </a>
                              </div>
                              <div>
                                <DropdownMenu>
                                  <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="sm">
                                      <Filter className="h-4 w-4" />
                                    </Button>
                                  </DropdownMenuTrigger>
                                  <DropdownMenuContent align="end">
                                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem>
                                      <FolderPlus className="h-4 w-4 mr-2" /> Add to Project
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => handleToggleStarred(source.id)}>
                                      <Star className="h-4 w-4 mr-2" /> Remove Star
                                    </DropdownMenuItem>
                                    <DropdownMenuItem>
                                      <Tag className="h-4 w-4 mr-2" /> Manage Tags
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem onClick={() => handleRemoveSource(source.id)} className="text-red-500 focus:text-red-500">
                                      <Trash2 className="h-4 w-4 mr-2" /> Delete
                                    </DropdownMenuItem>
                                  </DropdownMenuContent>
                                </DropdownMenu>
                              </div>
                            </CardFooter>
                          </Card>
                        );
                      })
                  ) : (
                    <div className="text-center py-16 bg-gray-50 dark:bg-gray-800 rounded-lg border border-dashed">
                      <Star className="h-10 w-10 mx-auto mb-4 text-gray-400" />
                      <h3 className="text-lg font-medium mb-2">No starred sources</h3>
                      <p className="text-gray-500 dark:text-gray-400 max-w-sm mx-auto mb-6">
                        {searchTerm || selectedProject || selectedSourceType
                          ? "Try changing your search or filters to find starred sources."
                          : "You haven't starred any sources yet. Click the star icon on sources to mark them as favorites."}
                      </p>
                    </div>
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Sources;
