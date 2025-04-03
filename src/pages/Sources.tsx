
import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { AuthProps } from "@/types/common";
import { Button } from "@/components/ui/button";
import { PlusCircle, FileText, List, Grid3X3 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";

interface SourcesProps extends AuthProps {}

const Sources = ({ isLoggedIn = false }: SourcesProps) => {
  const [viewType, setViewType] = useState<"grid" | "list">("grid");
  const { toast } = useToast();
  
  // Sample data for sources
  const sources = [
    {
      id: 1,
      title: "Research Paper on AI Ethics",
      description: "Comprehensive analysis of ethical considerations in artificial intelligence development",
      date: "Jan 1, 2023",
      tags: ["AI", "Ethics", "Research"]
    },
    {
      id: 2,
      title: "Machine Learning Applications in Healthcare",
      description: "Study on how machine learning is transforming the healthcare industry",
      date: "Feb 15, 2023",
      tags: ["Machine Learning", "Healthcare"]
    },
    {
      id: 3,
      title: "Data Mining Techniques for Big Data",
      description: "Overview of modern data mining approaches for large datasets",
      date: "Mar 10, 2023",
      tags: ["Data Mining", "Big Data"]
    },
    {
      id: 4,
      title: "Neural Networks: A Beginner's Guide",
      description: "Introduction to neural networks with practical examples",
      date: "Apr 22, 2023",
      tags: ["Neural Networks", "Beginner"]
    },
    {
      id: 5,
      title: "The Impact of Blockchain on Supply Chain",
      description: "Analysis of how blockchain technology is revolutionizing supply chain management",
      date: "May 8, 2023",
      tags: ["Blockchain", "Supply Chain"]
    },
    {
      id: 6,
      title: "Cloud Computing Security Challenges",
      description: "Exploration of security issues in modern cloud computing environments",
      date: "Jun 14, 2023",
      tags: ["Cloud Computing", "Security"]
    }
  ];

  const handleViewSource = (id: number) => {
    toast({
      title: "Source Selected",
      description: `You selected source #${id}. View details feature coming soon.`
    });
  };

  const handleAddSource = () => {
    toast({
      title: "Add New Source",
      description: "Add new source feature coming soon."
    });
  };

  return (
    <Layout isLoggedIn={isLoggedIn}>
      <div className="container mx-auto py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold">Research Sources</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">Browse, manage and organize your research sources.</p>
          </div>
          <div className="mt-4 md:mt-0 flex items-center gap-4">
            <Button onClick={handleAddSource} className="flex items-center gap-2">
              <PlusCircle className="h-4 w-4" />
              Add Source
            </Button>
            <div className="bg-gray-100 dark:bg-gray-800 rounded-md p-1 flex items-center">
              <Button 
                variant={viewType === "grid" ? "default" : "ghost"} 
                size="sm"
                onClick={() => setViewType("grid")}
                className="h-8 w-8 p-0"
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button 
                variant={viewType === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewType("list")}
                className="h-8 w-8 p-0"
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
        
        <Tabs defaultValue="all">
          <TabsList>
            <TabsTrigger value="all">All Sources</TabsTrigger>
            <TabsTrigger value="papers">Papers</TabsTrigger>
            <TabsTrigger value="websites">Websites</TabsTrigger>
            <TabsTrigger value="books">Books</TabsTrigger>
          </TabsList>
        </Tabs>

        {viewType === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6 animate-fade-in">
            {sources.map((source) => (
              <div key={source.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow bg-white dark:bg-gray-800">
                <div className="flex items-start">
                  <FileText className="h-5 w-5 mr-2 text-webcrawler-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg">{source.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm mt-1">
                      {source.description}
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-1">
                  {source.tags.map((tag, idx) => (
                    <span key={idx} className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-4 flex justify-between items-center">
                  <span className="text-xs text-gray-500">{source.date}</span>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="text-webcrawler-primary text-sm hover:underline"
                    onClick={() => handleViewSource(source.id)}
                  >
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-6 space-y-3 animate-fade-in">
            {sources.map((source) => (
              <div key={source.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow bg-white dark:bg-gray-800 flex items-center justify-between">
                <div className="flex items-center">
                  <FileText className="h-5 w-5 mr-3 text-webcrawler-primary flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold">{source.title}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-gray-500">{source.date}</span>
                      <div className="flex gap-1">
                        {source.tags.slice(0, 2).map((tag, idx) => (
                          <span key={idx} className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-full">
                            {tag}
                          </span>
                        ))}
                        {source.tags.length > 2 && (
                          <span className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-full">
                            +{source.tags.length - 2}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => handleViewSource(source.id)}
                >
                  View
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Sources;
