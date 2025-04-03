
import { useState, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Index from "./pages/Index";
import Research from "./pages/Research";
import Sources from "./pages/Sources";
import Tools from "./pages/Tools";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";
import "./App.css";

// Create a persistent query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000, // 1 minute
      refetchOnWindowFocus: false,
    },
  },
});

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Check for saved auth state on load
  useEffect(() => {
    const savedAuthState = localStorage.getItem("webcrawler-auth");
    if (savedAuthState) {
      try {
        const authData = JSON.parse(savedAuthState);
        setIsLoggedIn(!!authData.isLoggedIn);
      } catch (e) {
        console.error("Failed to parse saved auth state:", e);
        localStorage.removeItem("webcrawler-auth");
      }
    }
  }, []);

  // Save auth state when it changes
  useEffect(() => {
    localStorage.setItem("webcrawler-auth", JSON.stringify({ isLoggedIn }));
  }, [isLoggedIn]);

  const handleLogin = (userData: any) => {
    setIsLoggedIn(true);
    // Store user data if needed
    localStorage.setItem("webcrawler-user", JSON.stringify(userData));
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem("webcrawler-user");
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route 
              path="/" 
              element={
                <Index 
                  isLoggedIn={isLoggedIn} 
                  onLogin={handleLogin} 
                  onLogout={handleLogout}
                />
              } 
            />
            <Route 
              path="/research" 
              element={
                <Research 
                  isLoggedIn={isLoggedIn} 
                  onLogin={handleLogin} 
                />
              } 
            />
            <Route 
              path="/sources" 
              element={
                <Sources 
                  isLoggedIn={isLoggedIn}
                />
              } 
            />
            <Route 
              path="/tools" 
              element={
                <Tools 
                  isLoggedIn={isLoggedIn}
                />
              } 
            />
            <Route 
              path="/profile" 
              element={
                <Profile 
                  isLoggedIn={isLoggedIn} 
                  onLogout={handleLogout}
                />
              } 
            />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
