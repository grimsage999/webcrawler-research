
import { Link } from "react-router-dom";
import { 
  Facebook, Twitter, Instagram, Linkedin, Github, Mail 
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-100 dark:bg-slate-900 pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and description */}
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center mb-4">
              <span className="font-montserrat font-bold text-2xl bg-gradient-to-r from-webcrawler-primary via-webcrawler-secondary to-webcrawler-accent bg-clip-text text-transparent">
                WEBCRAWLER
              </span>
            </Link>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              An AI-powered research assistant that helps you gather, analyze, and organize web information.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-webcrawler-primary dark:hover:text-webcrawler-accent">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-webcrawler-primary dark:hover:text-webcrawler-accent">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-webcrawler-primary dark:hover:text-webcrawler-accent">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-webcrawler-primary dark:hover:text-webcrawler-accent">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-webcrawler-primary dark:hover:text-webcrawler-accent">
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          {/* Features */}
          <div>
            <h3 className="text-sm font-semibold text-gray-800 dark:text-white uppercase mb-4">Features</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/research" className="text-sm text-gray-600 dark:text-gray-400 hover:text-webcrawler-primary dark:hover:text-webcrawler-accent">
                  AI Chat Research
                </Link>
              </li>
              <li>
                <Link to="/sources" className="text-sm text-gray-600 dark:text-gray-400 hover:text-webcrawler-primary dark:hover:text-webcrawler-accent">
                  Source Management
                </Link>
              </li>
              <li>
                <Link to="/tools" className="text-sm text-gray-600 dark:text-gray-400 hover:text-webcrawler-primary dark:hover:text-webcrawler-accent">
                  Research Tools
                </Link>
              </li>
              <li>
                <Link to="/profile" className="text-sm text-gray-600 dark:text-gray-400 hover:text-webcrawler-primary dark:hover:text-webcrawler-accent">
                  User Profiles
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Resources */}
          <div>
            <h3 className="text-sm font-semibold text-gray-800 dark:text-white uppercase mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/documentation" className="text-sm text-gray-600 dark:text-gray-400 hover:text-webcrawler-primary dark:hover:text-webcrawler-accent">
                  Documentation
                </Link>
              </li>
              <li>
                <Link to="/templates" className="text-sm text-gray-600 dark:text-gray-400 hover:text-webcrawler-primary dark:hover:text-webcrawler-accent">
                  Paper Templates
                </Link>
              </li>
              <li>
                <Link to="/blog" className="text-sm text-gray-600 dark:text-gray-400 hover:text-webcrawler-primary dark:hover:text-webcrawler-accent">
                  Blog
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-sm text-gray-600 dark:text-gray-400 hover:text-webcrawler-primary dark:hover:text-webcrawler-accent">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-gray-800 dark:text-white uppercase mb-4">Contact</h3>
            <ul className="space-y-2">
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                <span className="text-sm text-gray-600 dark:text-gray-400">support@webcrawler.ai</span>
              </li>
            </ul>
            <div className="mt-4">
              <h4 className="text-sm font-semibold text-gray-800 dark:text-white mb-2">Subscribe to our newsletter</h4>
              <form className="flex">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="flex-grow px-3 py-2 text-sm border border-r-0 rounded-l-md focus:outline-none focus:ring-2 focus:ring-webcrawler-primary"
                />
                <button 
                  type="submit" 
                  className="px-4 py-2 text-sm bg-webcrawler-primary text-white rounded-r-md hover:bg-webcrawler-primary/90 transition-colors"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-800">
          <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
            &copy; {new Date().getFullYear()} WEBCRAWLER. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
