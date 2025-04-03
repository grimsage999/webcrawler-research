
import { ReactNode } from "react";
import NavBar from "./NavBar";
import Footer from "./Footer";
import SpiderWebBackground from "../common/SpiderWebBackground";

interface LayoutProps {
  children: ReactNode;
  isLoggedIn?: boolean;
  onLogin?: () => void;
  onLogout?: () => void;
  hideFooter?: boolean;
  showWebBackground?: boolean;
}

const Layout = ({ 
  children, 
  isLoggedIn = false, 
  onLogin, 
  onLogout,
  hideFooter = false,
  showWebBackground = true
}: LayoutProps) => {
  return (
    <div className="flex flex-col min-h-screen relative">
      {showWebBackground && <SpiderWebBackground />}
      <NavBar isLoggedIn={isLoggedIn} onLogin={onLogin} onLogout={onLogout} />
      <main className="flex-grow pt-16 relative z-10 animate-fade-in">
        {children}
      </main>
      {!hideFooter && <Footer />}
    </div>
  );
};

export default Layout;
