
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CtaSectionProps {
  onGetStarted: () => void;
}

const CtaSection = ({ onGetStarted }: CtaSectionProps) => {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      <div className="absolute inset-0 hero-gradient opacity-10 -z-10" />
      
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-webcrawler-primary via-webcrawler-secondary to-webcrawler-accent bg-clip-text text-transparent">
            Ready to Transform Your Research Process?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto">
            Join researchers worldwide who are using WEBCRAWLER to accelerate their discoveries, organize their sources, and generate valuable insights.
          </p>
          <Button 
            onClick={onGetStarted}
            className="bg-webcrawler-primary hover:bg-webcrawler-primary/90 text-white py-6 px-8 rounded-lg shadow-md transition-all duration-300 text-lg font-medium"
            size="lg"
          >
            Get Started Now <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
            No credit card required • Free plan available
          </p>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
