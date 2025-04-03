import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
  Search as SearchIcon
} from "lucide-react";
import { AuthProps } from "@/types/common";

const Profile = ({ isLoggedIn = false, onLogout }: AuthProps) => {
  const [user, setUser] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    joinDate: "January 1, 2023",
    interests: ["AI", "Machine Learning", "Data Science"],
    bio: "Passionate about leveraging AI for research and discovery.",
    stats: {
      papersSaved: 42,
      searchesThisMonth: 125,
      points: 1250,
    },
    settings: {
      notifications: true,
      darkMode: false,
      privacy: "public",
    },
  });

  const [activeTab, setActiveTab] = useState("profile");

  const handleSettingsChange = (setting, value) => {
    setUser((prevUser) => ({
      ...prevUser,
      settings: {
        ...prevUser.settings,
        [setting]: value,
      },
    }));
  };

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    }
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
                    <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
                  <h2 className="text-xl font-bold">{user.name}</h2>
                  <p className="text-gray-500">{user.email}</p>
                  <div className="mt-3 flex items-center gap-1">
                    <span className="text-sm bg-webcrawler-primary/10 text-webcrawler-primary py-1 px-2 rounded-full">
                      Pro User
                    </span>
                    <span className="text-sm bg-amber-100 text-amber-700 py-1 px-2 rounded-full">
                      Level 4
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
                          <span key={index} className="text-xs bg-gray-100 dark:bg-gray-800 py-1 px-2 rounded-full">
                            {interest}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium">Bio</p>
                      <p className="text-sm text-gray-500">{user.bio}</p>
                    </div>
                    <Button variant="outline" size="sm" className="w-full">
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
                  <Input id="privacy" value={user.settings.privacy} disabled />
                </div>
                <Button variant="outline" className="w-full justify-start" onClick={handleLogout}>
                  <LogOut className="h-4 w-4 mr-2" /> Logout
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="lg:w-3/4">
            <Card>
              <CardHeader>
                <CardTitle>Account Information</CardTitle>
                <CardDescription>Manage your personal information and account details.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="Your name" defaultValue={user.name} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" placeholder="Your email" defaultValue={user.email} type="email" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Input id="bio" placeholder="Your bio" defaultValue={user.bio} />
                </div>
                <Button>Update Profile</Button>
              </CardContent>
            </Card>

            <Card className="mt-8">
              <CardHeader>
                <CardTitle>Security</CardTitle>
                <CardDescription>Manage your password and security settings.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input id="password" type="password" placeholder="Password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="new-password">New Password</Label>
                  <Input id="new-password" type="password" placeholder="New Password" />
                </div>
                <Button variant="outline">Change Password</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;
