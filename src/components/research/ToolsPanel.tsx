
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FileText, Download, Copy, Edit3 } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const ToolsPanel = () => {
  const [selectedTemplate, setSelectedTemplate] = useState("apa");
  const [citationStyle, setCitationStyle] = useState("apa");
  const [visualizationType, setVisualizationType] = useState("bar");
  const [sourceLanguage, setSourceLanguage] = useState("en");
  const [targetLanguage, setTargetLanguage] = useState("es");
  const { toast } = useToast();
  
  const handleDownloadTemplate = () => {
    toast({
      title: "Template Downloaded",
      description: `${selectedTemplate.toUpperCase()} template has been downloaded.`
    });
  };
  
  const handleGenerateCitation = () => {
    toast({
      title: "Citation Generated",
      description: `Citation in ${citationStyle.toUpperCase()} style has been copied to clipboard.`
    });
  };
  
  const handleCreateVisualization = () => {
    toast({
      title: "Visualization Created",
      description: "Your data visualization has been generated."
    });
  };
  
  const handleTranslateText = () => {
    toast({
      title: "Text Translated",
      description: `Text has been translated from ${sourceLanguage.toUpperCase()} to ${targetLanguage.toUpperCase()}.`
    });
  };

  return (
    <ScrollArea className="h-full">
      <div className="p-4">
        <h2 className="text-xl font-bold mb-4">Research Tools</h2>
        
        <Tabs defaultValue="templates">
          <TabsList className="grid grid-cols-4 mb-6">
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="citations">Citations</TabsTrigger>
            <TabsTrigger value="visualization">Visualization</TabsTrigger>
            <TabsTrigger value="translator">Translator</TabsTrigger>
          </TabsList>
          
          {/* Templates Tab */}
          <TabsContent value="templates">
            <div className="space-y-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Download research paper templates to streamline your writing process.
              </p>
              
              <div className="grid gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">APA Format</CardTitle>
                    <CardDescription>
                      7th Edition APA style research paper template
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center">
                        <FileText className="h-5 w-5 mr-2 text-webcrawler-primary" />
                        <span>APA_Template.docx</span>
                      </div>
                      <Button 
                        variant="outline"
                        size="sm"
                        onClick={handleDownloadTemplate}
                      >
                        <Download className="h-4 w-4 mr-1" /> Download
                      </Button>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">MLA Format</CardTitle>
                    <CardDescription>
                      9th Edition MLA style research paper template
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center">
                        <FileText className="h-5 w-5 mr-2 text-webcrawler-primary" />
                        <span>MLA_Template.docx</span>
                      </div>
                      <Button 
                        variant="outline"
                        size="sm"
                        onClick={handleDownloadTemplate}
                      >
                        <Download className="h-4 w-4 mr-1" /> Download
                      </Button>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-lg">Chicago Format</CardTitle>
                    <CardDescription>
                      17th Edition Chicago style research paper template
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center">
                        <FileText className="h-5 w-5 mr-2 text-webcrawler-primary" />
                        <span>Chicago_Template.docx</span>
                      </div>
                      <Button 
                        variant="outline"
                        size="sm"
                        onClick={handleDownloadTemplate}
                      >
                        <Download className="h-4 w-4 mr-1" /> Download
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
          
          {/* Citations Tab */}
          <TabsContent value="citations">
            <div className="space-y-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Generate properly formatted citations for your sources.
              </p>
              
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Citation Generator</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="citation-style">Citation Style</Label>
                    <Select value={citationStyle} onValueChange={setCitationStyle}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select style" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="apa">APA (7th Edition)</SelectItem>
                        <SelectItem value="mla">MLA (9th Edition)</SelectItem>
                        <SelectItem value="chicago">Chicago (17th Edition)</SelectItem>
                        <SelectItem value="harvard">Harvard</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="source-type">Source Type</Label>
                    <Select defaultValue="website">
                      <SelectTrigger>
                        <SelectValue placeholder="Select source type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="website">Website</SelectItem>
                        <SelectItem value="book">Book</SelectItem>
                        <SelectItem value="journal">Journal Article</SelectItem>
                        <SelectItem value="newspaper">Newspaper</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <Accordion type="single" collapsible>
                    <AccordionItem value="manual">
                      <AccordionTrigger>Manual Entry</AccordionTrigger>
                      <AccordionContent className="space-y-3">
                        <div className="space-y-2">
                          <Label>Title</Label>
                          <Input placeholder="Source title" />
                        </div>
                        <div className="space-y-2">
                          <Label>Author(s)</Label>
                          <Input placeholder="Author names" />
                        </div>
                        <div className="space-y-2">
                          <Label>Publication Date</Label>
                          <Input type="date" />
                        </div>
                        <div className="space-y-2">
                          <Label>URL</Label>
                          <Input placeholder="https://example.com" />
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="auto">
                      <AccordionTrigger>Automatic Detection</AccordionTrigger>
                      <AccordionContent className="space-y-3">
                        <div className="space-y-2">
                          <Label>Paste URL or DOI</Label>
                          <Input placeholder="https://doi.org/10.xxxx/xxxxx" />
                        </div>
                        <div className="flex items-center space-x-2">
                          <Switch id="auto-detect" />
                          <Label htmlFor="auto-detect">Enable automatic metadata extraction</Label>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                  
                  <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-md border">
                    <p className="text-sm font-mono">
                      {citationStyle === "apa" ? 
                        "Smith, J. (2023). Article title. Journal Name, 10(2), 45-67. https://doi.org/10.xxxx/xxxxx" :
                        citationStyle === "mla" ? 
                        "Smith, John. \"Article Title.\" Journal Name, vol. 10, no. 2, 2023, pp. 45-67." :
                        "Smith, John. 2023. \"Article Title.\" Journal Name 10 (2): 45-67."
                      }
                    </p>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button 
                      className="flex-1"
                      onClick={handleGenerateCitation}
                    >
                      <Copy className="h-4 w-4 mr-1" /> Copy Citation
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <Edit3 className="h-4 w-4 mr-1" /> Edit
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          {/* Visualization Tab */}
          <TabsContent value="visualization">
            <div className="space-y-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Create visualizations from your research data.
              </p>
              
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Data Visualization</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="visualization-type">Chart Type</Label>
                    <Select value={visualizationType} onValueChange={setVisualizationType}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select chart type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="bar">Bar Chart</SelectItem>
                        <SelectItem value="line">Line Chart</SelectItem>
                        <SelectItem value="pie">Pie Chart</SelectItem>
                        <SelectItem value="scatter">Scatter Plot</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="data-input">Data Input</Label>
                    <div className="flex space-x-2">
                      <Button variant="outline" className="flex-1">Upload CSV</Button>
                      <Button variant="outline" className="flex-1">Paste Data</Button>
                    </div>
                  </div>
                  
                  <div className="aspect-video bg-gray-100 dark:bg-gray-800 rounded-md flex items-center justify-center">
                    <p className="text-gray-500 dark:text-gray-400">
                      {visualizationType === "bar" ? "Bar Chart Preview" : 
                       visualizationType === "line" ? "Line Chart Preview" :
                       visualizationType === "pie" ? "Pie Chart Preview" :
                       "Scatter Plot Preview"}
                    </p>
                  </div>
                  
                  <Button onClick={handleCreateVisualization}>
                    Create Visualization
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          {/* Translator Tab */}
          <TabsContent value="translator">
            <div className="space-y-4">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Translate research content between languages while preserving academic context.
              </p>
              
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Academic Translator</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex space-x-4">
                    <div className="flex-1">
                      <Label htmlFor="source-language" className="mb-2 block">From</Label>
                      <Select value={sourceLanguage} onValueChange={setSourceLanguage}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select language" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="en">English</SelectItem>
                          <SelectItem value="es">Spanish</SelectItem>
                          <SelectItem value="fr">French</SelectItem>
                          <SelectItem value="de">German</SelectItem>
                          <SelectItem value="zh">Chinese</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex-1">
                      <Label htmlFor="target-language" className="mb-2 block">To</Label>
                      <Select value={targetLanguage} onValueChange={setTargetLanguage}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select language" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="en">English</SelectItem>
                          <SelectItem value="es">Spanish</SelectItem>
                          <SelectItem value="fr">French</SelectItem>
                          <SelectItem value="de">German</SelectItem>
                          <SelectItem value="zh">Chinese</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Source Text</Label>
                    <textarea 
                      className="w-full h-32 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-webcrawler-primary focus:border-transparent"
                      placeholder="Enter text to translate..."
                    ></textarea>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Translated Text</Label>
                    <div className="w-full h-32 p-2 border rounded-md bg-gray-50 dark:bg-gray-800">
                      {sourceLanguage === "en" && targetLanguage === "es" ? 
                        "Texto traducido aparecerá aquí..." :
                        sourceLanguage === "en" && targetLanguage === "fr" ?
                        "Le texte traduit apparaîtra ici..." :
                        "Translated text will appear here..."
                      }
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button 
                      className="flex-1"
                      onClick={handleTranslateText}
                    >
                      Translate
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <Copy className="h-4 w-4 mr-1" /> Copy Translation
                    </Button>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Switch id="preserve-academic" defaultChecked />
                    <Label htmlFor="preserve-academic">Preserve academic terminology</Label>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </ScrollArea>
  );
};

export default ToolsPanel;
