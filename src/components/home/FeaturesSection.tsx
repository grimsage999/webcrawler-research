
import { Search, BookOpen, Save, BarChart4, FileText, Languages } from "lucide-react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const features = [
  {
    title: "AI-Powered Research",
    description: "Get instant answers to complex research questions with our advanced AI assistant that searches and synthesizes information from across the web.",
    icon: Search,
    color: "bg-webcrawler-primary/10 text-webcrawler-primary"
  },
  {
    title: "Source Management",
    description: "Save, organize, and categorize your sources by project or topic. Never lose an important reference again.",
    icon: Save,
    color: "bg-webcrawler-secondary/10 text-webcrawler-secondary"
  },
  {
    title: "Citation Generation",
    description: "Automatically generate properly formatted citations in APA, MLA, Chicago, and other styles with a single click.",
    icon: BookOpen,
    color: "bg-webcrawler-accent/10 text-webcrawler-accent"
  },
  {
    title: "Paper Templates",
    description: "Access research paper templates in various formats to streamline your writing process and ensure proper structure.",
    icon: FileText,
    color: "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
  },
  {
    title: "Data Visualization",
    description: "Transform complex data into clear, interactive visualizations to better understand relationships and patterns.",
    icon: BarChart4,
    color: "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400"
  },
  {
    title: "Translation Tools",
    description: "Break language barriers by translating research content between multiple languages while preserving academic context.",
    icon: Languages,
    color: "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400"
  }
];

const FeaturesSection = () => {
  return (
    <section className="py-16 md:py-24 bg-gray-50 dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Powerful Features for Researchers</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            WEBCRAWLER combines cutting-edge AI with practical tools designed specifically for academic and professional research needs.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="card-hover border-0 shadow-md">
              <CardHeader>
                <div className={`w-12 h-12 rounded-full ${feature.color} flex items-center justify-center mb-4`}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{feature.description}</CardDescription>
              </CardContent>
              <CardFooter>
                <Button variant="ghost" className="text-webcrawler-primary hover:text-webcrawler-primary hover:bg-webcrawler-primary/10">
                  Learn more
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
