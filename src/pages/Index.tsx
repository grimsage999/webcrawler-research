
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import FeaturesSection from "@/components/home/FeaturesSection";
import HowItWorksSection from "@/components/home/HowItWorksSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CtaSection from "@/components/home/CtaSection";
import AuthModal from "@/components/auth/AuthModal";
import { useToast } from "@/hooks/use-toast";
import { AuthProps } from "@/types/common";

const Index = ({ isLoggedIn = false, onLogin, onLogout }: AuthProps) => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isPageLoaded, setIsPageLoaded] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  
  useEffect(() => {
    // Add a small delay for smoother animation on initial load
    const timer = setTimeout(() => {
      setIsPageLoaded(true);
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);
  
  const handleLogin = (user: { email: string; name: string }) => {
    console.log("User logged in:", user);
    if (onLogin) {
      onLogin(user);
    }
    toast({
      title: "Welcome back!",
      description: `Logged in as ${user.email}`,
    });
  };
  
  const handleSignup = (user: { email: string; name: string }) => {
    console.log("User signed up:", user);
    if (onLogin) {
      onLogin(user);
    }
    toast({
      title: "Account created!",
      description: `Welcome to WEBCRAWLER, ${user.name}!`,
    });
  };
  
  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    }
    toast({
      title: "Logged out",
      description: "You have been logged out successfully.",
    });
  };
  
  const handleStartResearch = () => {
    if (!isLoggedIn) {
      setIsAuthModalOpen(true);
      return;
    }
    
    navigate("/research");
  };

  return (
    <Layout 
      isLoggedIn={isLoggedIn} 
      onLogin={() => setIsAuthModalOpen(true)} 
      onLogout={handleLogout}
    >
      <div className={`transition-opacity duration-500 ${isPageLoaded ? 'opacity-100' : 'opacity-0'}`}>
        <HeroSection 
          onStartResearch={handleStartResearch}
          isLoggedIn={isLoggedIn}
          onOpenAuthModal={() => setIsAuthModalOpen(true)}
        />
        <FeaturesSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <CtaSection onGetStarted={handleStartResearch} />
      </div>
      
      <AuthModal 
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLogin={handleLogin}
        onSignup={handleSignup}
      />
    </Layout>
  );
};

export default Index;
