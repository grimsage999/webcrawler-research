
import { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { BarChart, TrendingUp, BookOpen, Clock, FileText, Award, Settings, User, Shield, Bell, History } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { Progress } from "@/components/ui/progress";

const mockUser = {
  name: "Alex Johnson",
  email: "alex.johnson@example.com",
  role: "Academic Researcher",
  joined: "June 2023",
  points: 2750,
  level: "Power Researcher",
  completedSearches: 48,
  savedSources: 124,
  projects: 5,
  recentSearches: [
    { query: "Machine learning in healthcare", date: "2 hours ago" },
    { query: "Climate change economic impacts", date: "Yesterday" },
    { query: "Quantum computing algorithms", date: "3 days ago" },
    { query: "Neural network optimization techniques", date: "1 week ago" },
  ],
  achievementBadges: [
    { name: "Research Starter", description: "Completed first 10 searches", icon: BookOpen, color: "bg-webcrawler-primary/20 text-webcrawler-primary" },
    { name: "Source Collector", description: "Saved 100+ sources", icon: FileText, color: "bg-webcrawler-secondary/20 text-webcrawler-secondary" },
    { name: "Data Explorer", description: "Used visualization tools 25+ times", icon: BarChart, color: "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400" }
  ]
};

const Profile = () => {
  const [pointsProgress, setPointsProgress] = useState(75);
  const [user, setUser] = useState(mockUser);
  const { toast } = useToast();
  
  const handleSaveProfile = () => {
    toast({
      title: "Profile Updated",
      description: "Your profile information has been saved successfully.",
    });
  };
  
  const handleSaveNotifications = () => {
    toast({
      title: "Notification Settings Updated",
      description: "Your notification preferences have been saved.",
    });
  };
  
  return (
    <Layout isLoggedIn={true}>
      <div className="container mx-auto py-8">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <div className="md:w-1/3 lg:w-1/4 space-y-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <Avatar className="h-24 w-24 mb-4 border-4 border-webcrawler-primary/20">
                    <AvatarImage src="/placeholder.svg" />
                    <AvatarFallback className="text-xl">AJ</AvatarFallback>
                  </Avatar>
                  <h2 className="text-2xl font-bold">{user.name}</h2>
                  <p className="text-gray-600 dark:text-gray-400">{user.email}</p>
                  <Badge className="mt-2 bg-webcrawler-primary">{user.role}</Badge>
                  <div className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                    Member since {user.joined}
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Research Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <Award className="h-5 w-5 mr-2 text-webcrawler-primary" />
                    <span>Research Points</span>
                  </div>
                  <span className="font-bold">{user.points}</span>
                </div>
                <Progress value={pointsProgress} className="h-2" />
                <p className="text-xs text-gray-600 dark:text-gray-400 text-center">
                  {3000 - user.points} points to next level
                </p>
                <div className="flex justify-between items-center pt-2">
                  <div className="flex items-center">
                    <Clock className="h-5 w-5 mr-2 text-webcrawler-secondary" />
                    <span>Completed Searches</span>
                  </div>
                  <span className="font-bold">{user.completedSearches}</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <FileText className="h-5 w-5 mr-2 text-amber-600 dark:text-amber-400" />
                    <span>Saved Sources</span>
                  </div>
                  <span className="font-bold">{user.savedSources}</span>
                </div>
                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <BookOpen className="h-5 w-5 mr-2 text-green-600 dark:text-green-400" />
                    <span>Research Projects</span>
                  </div>
                  <span className="font-bold">{user.projects}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="ghost" className="w-full text-webcrawler-primary">
                  <TrendingUp className="mr-2 h-4 w-4" /> View Detailed Stats
                </Button>
              </CardFooter>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Achievements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {user.achievementBadges.map((badge, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full ${badge.color} flex items-center justify-center flex-shrink-0`}>
                      <badge.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="font-medium">{badge.name}</div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">{badge.description}</div>
                    </div>
                  </div>
                ))}
              </CardContent>
              <CardFooter>
                <Button variant="ghost" className="w-full text-webcrawler-primary">
                  <Award className="mr-2 h-4 w-4" /> View All Badges
                </Button>
              </CardFooter>
            </Card>
          </div>
          
          {/* Main content */}
          <div className="md:w-2/3 lg:w-3/4">
            <Tabs defaultValue="overview">
              <TabsList className="mb-6">
                <TabsTrigger value="overview" className="flex items-center gap-2">
                  <User className="h-4 w-4" /> Overview
                </TabsTrigger>
                <TabsTrigger value="history" className="flex items-center gap-2">
                  <History className="h-4 w-4" /> Research History
                </TabsTrigger>
                <TabsTrigger value="settings" className="flex items-center gap-2">
                  <Settings className="h-4 w-4" /> Settings
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="overview" className="mt-0">
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Welcome back, {user.name}!</CardTitle>
                      <CardDescription>
                        Here's a summary of your research activities and progress.
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-webcrawler-primary/10 dark:bg-webcrawler-primary/20 rounded-lg p-4 text-center">
                          <BookOpen className="h-6 w-6 mx-auto mb-2 text-webcrawler-primary" />
                          <div className="text-2xl font-bold mb-1">{user.completedSearches}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">Completed Searches</div>
                        </div>
                        <div className="bg-webcrawler-secondary/10 dark:bg-webcrawler-secondary/20 rounded-lg p-4 text-center">
                          <FileText className="h-6 w-6 mx-auto mb-2 text-webcrawler-secondary" />
                          <div className="text-2xl font-bold mb-1">{user.savedSources}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">Saved Sources</div>
                        </div>
                        <div className="bg-amber-100 dark:bg-amber-900/20 rounded-lg p-4 text-center">
                          <Award className="h-6 w-6 mx-auto mb-2 text-amber-600 dark:text-amber-400" />
                          <div className="text-2xl font-bold mb-1">{user.points}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">Research Points</div>
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-medium mb-3">Recent Searches</h3>
                        <div className="space-y-3">
                          {user.recentSearches.map((search, index) => (
                            <div 
                              key={index} 
                              className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                            >
                              <div className="flex items-center">
                                <Search className="h-4 w-4 mr-3 text-gray-500" />
                                <span>{search.query}</span>
                              </div>
                              <span className="text-sm text-gray-500">{search.date}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex justify-between items-center mb-3">
                          <h3 className="text-lg font-medium">Level Progress</h3>
                          <Badge variant="outline">{user.level}</Badge>
                        </div>
                        <div className="space-y-2">
                          <Progress value={pointsProgress} className="h-2" />
                          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400">
                            <span>{user.points} points</span>
                            <span>{pointsProgress}% to next level</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button className="w-full bg-webcrawler-primary hover:bg-webcrawler-primary/90">
                        Continue Researching
                      </Button>
                    </CardFooter>
                  </Card>
                </div>
              </TabsContent>
              
              <TabsContent value="history" className="mt-0">
                <Card>
                  <CardHeader>
                    <CardTitle>Research History</CardTitle>
                    <CardDescription>
                      View your past research queries and sources.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Tabs defaultValue="searches">
                      <TabsList className="mb-4">
                        <TabsTrigger value="searches">Searches</TabsTrigger>
                        <TabsTrigger value="sources">Saved Sources</TabsTrigger>
                        <TabsTrigger value="projects">Projects</TabsTrigger>
                      </TabsList>
                      
                      <TabsContent value="searches" className="mt-0">
                        <div className="space-y-4">
                          {/* This would typically be a longer list with pagination */}
                          {Array.from({ length: 8 }).map((_, index) => {
                            const date = new Date();
                            date.setDate(date.getDate() - index);
                            
                            return (
                              <div 
                                key={index}
                                className="border rounded-md p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                              >
                                <div className="flex justify-between items-start">
                                  <div>
                                    <h4 className="font-medium">
                                      {user.recentSearches[index % user.recentSearches.length].query}
                                    </h4>
                                    <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                                      {index === 0 ? "Today" : 
                                       index === 1 ? "Yesterday" : 
                                       date.toLocaleDateString()}
                                    </div>
                                  </div>
                                  <Button variant="ghost" size="sm">
                                    View Results
                                  </Button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                        
                        <div className="mt-6 flex items-center justify-between">
                          <Button variant="outline" disabled>
                            Previous
                          </Button>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            Page 1 of 4
                          </div>
                          <Button variant="outline">
                            Next
                          </Button>
                        </div>
                      </TabsContent>
                      
                      <TabsContent value="sources" className="mt-0">
                        <div className="text-center py-12">
                          <FileText className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                          <h3 className="text-lg font-medium mb-2">View your sources</h3>
                          <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto mb-6">
                            Access your saved sources from the Sources page for better organization and management features.
                          </p>
                          <Button className="bg-webcrawler-primary hover:bg-webcrawler-primary/90">
                            Go to Sources
                          </Button>
                        </div>
                      </TabsContent>
                      
                      <TabsContent value="projects" className="mt-0">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {["AI Research", "Environmental Studies", "Post-Pandemic Economy", "Quantum Research", "Healthcare Equity"].map((project, index) => (
                            <Card key={index}>
                              <CardHeader className="pb-2">
                                <CardTitle className="text-base">{project}</CardTitle>
                                <CardDescription>
                                  {Math.floor(Math.random() * 10) + 5} sources • Last updated {Math.floor(Math.random() * 7) + 1} days ago
                                </CardDescription>
                              </CardHeader>
                              <CardFooter className="pt-2">
                                <Button variant="outline" size="sm" className="w-full">
                                  Open Project
                                </Button>
                              </CardFooter>
                            </Card>
                          ))}
                        </div>
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>
              </TabsContent>
              
              <TabsContent value="settings" className="mt-0">
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Profile Settings</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input id="name" value={user.name} onChange={(e) => setUser({...user, name: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" value={user.email} onChange={(e) => setUser({...user, email: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="role">Role</Label>
                        <Select defaultValue={user.role}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select your role" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Student">Student</SelectItem>
                            <SelectItem value="Academic Researcher">Academic Researcher</SelectItem>
                            <SelectItem value="Professional">Professional</SelectItem>
                            <SelectItem value="Journalist">Journalist</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button onClick={handleSaveProfile} className="ml-auto">Save Changes</Button>
                    </CardFooter>
                  </Card>
                  
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Bell className="h-5 w-5 mr-2" />
                        Notification Settings
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium">Email Notifications</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Receive research updates and weekly summaries
                          </p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium">New Source Alerts</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Get notified when new sources match your interests
                          </p>
                        </div>
                        <Switch defaultChecked />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium">Research Tips</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            Receive tips on improving your research workflow
                          </p>
                        </div>
                        <Switch />
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button onClick={handleSaveNotifications} className="ml-auto">Save Preferences</Button>
                    </CardFooter>
                  </Card>
                  
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Shield className="h-5 w-5 mr-2" />
                        Security Settings
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <Button variant="outline" className="w-full">Change Password</Button>
                      </div>
                      <div className="space-y-2">
                        <Button variant="outline" className="w-full">Two-Factor Authentication</Button>
                      </div>
                      <div className="space-y-2">
                        <Button variant="outline" className="w-full">Manage Connected Apps</Button>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-red-500">Danger Zone</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600 dark:text-gray-400 mb-4">
                        Once you delete your account, there is no going back. Please be certain.
                      </p>
                      <Button variant="destructive">Delete Account</Button>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;
