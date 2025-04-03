import { AuthProps } from "@/types/common";
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Search, FileText, Link as LinkIcon, Code, Database, ChevronRight } from "lucide-react";

interface ToolsProps extends AuthProps {}

const Tools = ({ isLoggedIn = false }: ToolsProps) => {
  return (
    <Layout isLoggedIn={isLoggedIn}>
      <div className="container mx-auto py-8">
        <h1 className="text-3xl font-bold mb-6">Research Tools</h1>
        <p className="text-gray-600 dark:text-gray-300 mb-8">
          Access powerful tools to enhance your research workflow and improve productivity.
        </p>
        
        <Tabs defaultValue="search" className="w-full">
          <TabsList className="grid grid-cols-4 mb-8">
            <TabsTrigger value="search">Search Tools</TabsTrigger>
            <TabsTrigger value="extraction">Data Extraction</TabsTrigger>
            <TabsTrigger value="analysis">Analysis</TabsTrigger>
            <TabsTrigger value="integration">Integrations</TabsTrigger>
          </TabsList>
          
          <TabsContent value="search" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Search className="h-5 w-5 mr-2 text-webcrawler-primary" />
                    Advanced Search
                  </CardTitle>
                  <CardDescription>
                    Search across multiple databases with advanced filters
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                    Use boolean operators, field-specific searches, and filters to find exactly what you need.
                  </p>
                  <Button variant="default" className="w-full">
                    Launch Tool
                  </Button>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <FileText className="h-5 w-5 mr-2 text-webcrawler-secondary" />
                    Document Search
                  </CardTitle>
                  <CardDescription>
                    Search within documents and PDFs
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                    Extract and search text from PDFs, Word documents, and other file formats.
                  </p>
                  <Button variant="default" className="w-full">
                    Launch Tool
                  </Button>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <LinkIcon className="h-5 w-5 mr-2 text-webcrawler-accent" />
                    Citation Finder
                  </CardTitle>
                  <CardDescription>
                    Find and format citations
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                    Automatically generate citations in various formats (APA, MLA, Chicago, etc.).
                  </p>
                  <Button variant="default" className="w-full">
                    Launch Tool
                  </Button>
                </CardContent>
              </Card>
            </div>
            
            <Card>
              <CardHeader>
                <CardTitle>Quick Search</CardTitle>
                <CardDescription>
                  Search across all available databases and sources
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex w-full max-w-sm items-center space-x-2">
                  <Input type="text" placeholder="Enter search terms..." />
                  <Button type="submit">Search</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="extraction" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Code className="h-5 w-5 mr-2 text-webcrawler-primary" />
                    Web Scraper
                  </CardTitle>
                  <CardDescription>
                    Extract data from websites
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                    Extract structured data from websites with our easy-to-use web scraping tool.
                  </p>
                  <Button variant="default" className="w-full">
                    Launch Tool
                  </Button>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Database className="h-5 w-5 mr-2 text-webcrawler-secondary" />
                    Data Extractor
                  </CardTitle>
                  <CardDescription>
                    Extract data from PDFs and documents
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                    Pull structured data from PDFs, images, and other document formats.
                  </p>
                  <Button variant="default" className="w-full">
                    Launch Tool
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          <TabsContent value="analysis" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Analysis Tools</CardTitle>
                <CardDescription>
                  Tools for analyzing research data
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-500 dark:text-gray-400 mb-4">
                  Analysis tools are coming soon. Stay tuned for updates!
                </p>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="integration" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Available Integrations</CardTitle>
                <CardDescription>
                  Connect with other research tools and platforms
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-center justify-between p-2 border rounded-md">
                    <span>Zotero</span>
                    <Button variant="ghost" size="sm">
                      Connect <ChevronRight className="ml-1 h-4 w-4" />
                    </Button>
                  </li>
                  <li className="flex items-center justify-between p-2 border rounded-md">
                    <span>Mendeley</span>
                    <Button variant="ghost" size="sm">
                      Connect <ChevronRight className="ml-1 h-4 w-4" />
                    </Button>
                  </li>
                  <li className="flex items-center justify-between p-2 border rounded-md">
                    <span>Google Scholar</span>
                    <Button variant="ghost" size="sm">
                      Connect <ChevronRight className="ml-1 h-4 w-4" />
                    </Button>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default Tools;
