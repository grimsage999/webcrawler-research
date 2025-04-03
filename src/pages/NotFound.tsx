
import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Search, Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-slate-900 p-4">
      <div className="text-center max-w-md">
        <div className="bg-white dark:bg-slate-800 p-8 rounded-xl shadow-lg">
          <div className="inline-block p-4 bg-webcrawler-primary/10 dark:bg-webcrawler-primary/20 rounded-full mb-6">
            <Search className="h-12 w-12 text-webcrawler-primary" />
          </div>
          
          <h1 className="text-4xl font-bold mb-4">Page Not Found</h1>
          
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
            The page you're looking for doesn't exist or has been moved.
          </p>
          
          <div className="space-y-3">
            <Button asChild className="w-full bg-webcrawler-primary hover:bg-webcrawler-primary/90">
              <Link to="/" className="flex items-center justify-center">
                <Home className="mr-2 h-4 w-4" /> Return to Home
              </Link>
            </Button>
            
            <Button asChild variant="outline" className="w-full">
              <Link to="/research" className="flex items-center justify-center">
                <Search className="mr-2 h-4 w-4" /> Go to Research
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
