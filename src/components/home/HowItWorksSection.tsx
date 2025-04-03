
import { Search, FileSearch, Database, Brain } from "lucide-react";

const steps = [
  {
    title: "Ask Your Question",
    description: "Enter your research query in natural language. Our system understands complex questions and research intentions.",
    icon: Search,
    color: "bg-webcrawler-primary",
  },
  {
    title: "Crawl the Web",
    description: "Our AI searches across the web to find relevant, high-quality sources including academic papers, reliable websites, and databases.",
    icon: FileSearch,
    color: "bg-webcrawler-secondary",
  },
  {
    title: "Process Information",
    description: "Advanced algorithms process and organize the gathered information, identifying key concepts and relationships.",
    icon: Database,
    color: "bg-webcrawler-accent",
  },
  {
    title: "Generate Insights",
    description: "The AI synthesizes findings into comprehensive answers with citations, allowing you to explore sources for deeper understanding.",
    icon: Brain,
    color: "bg-green-500",
  },
];

const HowItWorksSection = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How WEBCRAWLER Works</h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Our sophisticated pipeline turns your questions into comprehensive research results in seconds.
          </p>
        </div>
        
        <div className="relative">
          {/* Connection line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700 hidden md:block transform -translate-x-1/2" />
          
          <div className="space-y-12 md:space-y-0 relative">
            {steps.map((step, index) => (
              <div key={index} className={`md:flex items-center ${index % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}>
                  <div className={`mb-4 md:mb-0 ${index % 2 === 0 ? 'md:ml-auto' : ''}`}>
                    <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300">{step.description}</p>
                  </div>
                </div>
                
                <div className="md:w-0 relative flex justify-center my-8 md:my-0">
                  <div className={`${step.color} w-16 h-16 rounded-full flex items-center justify-center shadow-lg text-white z-10`}>
                    <step.icon className="h-8 w-8" />
                  </div>
                </div>
                
                <div className="md:w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
