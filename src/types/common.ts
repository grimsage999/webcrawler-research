
export interface AuthProps {
  isLoggedIn?: boolean;
  onLogin?: (userData: any) => void;
  onLogout?: () => void;
}
