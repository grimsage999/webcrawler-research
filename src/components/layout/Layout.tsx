
import { ReactNode } from "react";
import NavBar from "./NavBar";
import Footer from "./Footer";

interface LayoutProps {
  children: ReactNode;
  isLoggedIn?: boolean;
  onLogin?: () => void;
  onLogout?: () => void;
  hideFooter?: boolean;
}

const Layout = ({ 
  children, 
  isLoggedIn = false, 
  onLogin, 
  onLogout,
  hideFooter = false 
}: LayoutProps) => {
  return (
    <div className="flex flex-col min-h-screen">
      <NavBar isLoggedIn={isLoggedIn} onLogin={onLogin} onLogout={onLogout} />
      <main className="flex-grow pt-16">
        {children}
      </main>
      {!hideFooter && <Footer />}
    </div>
  );
};

export default Layout;
