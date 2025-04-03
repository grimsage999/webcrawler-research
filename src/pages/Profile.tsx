
import { useState, useEffect } from "react";
import Layout from "@/components/layout/Layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useToast } from "@/hooks/use-toast";
import { 
  Bell, 
  User, 
  Lock, 
  Moon, 
  Mail, 
  Settings, 
  LogOut, 
  Shield, 
  Clock, 
  Edit,
  BookOpen,
  Search as SearchIcon,
  Save
} from "lucide-react";
import { AuthProps } from "@/types/common";

// Default profile data
const defaultUserProfile = {
  name: "John Doe",
  email: "user@example.com",
  joinDate: "April 1, 2025",
  interests: ["Research", "AI", "Data Science", "Web Crawling"],
  bio: "Passionate about leveraging AI for research and discovery.",
  stats: {
    papersSaved: 0,
    searchesThisMonth: 0,
    points: 0,
  },
  settings: {
    notifications: true,
    darkMode: false,
    privacy: "public",
  },
};

const Profile = ({ isLoggedIn = false, onLogout }: AuthProps) => {
  const [user, setUser] = useState(defaultUserProfile);
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    bio: "",
  });
  const [activeTab, setActiveTab] = useState("profile");
  const { toast } = useToast();

  // Load user profile from localStorage on component mount
  useEffect(() => {
    const savedUser = localStorage.getItem("webcrawler-user-profile");
    
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        setUser(userData);
      } catch (e) {
        console.error("Failed to parse saved user profile:", e);
      }
    } else {
      // Initialize with mock data
      const savedSources = localStorage.getItem("webcrawler-saved-sources");
      const messages = localStorage.getItem("webcrawler-messages");
      
      // Update stats based on actual usage
      const updatedStats = {
        papersSaved: savedSources ? JSON.parse(savedSources).length : 0,
        searchesThisMonth: messages ? JSON.parse(messages).filter(m => m.role === 'user').length : 0,
        points: Math.floor(Math.random() * 1000) + 100, // Random points for demo
      };
      
      const initialUser = {
        ...defaultUserProfile,
        stats: updatedStats
      };
      
      setUser(initialUser);
      localStorage.setItem("webcrawler-user-profile", JSON.stringify(initialUser));
    }
  }, []);

  // Update form data when user changes
  useEffect(() => {
    setFormData({
      name: user.name,
      email: user.email,
      bio: user.bio
    });
  }, [user]);

  const handleSettingsChange = (setting, value) => {
    const updatedUser = {
      ...user,
      settings: {
        ...user.settings,
        [setting]: value,
      },
    };
    
    setUser(updatedUser);
    localStorage.setItem("webcrawler-user-profile", JSON.stringify(updatedUser));
    
    if (setting === 'darkMode') {
      // Apply dark mode change
      document.documentElement.classList.toggle('dark', value);
      toast({
        description: value ? "Dark mode enabled" : "Light mode enabled",
      });
    } else {
      toast({
        description: `Setting updated: ${setting}`,
      });
    }
  };

  const handleLogout = () => {
    if (onLogout) {
      toast({
        description: "Logged out successfully",
      });
      onLogout();
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleEditProfile = () => {
    setEditing(true);
  };

  const handleSaveProfile = () => {
    const updatedUser = {
      ...user,
      name: formData.name,
      email: formData.email,
      bio: formData.bio,
    };
    
    setUser(updatedUser);
    setEditing(false);
    localStorage.setItem("webcrawler-user-profile", JSON.stringify(updatedUser));
    
    toast({
      title: "Profile updated",
      description: "Your profile has been updated successfully",
    });
  };

  const handleAddInterest = (interest) => {
    if (!interest.trim()) return;
    
    // Don't add duplicates
    if (user.interests.includes(interest)) {
      toast({
        description: "Interest already added",
        variant: "destructive",
      });
      return;
    }
    
    const updatedUser = {
      ...user,
      interests: [...user.interests, interest],
    };
    
    setUser(updatedUser);
    localStorage.setItem("webcrawler-user-profile", JSON.stringify(updatedUser));
  };

  const handleRemoveInterest = (interest) => {
    const updatedUser = {
      ...user,
      interests: user.interests.filter(i => i !== interest),
    };
    
    setUser(updatedUser);
    localStorage.setItem("webcrawler-user-profile", JSON.stringify(updatedUser));
  };

  return (
    <Layout isLoggedIn={isLoggedIn}>
      <div className="container mx-auto py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-1/4">
            <Card>
              <CardContent className="p-6">
                <div className="flex flex-col items-center mb-6">
                  <Avatar className="h-20 w-20 mb-4">
                    <AvatarImage src="https://github.com/shadcn.png" alt="User profile" />
                    <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <h2 className="text-xl font-bold">{user.name}</h2>
                  <p className="text-gray-500">{user.email}</p>
                  <div className="mt-3 flex items-center gap-1">
                    <span className="text-sm bg-webcrawler-primary/10 text-webcrawler-primary py-1 px-2 rounded-full">
                      Pro User
                    </span>
                    <span className="text-sm bg-amber-100 text-amber-700 py-1 px-2 rounded-full">
                      Level {Math.floor(user.stats.points / 300) + 1}
                    </span>
                  </div>
                </div>
                
                <Tabs defaultValue="profile" className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="profile">Profile</TabsTrigger>
                    <TabsTrigger value="activity">Activity</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="profile" className="space-y-4 pt-4">
                    <div className="space-y-1">
                      <p className="text-sm font-medium">Member since</p>
                      <p className="text-sm text-gray-500">{user.joinDate}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium">Research interests</p>
                      <div className="flex flex-wrap gap-1">
                        {user.interests.map((interest, index) => (
                          <span 
                            key={index} 
                            className="text-xs bg-gray-100 dark:bg-gray-800 py-1 px-2 rounded-full flex items-center gap-1 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                            onClick={() => handleRemoveInterest(interest)}
                          >
                            {interest}
                            <span className="text-gray-500 hover:text-red-500 cursor-pointer">×</span>
                          </span>
                        ))}
                      </div>
                      <div className="mt-2 flex gap-2">
                        <Input 
                          id="new-interest" 
                          placeholder="Add interest..." 
                          className="text-xs h-7"
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              handleAddInterest(e.currentTarget.value);
                              e.currentTarget.value = '';
                            }
                          }}
                        />
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="h-7"
                          onClick={() => {
                            const input = document.getElementById('new-interest') as HTMLInputElement;
                            handleAddInterest(input.value);
                            input.value = '';
                          }}
                        >
                          Add
                        </Button>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium">Bio</p>
                      <p className="text-sm text-gray-500">{user.bio}</p>
                    </div>
                    <Button variant="outline" size="sm" className="w-full" onClick={handleEditProfile}>
                      <Edit className="h-4 w-4 mr-2" /> Edit Profile
                    </Button>
                  </TabsContent>
                  
                  <TabsContent value="activity" className="pt-4">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium">Research papers saved</p>
                          <p className="text-2xl font-bold">{user.stats.papersSaved}</p>
                        </div>
                        <BookOpen className="h-8 w-8 text-webcrawler-primary opacity-80" />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium">Searches this month</p>
                          <p className="text-2xl font-bold">{user.stats.searchesThisMonth}</p>
                        </div>
                        <SearchIcon className="h-8 w-8 text-webcrawler-secondary opacity-80" />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium">Research points</p>
                          <p className="text-2xl font-bold">{user.stats.points}</p>
                        </div>
                        <div className="h-8 w-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 font-bold">
                          P
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            <Card className="mt-4">
              <CardHeader>
                <CardTitle>Settings</CardTitle>
                <CardDescription>Manage your account settings and preferences.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="notifications">Notifications</Label>
                  <Switch 
                    id="notifications" 
                    checked={user.settings.notifications}
                    onCheckedChange={(checked) => handleSettingsChange("notifications", checked)}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="dark-mode">Dark Mode</Label>
                  <Switch 
                    id="dark-mode" 
                    checked={user.settings.darkMode}
                    onCheckedChange={(checked) => handleSettingsChange("darkMode", checked)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="privacy">Privacy</Label>
                  <select 
                    id="privacy" 
                    className="w-full rounded-md border border-input bg-background px-3 h-10"
                    value={user.settings.privacy}
                    onChange={(e) => handleSettingsChange("privacy", e.target.value)}
                  >
                    <option value="public">Public</option>
                    <option value="private">Private</option>
                    <option value="friends">Friends Only</option>
                  </select>
                </div>
                <Button variant="outline" className="w-full justify-start" onClick={handleLogout}>
                  <LogOut className="h-4 w-4 mr-2" /> Logout
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="lg:w-3/4">
            {editing ? (
              <Card>
                <CardHeader>
                  <CardTitle>Edit Profile</CardTitle>
                  <CardDescription>Update your personal information</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Name</Label>
                      <Input 
                        id="name" 
                        name="name"
                        placeholder="Your name" 
                        value={formData.name} 
                        onChange={handleInputChange}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input 
                        id="email" 
                        name="email"
                        placeholder="Your email" 
                        value={formData.email} 
                        type="email" 
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Input 
                      id="bio" 
                      name="bio"
                      placeholder="Your bio" 
                      value={formData.bio} 
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={handleSaveProfile}>
                      <Save className="h-4 w-4 mr-2" /> Save Changes
                    </Button>
                    <Button variant="outline" onClick={() => setEditing(false)}>
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardHeader>
                  <CardTitle>Account Information</CardTitle>
                  <CardDescription>Your personal information and account details.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm text-gray-500">Name</Label>
                      <p className="font-medium">{user.name}</p>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm text-gray-500">Email</Label>
                      <p className="font-medium">{user.email}</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm text-gray-500">Bio</Label>
                    <p>{user.bio}</p>
                  </div>
                  <Button onClick={handleEditProfile}>Edit Profile</Button>
                </CardContent>
              </Card>
            )}

            <Card className="mt-8">
              <CardHeader>
                <CardTitle>Security</CardTitle>
                <CardDescription>Manage your password and security settings.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="current-password">Current Password</Label>
                  <Input id="current-password" type="password" placeholder="Current Password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="new-password">New Password</Label>
                  <Input id="new-password" type="password" placeholder="New Password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirm-password">Confirm New Password</Label>
                  <Input id="confirm-password" type="password" placeholder="Confirm New Password" />
                </div>
                <Button 
                  variant="outline"
                  onClick={() => toast({
                    title: "Password Change",
                    description: "Password updated successfully",
                  })}
                >
                  Change Password
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;
