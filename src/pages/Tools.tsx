
import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  FileText,
  BookOpen,
  BarChart2,
  Languages,
  Share2,
  Search,
  Download,
  Upload,
  Copy,
  Shuffle,
} from "lucide-react";

const toolCategories = [
  {
    id: "templates",
    name: "Templates",
    icon: FileText,
    color: "bg-webcrawler-primary/10 text-webcrawler-primary",
    description: "Research paper templates in various formats and styles",
    tools: [
      {
        name: "APA Format Template",
        description: "7th Edition APA style research paper template",
        icon: FileText,
        action: "Download",
      },
      {
        name: "MLA Format Template",
        description: "9th Edition MLA style research paper template",
        icon: FileText,
        action: "Download",
      },
      {
        name: "Chicago Format Template",
        description: "17th Edition Chicago style research paper template",
        icon: FileText,
        action: "Download",
      },
      {
        name: "IEEE Format Template",
        description: "IEEE conference and journal paper template",
        icon: FileText,
        action: "Download",
      },
    ],
  },
  {
    id: "citations",
    name: "Citations",
    icon: BookOpen,
    color: "bg-webcrawler-secondary/10 text-webcrawler-secondary",
    description: "Generate and manage citations in various formats",
    tools: [
      {
        name: "Citation Generator",
        description: "Create citations in APA, MLA, Chicago and other styles",
        icon: BookOpen,
        action: "Use Tool",
      },
      {
        name: "Bibliography Manager",
        description: "Organize and export your citations as a bibliography",
        icon: BookOpen,
        action: "Use Tool",
      },
      {
        name: "DOI & URL Importer",
        description: "Automatically extract metadata from DOIs and URLs",
        icon: Upload,
        action: "Import",
      },
    ],
  },
  {
    id: "visualization",
    name: "Visualization",
    icon: BarChart2,
    color: "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400",
    description: "Create charts and visualizations from your research data",
    tools: [
      {
        name: "Chart Creator",
        description: "Generate bar, line, and pie charts from data",
        icon: BarChart2,
        action: "Create Chart",
      },
      {
        name: "Mind Map Tool",
        description: "Create visual connections between research concepts",
        icon: Share2,
        action: "Create Map",
      },
      {
        name: "Data Table Visualizer",
        description: "Convert spreadsheet data into interactive visualizations",
        icon: Upload,
        action: "Upload Data",
      },
    ],
  },
  {
    id: "translator",
    name: "Translator",
    icon: Languages,
    color: "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
    description: "Translate research content between multiple languages",
    tools: [
      {
        name: "Academic Translator",
        description: "Translate while preserving academic terminology",
        icon: Languages,
        action: "Translate",
      },
      {
        name: "Paper Translation",
        description: "Full document translation with formatting preservation",
        icon: Upload,
        action: "Upload Document",
      },
      {
        name: "Cross-Language Search",
        description: "Search papers in multiple languages simultaneously",
        icon: Search,
        action: "Search",
      },
    ],
  },
  {
    id: "comparison",
    name: "Comparison",
    icon: Shuffle,
    color: "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400",
    description: "Compare and analyze different sources and data",
    tools: [
      {
        name: "Source Comparison",
        description: "Compare arguments and findings across multiple sources",
        icon: Shuffle,
        action: "Compare Sources",
      },
      {
        name: "Dataset Comparison",
        description: "Visual comparison of different research datasets",
        icon: BarChart2,
        action: "Compare Data",
      },
      {
        name: "Text Analysis Tool",
        description: "Analyze similarities and differences between texts",
        icon: Search,
        action: "Analyze Text",
      },
    ],
  },
];

const Tools = () => {
  const [selectedCategory, setSelectedCategory] = useState(toolCategories[0].id);

  return (
    <Layout isLoggedIn={true}>
      <div className="container mx-auto py-8">
        <div className="max-w-3xl mx-auto text-center mb-8">
          <h1 className="text-3xl font-bold mb-4">Research Tools</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Access powerful tools to enhance your research workflow and productivity.
          </p>
        </div>
        
        <Tabs 
          value={selectedCategory} 
          onValueChange={setSelectedCategory}
          className="max-w-5xl mx-auto"
        >
          <div className="flex justify-center mb-8">
            <TabsList className="grid grid-cols-3 md:grid-cols-5 gap-1">
              {toolCategories.map((category) => {
                const Icon = category.icon;
                return (
                  <TabsTrigger 
                    key={category.id} 
                    value={category.id}
                    className="flex flex-col items-center p-3 gap-1"
                  >
                    <div className={`w-8 h-8 rounded-full ${category.color} flex items-center justify-center`}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <span>{category.name}</span>
                  </TabsTrigger>
                )
              })}
            </TabsList>
          </div>
          
          {toolCategories.map((category) => (
            <TabsContent key={category.id} value={category.id} className="mt-0">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold mb-2">{category.name}</h2>
                <p className="text-gray-600 dark:text-gray-300">{category.description}</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.tools.map((tool, index) => {
                  const Icon = tool.icon;
                  return (
                    <Card key={index} className="card-hover">
                      <CardHeader>
                        <div className={`w-12 h-12 rounded-full ${category.color} flex items-center justify-center mb-4`}>
                          <Icon className="h-6 w-6" />
                        </div>
                        <CardTitle>{tool.name}</CardTitle>
                        <CardDescription>{tool.description}</CardDescription>
                      </CardHeader>
                      <CardFooter>
                        <Button className="w-full bg-webcrawler-primary hover:bg-webcrawler-primary/90">
                          {tool.action === "Download" ? <Download className="mr-2 h-4 w-4" /> : 
                           tool.action === "Import" || tool.action === "Upload Data" || tool.action === "Upload Document" ? 
                             <Upload className="mr-2 h-4 w-4" /> : 
                           tool.action === "Create Chart" || tool.action === "Create Map" ? 
                             <BarChart2 className="mr-2 h-4 w-4" /> :
                           <Icon className="mr-2 h-4 w-4" />
                          }
                          {tool.action}
                        </Button>
                      </CardFooter>
                    </Card>
                  );
                })}
              </div>
              
              <div className="mt-10 bg-gray-50 dark:bg-slate-800 p-6 rounded-xl">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-medium mb-1">Need a custom research tool?</h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Our team can build specialized tools tailored to your specific research needs.
                    </p>
                  </div>
                  <Button variant="outline" className="flex-shrink-0">
                    Contact Us
                  </Button>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </Layout>
  );
};

export default Tools;
