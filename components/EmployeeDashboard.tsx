import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Separator } from "./ui/separator";
import { AICompanionImage } from "./ui/dashboard-image";
import { 
  Brain, 
  Heart, 
  Activity, 
  TrendingUp, 
  MessageCircle, 
  BookOpen, 
  Calendar, 
  Target,
  Award,
  Clock,
  Users,
  LogOut,
  Settings,
  Bell,
  ChevronRight,
  Smile,
  Frown,
  Meh,
  Send,
  Lightbulb,
  Shield
} from "lucide-react";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { toast } from "sonner";

interface User {
  name: string;
  email: string;
  role: string;
  department: string;
  joinDate: string;
  employeeId: string;
}

interface EmployeeDashboardProps {
  user: User;
  onLogout: () => void;
}

export function EmployeeDashboard({ user, onLogout }: EmployeeDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [chatMessage, setChatMessage] = useState("");
  const [chatHistory, setChatHistory] = useState([
    {
      type: "ai",
      message: `Hello ${user.name.split(' ')[0]}! I'm your AI wellness companion. How are you feeling today?`,
      timestamp: "10:30 AM"
    }
  ]);

  // Button handlers
  const handleNotifications = () => {
    toast.success("Notifications panel opened. You have 3 new wellness reminders and 1 team check-in.");
  };

  const handleSettings = () => {
    toast.success("Settings panel opened. Customize your wellness preferences and privacy settings.");
  };

  const handleRecommendationAction = (action: string, type: string) => {
    const messages = {
      "Start Break": "15-minute mindful break started! Find a quiet space and focus on your breathing.",
      "Begin Exercise": "4-7-8 breathing exercise initiated. Breathe in for 4, hold for 7, exhale for 8.",
      "View Details": "Team check-in details: Your manager Sourav has scheduled a 30-minute wellness discussion for tomorrow at 2 PM."
    };
    toast.success(messages[action as keyof typeof messages] || "Action completed successfully!");
  };

  const handleResourceRead = (title: string) => {
    toast.success(`Opening "${title}" resource. This will help improve your mental wellness understanding.`);
  };

  const handleExercise = (exercise: string) => {
    const messages = {
      "5-Minute Meditation": "Starting 5-minute guided meditation. Find a comfortable position and close your eyes.",
      "Breathing Exercises": "Breathing exercise module loaded. Follow the visual cues for optimal relaxation.",
      "Progressive Relaxation": "Progressive muscle relaxation started. We'll work through each muscle group systematically."
    };
    toast.success(messages[exercise as keyof typeof messages] || "Exercise started!");
  };

  const handleSupportContact = (type: string) => {
    if (type === "EAP") {
      toast.success("Connecting to Employee Assistance Program. Confidential support available 24/7 at 1-800-SUPPORT.");
    } else {
      toast.success("Wellness Champions network opened. Connect with peer support volunteers in your area.");
    }
  };

  const handlePrivacySetting = (setting: string) => {
    const messages = {
      "Manage": "Data sharing preferences opened. You can control how your anonymized wellness data is used for research.",
      "Configure": "Notification settings opened. Customize your wellness reminders, check-in alerts, and emergency notifications.",
      "Export": "Data export initiated. Your complete wellness history will be prepared and sent to your email within 24 hours."
    };
    toast.success(messages[setting as keyof typeof messages] || "Setting updated successfully!");
  };

  const handleSendMessage = () => {
    if (!chatMessage.trim()) return;
    
    const newMessage = {
      type: "user",
      message: chatMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setChatHistory([...chatHistory, newMessage]);
    setChatMessage("");
    
    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        type: "ai",
        message: "I understand you're feeling that way. Let me suggest some breathing exercises that might help. Would you like me to guide you through a 5-minute mindfulness session?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatHistory(prev => [...prev, aiResponse]);
    }, 1000);
  };

  const wellnessMetrics = {
    overallScore: 78,
    stress: 65,
    mood: 82,
    energy: 74,
    sleep: 85,
    productivity: 76
  };

  const recentActivities = [
    { type: "meditation", title: "Completed 10-min meditation", time: "2 hours ago", points: 10 },
    { type: "assessment", title: "Daily mood check-in", time: "1 day ago", points: 5 },
    { type: "chat", title: "AI Friend conversation", time: "2 days ago", points: 8 },
    { type: "resource", title: "Read stress management guide", time: "3 days ago", points: 6 }
  ];

  const recommendations = [
    {
      type: "urgent",
      title: "Take a Break",
      description: "Your stress levels are elevated. Consider a 15-minute walk.",
      action: "Start Break"
    },
    {
      type: "suggestion",
      title: "Breathing Exercise",
      description: "Try the 4-7-8 breathing technique for better focus.",
      action: "Begin Exercise"
    },
    {
      type: "resource",
      title: "Weekly Team Check-in",
      description: "Your manager has scheduled a wellness check-in.",
      action: "View Details"
    }
  ];

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#fefefe", position: "relative" }}>
      {/* Premium floating elements */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
        <div style={{
          position: "absolute",
          top: "25%",
          left: "25%",
          width: "16rem",
          height: "16rem",
          borderRadius: "9999px",
          background: "linear-gradient(to right, rgba(255, 215, 0, 0.05), rgba(80, 200, 120, 0.05))",
          filter: "blur(48px)",
          animation: "float 6s ease-in-out infinite"
        }}></div>
        <div style={{
          position: "absolute",
          top: "75%",
          right: "25%",
          width: "12rem",
          height: "12rem",
          borderRadius: "9999px",
          background: "linear-gradient(to left, rgba(205, 127, 50, 0.08), rgba(229, 228, 226, 0.05))",
          filter: "blur(32px)",
          animationDelay: "2s",
          animation: "float 6s ease-in-out infinite"
        }}></div>
        <div style={{
          position: "absolute",
          top: "50%",
          right: "16.6667%",
          width: "8rem",
          height: "8rem",
          borderRadius: "9999px",
          background: "linear-gradient(to bottom right, rgba(80, 200, 120, 0.1), rgba(0, 123, 255, 0.05))",
          filter: "blur(24px)",
          animationDelay: "4s",
          animation: "float 6s ease-in-out infinite"
        }}></div>
      </div>
      
      {/* Header */}
      <div style={{ backdropFilter: "blur(10px)", borderBottom: "1px solid #4ade80", position: "sticky", top: 0, zIndex: 50, backgroundColor: "rgba(255,255,255,0.7)" }}>
        <div style={{ maxWidth: "112rem", margin: "0 auto", padding: "0 1rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "4rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <div style={{
                width: "2.5rem",
                height: "2.5rem",
                background: "linear-gradient(to bottom right, #f59e0b, #22c55e)",
                borderRadius: "0.5rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 10px 15px -3px rgba(34,197,94,0.5)",
                border: "2px solid #15803d"
              }}>
                <Brain className="h-6 w-6 text-white drop-shadow-md" />
              </div>
              <div>
                <div style={{ fontWeight: "700", fontSize: "1.125rem" }}>Wellness Hub</div>
                <div style={{ fontSize: "0.875rem", color: "#6b7280", fontFamily: "system-ui, sans-serif" }}>Employee Portal</div>
              </div>
            </div>
            
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <Badge variant="outline" className="hidden sm:flex border-2 border-emerald-600 text-emerald-700 bg-white font-medium">
                {user.department}
              </Badge>
              <Button variant="outline" size="sm" onClick={handleNotifications} className="bg-white border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50">
                <Bell className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={handleSettings} className="bg-white border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50">
                <Settings className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={onLogout} className="bg-white border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50 font-medium">
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: "112rem", margin: "0 auto", padding: "2rem 1rem", position: "relative", zIndex: 10 }}>
        {/* Welcome Section */}
        <div style={{ marginBottom: "2rem" }}>
          <h1 style={{ fontWeight: "700", fontSize: "3.75rem", marginBottom: "1.5rem" }}>Welcome back, {user.name.split(' ')[0]}!</h1>
          <p style={{ color: "#4b5563", fontFamily: "system-ui, sans-serif", fontSize: "1.5rem" }}>
            Here's your wellness overview for today. Let's maintain your mental health journey.
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 glass-card p-2">
            <TabsTrigger value="overview" className="modern-text data-[state=active]:luxury-subheading data-[state=active]:bg-white/60 data-[state=active]:border-luxury-gold/30">Overview</TabsTrigger>
            <TabsTrigger value="analytics" className="modern-text data-[state=active]:luxury-subheading data-[state=active]:bg-white/60 data-[state=active]:border-luxury-gold/30">Analytics</TabsTrigger>
            <TabsTrigger value="ai-friend" className="modern-text data-[state=active]:luxury-subheading data-[state=active]:bg-white/60 data-[state=active]:border-luxury-gold/30">AI Friend</TabsTrigger>
            <TabsTrigger value="resources" className="modern-text data-[state=active]:luxury-subheading data-[state=active]:bg-white/60 data-[state=active]:border-luxury-gold/30">Resources</TabsTrigger>
            <TabsTrigger value="profile" className="modern-text data-[state=active]:luxury-subheading data-[state=active]:bg-white/60 data-[state=active]:border-luxury-gold/30">Profile</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" style={{ marginBottom: "1.5rem" }}>
            <div style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(auto-fit, minmax(15rem, 1fr))" }}>
              <div style={{ backgroundColor: "rgba(255, 255, 255, 0.4)", borderRadius: "0.5rem", padding: "1rem", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", backdropFilter: "blur(10px)", transition: "transform 0.3s ease" }}>
                <CardHeader style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingBottom: "0.5rem" }}>
                  <CardTitle style={{ fontWeight: "600", fontSize: "0.875rem" }}>Wellness Score</CardTitle>
                  <Heart className="h-5 w-5 text-luxury-emerald" />
                </CardHeader>
                <CardContent>
                  <div style={{ fontSize: "1.875rem", fontWeight: "700" }}>{wellnessMetrics.overallScore}/100</div>
                </CardContent>
              </div>

              <div style={{ backgroundColor: "rgba(255, 255, 255, 0.4)", borderRadius: "0.5rem", padding: "1rem", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", backdropFilter: "blur(10px)", transition: "transform 0.3s ease" }}>
                <CardHeader style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingBottom: "0.5rem" }}>
                  <CardTitle style={{ fontWeight: "600", fontSize: "0.875rem" }}>Stress Level</CardTitle>
                  <Activity className="h-5 w-5 text-orange-500" />
                </CardHeader>
                <CardContent>
                  <div style={{ fontSize: "1.875rem", fontWeight: "700", color: "#ea580c" }}>{wellnessMetrics.stress}%</div>
                </CardContent>
              </div>

              <div style={{ backgroundColor: "rgba(255, 255, 255, 0.4)", borderRadius: "0.5rem", padding: "1rem", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", backdropFilter: "blur(10px)", transition: "transform 0.3s ease" }}>
                <CardHeader style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingBottom: "0.5rem" }}>
                  <CardTitle style={{ fontWeight: "600", fontSize: "0.875rem" }}>Mood Rating</CardTitle>
                  <Smile className="h-5 w-5 text-green-500" />
                </CardHeader>
                <CardContent>
                  <div style={{ fontSize: "1.875rem", fontWeight: "700", color: "#16a34a" }}>{wellnessMetrics.mood}%</div>
                </CardContent>
              </div>

              <div style={{ backgroundColor: "rgba(255, 255, 255, 0.4)", borderRadius: "0.5rem", padding: "1rem", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", backdropFilter: "blur(10px)", transition: "transform 0.3s ease" }}>
                <CardHeader style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingBottom: "0.5rem" }}>
                  <CardTitle style={{ fontWeight: "600", fontSize: "0.875rem" }}>Sleep Quality</CardTitle>
                  <Clock className="h-5 w-5 text-blue-500" />
                </CardHeader>
                <CardContent>
                  <div style={{ fontSize: "1.875rem", fontWeight: "700", color: "#2563eb" }}>{wellnessMetrics.sleep}%</div>
                </CardContent>
              </div>
            </div>

            {/* Quick Actions & Recommendations */}
            <div style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div style={{ backgroundColor: "rgba(255, 255, 255, 0.4)", borderRadius: "0.5rem", padding: "1rem", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", backdropFilter: "blur(10px)", transition: "transform 0.3s ease" }}>
                <CardHeader>
                  <CardTitle style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Lightbulb className="h-5 w-5 text-luxury-gold" />
                    <span style={{ fontWeight: "600" }}>Today's Recommendations</span>
                  </CardTitle>
                  <CardDescription style={{ fontFamily: "system-ui, sans-serif", fontSize: "0.875rem", color: "#6b7280" }}>Personalized wellness suggestions based on your current state</CardDescription>
                </CardHeader>
                <CardContent style={{ gap: "1rem", display: "flex", flexDirection: "column" }}>
                  {recommendations.map((rec, index) => (
                    <div key={index} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "1rem", border: "1px solid rgba(202, 138, 4, 0.125)", borderRadius: "0.5rem", backgroundColor: "rgba(255, 255, 255, 0.4)", backdropFilter: "blur(10px)" }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.25rem" }}>
                          <Badge variant={rec.type === "urgent" ? "destructive" : "secondary"} className="text-xs">
                            {rec.type}
                          </Badge>
                          <span style={{ fontWeight: "500" }}>{rec.title}</span>
                        </div>
                        <p style={{ fontSize: "0.875rem", color: "#6b7280", fontFamily: "system-ui, sans-serif" }}>{rec.description}</p>
                      </div>
                      <Button size="sm" className="premium-button ml-3" onClick={() => handleRecommendationAction(rec.action, rec.type)}>
                        {rec.action}
                      </Button>
                    </div>
                  ))}
                </CardContent>
              </div>

              <div style={{ backgroundColor: "rgba(255, 255, 255, 0.4)", borderRadius: "0.5rem", padding: "1rem", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", backdropFilter: "blur(10px)", transition: "transform 0.3s ease" }}>
                <CardHeader>
                  <CardTitle style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Activity className="h-5 w-5 text-luxury-emerald" />
                    <span style={{ fontWeight: "600" }}>Recent Activities</span>
                  </CardTitle>
                  <CardDescription style={{ fontFamily: "system-ui, sans-serif", fontSize: "0.875rem", color: "#6b7280" }}>Your wellness engagement over the past few days</CardDescription>
                </CardHeader>
                <CardContent style={{ gap: "1rem", display: "flex", flexDirection: "column" }}>
                  {recentActivities.map((activity, index) => (
                    <div key={index} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.75rem", borderRadius: "0.5rem", backgroundColor: "rgba(255, 255, 255, 0.2)", backdropFilter: "blur(10px)" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                        <div style={{ width: "2.5rem", height: "2.5rem", background: "linear-gradient(to bottom right, rgba(255, 215, 0, 0.125), rgba(80, 200, 120, 0.125))", borderRadius: "9999px", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid rgba(202, 138, 4, 0.188)" }}>
                          <Award className="h-5 w-5 text-luxury-emerald-dark" />
                        </div>
                      </div>
                      <Badge variant="secondary" className="bg-luxury-gold/20 text-luxury-emerald-dark border-luxury-gold/30">+{activity.points} pts</Badge>
                    </div>
                  ))}
                </CardContent>
              </div>
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" style={{ marginBottom: "1.5rem" }}>
            <div style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div style={{ backgroundColor: "rgba(255, 255, 255, 0.4)", borderRadius: "0.5rem", padding: "1rem", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", backdropFilter: "blur(10px)", transition: "transform 0.3s ease" }}>
                <CardHeader>
                  <CardTitle style={{ fontWeight: "600" }}>Wellness Trends</CardTitle>
                  <CardDescription style={{ fontFamily: "system-ui, sans-serif", fontSize: "0.875rem", color: "#6b7280" }}>Your mental health metrics over the past 30 days</CardDescription>
                </CardHeader>
                <CardContent style={{ gap: "1rem", display: "flex", flexDirection: "column" }}>
                  <div style={{ gap: "0.5rem", display: "flex", flexDirection: "column" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.875rem" }}>
                      <span style={{ fontFamily: "system-ui, sans-serif" }}>Overall Wellness</span>
                      <span style={{ fontWeight: "600" }}>{wellnessMetrics.overallScore}%</span>
                    </div>
                    <Progress value={wellnessMetrics.overallScore} className="h-3" />
                  </div>
                  <div style={{ gap: "0.5rem", display: "flex", flexDirection: "column" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.875rem" }}>
                      <span style={{ fontFamily: "system-ui, sans-serif" }}>Stress Management</span>
                      <span style={{ fontWeight: "600" }}>{100 - wellnessMetrics.stress}%</span>
                    </div>
                    <Progress value={100 - wellnessMetrics.stress} className="h-3" />
                  </div>
                  <div style={{ gap: "0.5rem", display: "flex", flexDirection: "column" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.875rem" }}>
                      <span style={{ fontFamily: "system-ui, sans-serif" }}>Mood Stability</span>
                      <span style={{ fontWeight: "600" }}>{wellnessMetrics.mood}%</span>
                    </div>
                    <Progress value={wellnessMetrics.mood} className="h-3" />
                  </div>
                  <div style={{ gap: "0.5rem", display: "flex", flexDirection: "column" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.875rem" }}>
                      <span style={{ fontFamily: "system-ui, sans-serif" }}>Energy Levels</span>
                      <span style={{ fontWeight: "600" }}>{wellnessMetrics.energy}%</span>
                    </div>
                    <Progress value={wellnessMetrics.energy} className="h-3" />
                  </div>
                </CardContent>
              </div>

              <div style={{ backgroundColor: "rgba(255, 255, 255, 0.4)", borderRadius: "0.5rem", padding: "1rem", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", backdropFilter: "blur(10px)", transition: "transform 0.3s ease" }}>
                <CardHeader>
                  <CardTitle style={{ fontWeight: "600" }}>Wellness Insights</CardTitle>
                  <CardDescription style={{ fontFamily: "system-ui, sans-serif", fontSize: "0.875rem", color: "#6b7280" }}>AI-powered analysis of your mental health patterns</CardDescription>
                </CardHeader>
                <CardContent style={{ gap: "1rem", display: "flex", flexDirection: "column" }}>
                  <div style={{ padding: "1rem", border: "1px solid rgba(34, 197, 94, 0.125)", borderRadius: "0.5rem", backgroundColor: "rgba(255, 255, 255, 0.4)", backdropFilter: "blur(10px)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                      <TrendingUp className="h-5 w-5 text-green-600" />
                      <span style={{ fontWeight: "500" }}>Positive Trend</span>
                    </div>
                    <p style={{ fontSize: "0.875rem", color: "#6b7280", fontFamily: "system-ui, sans-serif" }}>
                      Your mood ratings have improved 15% over the past week. Keep up the great work!
                    </p>
                  </div>
                  <div style={{ padding: "1rem", border: "1px solid rgba(249, 115, 22, 0.125)", borderRadius: "0.5rem", backgroundColor: "rgba(255, 255, 255, 0.4)", backdropFilter: "blur(10px)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                      <Target className="h-5 w-5 text-orange-600" />
                      <span style={{ fontWeight: "500" }}>Area for Focus</span>
                    </div>
                    <p style={{ fontSize: "0.875rem", color: "#6b7280", fontFamily: "system-ui, sans-serif" }}>
                      Stress levels peak around 2-4 PM. Consider scheduling breaks during this time.
                    </p>
                  </div>
                  <div style={{ padding: "1rem", border: "1px solid rgba(37, 99, 235, 0.125)", borderRadius: "0.5rem", backgroundColor: "rgba(255, 255, 255, 0.4)", backdropFilter: "blur(10px)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                      <Calendar className="h-5 w-5 text-blue-600" />
                      <span style={{ fontWeight: "500" }}>Weekly Goal</span>
                    </div>
                    <p style={{ fontSize: "0.875rem", color: "#6b7280", fontFamily: "system-ui, sans-serif" }}>
                      Complete 5 mindfulness sessions this week. You're currently at 2/5.
                    </p>
                  </div>
                </CardContent>
              </div>
            </div>
          </TabsContent>

          {/* AI Friend Tab */}
          <TabsContent value="ai-friend" style={{ marginBottom: "1.5rem" }}>
            <div style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div style={{ backgroundColor: "rgba(255, 255, 255, 0.4)", borderRadius: "0.5rem", padding: "1rem", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", backdropFilter: "blur(10px)", transition: "transform 0.3s ease" }}>
                <CardHeader>
                  <CardTitle style={{ fontWeight: "600" }}>Meet Your AI Companion</CardTitle>
                  <CardDescription style={{ fontFamily: "system-ui, sans-serif", fontSize: "0.875rem", color: "#6b7280" }}>
                    Advanced emotional support AI designed to provide guidance and wellness aid.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <AICompanionImage
                    alt="AI Wellness Companion - Your personal AI friend for mental health support"
                    className="rounded-lg shadow-lg w-full"
                  />
                </CardContent>
              </div>

              <div style={{ backgroundColor: "rgba(255, 255, 255, 0.4)", borderRadius: "0.5rem", padding: "1rem", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", backdropFilter: "blur(10px)", transition: "transform 0.3s ease", height: "600px", display: "flex", flexDirection: "column" }}>
                <CardHeader>
                  <CardTitle style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <MessageCircle className="h-5 w-5 text-luxury-emerald" />
                    <span style={{ fontWeight: "600" }}>AI Wellness Companion</span>
                  </CardTitle>
                  <CardDescription style={{ fontFamily: "system-ui, sans-serif", fontSize: "0.875rem", color: "#6b7280" }}>
                    Your personal AI friend is here to provide support, guidance, and a listening ear 24/7.
                  </CardDescription>
                </CardHeader>
              <CardContent style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                <div style={{ flex: 1, gap: "1rem", display: "flex", flexDirection: "column", overflowY: "auto", marginBottom: "1rem", padding: "1rem", borderRadius: "0.5rem", backgroundColor: "rgba(255, 255, 255, 0.2)", backdropFilter: "blur(10px)" }}>
                  {chatHistory.map((msg, index) => (
                    <div key={index} style={{ display: "flex", justifyContent: msg.type === 'user' ? 'flex-end' : 'flex-start' }}>
                      <div style={{
                        maxWidth: "80%",
                        padding: "1rem",
                        borderRadius: "0.5rem",
                        backgroundColor: msg.type === 'user'
                          ? "linear-gradient(to right, #ffd700, #50c878)"
                          : "rgba(255, 255, 255, 0.6)",
                        color: msg.type === 'user' ? "#ffffff" : "#1f2937",
                        border: msg.type === 'user' ? "none" : "1px solid rgba(229, 228, 226, 0.188)",
                        backdropFilter: msg.type === 'user' ? "none" : "blur(10px)",
                        boxShadow: msg.type === 'user' ? "0 10px 15px -3px rgba(0,0,0,0.1)" : "none"
                      }}>
                        <p style={{ fontSize: "0.875rem", fontFamily: "system-ui, sans-serif" }}>{msg.message}</p>
                        <p style={{ fontSize: "0.75rem", opacity: 0.7, marginTop: "0.5rem" }}>{msg.timestamp}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", gap: "0.75rem" }}>
                  <Input
                    placeholder="Type your message..."
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="flex-1 bg-white/60 backdrop-blur-sm border-luxury-gold/30"
                  />
                  <Button onClick={handleSendMessage} className="premium-button">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </div>
            </div>
          </TabsContent>

          {/* Resources Tab */}
          <TabsContent value="resources" style={{ marginBottom: "1.5rem" }}>
            <div style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(auto-fit, minmax(20rem, 1fr))" }}>
              <div style={{ backgroundColor: "rgba(255, 255, 255, 0.4)", borderRadius: "0.5rem", padding: "1rem", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", backdropFilter: "blur(10px)", transition: "transform 0.3s ease" }}>
                <CardHeader>
                  <CardTitle style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <BookOpen className="h-5 w-5 text-luxury-bronze" />
                    <span style={{ fontWeight: "600" }}>Guides & Articles</span>
                  </CardTitle>
                </CardHeader>
                <CardContent style={{ gap: "0.75rem", display: "flex", flexDirection: "column" }}>
                  <div style={{ padding: "1rem", border: "1px solid rgba(202, 138, 4, 0.188)", borderRadius: "0.5rem", cursor: "pointer", backgroundColor: "rgba(255, 255, 255, 0.5)", backdropFilter: "blur(10px)", transition: "background-color 0.3s ease" }} onClick={() => handleResourceRead("Managing Work Stress")}>
                    <h4 style={{ fontWeight: "500" }}>Managing Work Stress</h4>
                    <p style={{ fontSize: "0.75rem", color: "#6b7280", fontFamily: "system-ui, sans-serif" }}>5 min read</p>
                  </div>
                  <div style={{ padding: "1rem", border: "1px solid rgba(202, 138, 4, 0.188)", borderRadius: "0.5rem", cursor: "pointer", backgroundColor: "rgba(255, 255, 255, 0.5)", backdropFilter: "blur(10px)", transition: "background-color 0.3s ease" }} onClick={() => handleResourceRead("Mindfulness at Work")}>
                    <h4 style={{ fontWeight: "500" }}>Mindfulness at Work</h4>
                    <p style={{ fontSize: "0.75rem", color: "#6b7280", fontFamily: "system-ui, sans-serif" }}>3 min read</p>
                  </div>
                  <div style={{ padding: "1rem", border: "1px solid rgba(202, 138, 4, 0.188)", borderRadius: "0.5rem", cursor: "pointer", backgroundColor: "rgba(255, 255, 255, 0.5)", backdropFilter: "blur(10px)", transition: "background-color 0.3s ease" }} onClick={() => handleResourceRead("Building Resilience")}>
                    <h4 style={{ fontWeight: "500" }}>Building Resilience</h4>
                    <p style={{ fontSize: "0.75rem", color: "#6b7280", fontFamily: "system-ui, sans-serif" }}>7 min read</p>
                  </div>
                </CardContent>
              </div>

              <div style={{ backgroundColor: "rgba(255, 255, 255, 0.4)", borderRadius: "0.5rem", padding: "1rem", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", backdropFilter: "blur(10px)", transition: "transform 0.3s ease" }}>
                <CardHeader>
                  <CardTitle style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Activity className="h-5 w-5 text-luxury-emerald" />
                    <span style={{ fontWeight: "600" }}>Wellness Exercises</span>
                  </CardTitle>
                </CardHeader>
                <CardContent style={{ gap: "0.75rem", display: "flex", flexDirection: "column" }}>
                  <Button variant="outline" className="w-full justify-start luxury-hover bg-white/40 border-luxury-gold/30" onClick={() => handleExercise("5-Minute Meditation")}>
                    <span className="modern-text">5-Minute Meditation</span>
                    <ChevronRight className="h-4 w-4 ml-auto" />
                  </Button>
                  <Button variant="outline" className="w-full justify-start luxury-hover bg-white/40 border-luxury-gold/30" onClick={() => handleExercise("Breathing Exercises")}>
                    <span className="modern-text">Breathing Exercises</span>
                    <ChevronRight className="h-4 w-4 ml-auto" />
                  </Button>
                  <Button variant="outline" className="w-full justify-start luxury-hover bg-white/40 border-luxury-gold/30" onClick={() => handleExercise("Progressive Relaxation")}>
                    <span className="modern-text">Progressive Relaxation</span>
                    <ChevronRight className="h-4 w-4 ml-auto" />
                  </Button>
                </CardContent>
              </div>

              <div style={{ backgroundColor: "rgba(255, 255, 255, 0.4)", borderRadius: "0.5rem", padding: "1rem", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", backdropFilter: "blur(10px)", transition: "transform 0.3s ease" }}>
                <CardHeader>
                  <CardTitle style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Users className="h-5 w-5 text-luxury-emerald" />
                    <span style={{ fontWeight: "600" }}>Support Network</span>
                  </CardTitle>
                </CardHeader>
                <CardContent style={{ gap: "0.75rem", display: "flex", flexDirection: "column" }}>
                  <div style={{ padding: "1rem", border: "1px solid rgba(202, 138, 4, 0.188)", borderRadius: "0.5rem", backgroundColor: "rgba(255, 255, 255, 0.4)", backdropFilter: "blur(10px)" }}>
                    <h4 style={{ fontWeight: "500" }}>Employee Assistance Program</h4>
                    <p style={{ fontSize: "0.75rem", color: "#6b7280", fontFamily: "system-ui, sans-serif" }}>24/7 Confidential Support</p>
                    <Button size="sm" className="mt-3 w-full bg-emerald-600 text-white hover:bg-emerald-700 font-medium" onClick={() => handleSupportContact("EAP")}>Contact EAP</Button>
                  </div>
                  <div style={{ padding: "1rem", border: "1px solid rgba(202, 138, 4, 0.188)", borderRadius: "0.5rem", backgroundColor: "rgba(255, 255, 255, 0.4)", backdropFilter: "blur(10px)" }}>
                    <h4 style={{ fontWeight: "500" }}>Wellness Champions</h4>
                    <p style={{ fontSize: "0.75rem", color: "#6b7280", fontFamily: "system-ui, sans-serif" }}>Peer support network</p>
                    <Button size="sm" variant="outline" className="mt-3 w-full bg-white border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-50 font-medium" onClick={() => handleSupportContact("Champions")}>Find Champions</Button>
                  </div>
                </CardContent>
              </div>
            </div>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" style={{ marginBottom: "1.5rem" }}>
            <div style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(2, 1fr)" }}>
              <div style={{ backgroundColor: "rgba(255, 255, 255, 0.4)", borderRadius: "0.5rem", padding: "1rem", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", backdropFilter: "blur(10px)", transition: "transform 0.3s ease" }}>
                <CardHeader>
                  <CardTitle style={{ fontWeight: "600" }}>Profile Information</CardTitle>
                  <CardDescription style={{ fontFamily: "system-ui, sans-serif", fontSize: "0.875rem", color: "#6b7280" }}>Your employee details and preferences</CardDescription>
                </CardHeader>
                <CardContent style={{ gap: "1rem", display: "flex", flexDirection: "column" }}>
                  <div style={{ gap: "0.5rem", display: "flex", flexDirection: "column" }}>
                    <label style={{ fontWeight: "600", fontSize: "0.875rem" }}>Full Name</label>
                    <Input value={user.name} readOnly className="bg-white/60 border-luxury-gold/30" />
                  </div>
                  <div style={{ gap: "0.5rem", display: "flex", flexDirection: "column" }}>
                    <label style={{ fontWeight: "600", fontSize: "0.875rem" }}>Email</label>
                    <Input value={user.email} readOnly className="bg-white/60 border-luxury-gold/30" />
                  </div>
                  <div style={{ gap: "0.5rem", display: "flex", flexDirection: "column" }}>
                    <label style={{ fontWeight: "600", fontSize: "0.875rem" }}>Employee ID</label>
                    <Input value={user.employeeId} readOnly className="bg-white/60 border-luxury-gold/30" />
                  </div>
                  <div style={{ gap: "0.5rem", display: "flex", flexDirection: "column" }}>
                    <label style={{ fontWeight: "600", fontSize: "0.875rem" }}>Department</label>
                    <Input value={user.department} readOnly className="bg-white/60 border-luxury-gold/30" />
                  </div>
                  <div style={{ gap: "0.5rem", display: "flex", flexDirection: "column" }}>
                    <label style={{ fontWeight: "600", fontSize: "0.875rem" }}>Join Date</label>
                    <Input value={new Date(user.joinDate).toLocaleDateString()} readOnly className="bg-white/60 border-luxury-gold/30" />
                  </div>
                </CardContent>
              </div>

              <div style={{ backgroundColor: "rgba(255, 255, 255, 0.4)", borderRadius: "0.5rem", padding: "1rem", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", backdropFilter: "blur(10px)", transition: "transform 0.3s ease" }}>
                <CardHeader>
                  <CardTitle style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Shield className="h-5 w-5 text-luxury-emerald" />
                    <span style={{ fontWeight: "600" }}>Privacy & Security</span>
                  </CardTitle>
                  <CardDescription style={{ fontFamily: "system-ui, sans-serif", fontSize: "0.875rem", color: "#6b7280" }}>Your data privacy and security settings</CardDescription>
                </CardHeader>
                <CardContent style={{ gap: "1rem", display: "flex", flexDirection: "column" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.75rem", borderRadius: "0.5rem", backgroundColor: "rgba(255, 255, 255, 0.4)", backdropFilter: "blur(10px)" }}>
                    <div>
                      <h4 style={{ fontWeight: "500", fontSize: "0.875rem" }}>Data Sharing</h4>
                      <p style={{ fontSize: "0.75rem", color: "#6b7280", fontFamily: "system-ui, sans-serif" }}>Share anonymized data for research</p>
                    </div>
                    <Button size="sm" variant="outline" className="luxury-hover bg-white/60 border-luxury-gold/40" onClick={() => handlePrivacySetting("Manage")}>Manage</Button>
                  </div>
                  <Separator className="bg-luxury-gold/30" />
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.75rem", borderRadius: "0.5rem", backgroundColor: "rgba(255, 255, 255, 0.4)", backdropFilter: "blur(10px)" }}>
                    <div>
                      <h4 style={{ fontWeight: "500", fontSize: "0.875rem" }}>Notifications</h4>
                      <p style={{ fontSize: "0.75rem", color: "#6b7280", fontFamily: "system-ui, sans-serif" }}>Wellness reminders and alerts</p>
                    </div>
                    <Button size="sm" variant="outline" className="luxury-hover bg-white/60 border-luxury-gold/40" onClick={() => handlePrivacySetting("Configure")}>Configure</Button>
                  </div>
                  <Separator className="bg-luxury-gold/30" />
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.75rem", borderRadius: "0.5rem", backgroundColor: "rgba(255, 255, 255, 0.4)", backdropFilter: "blur(10px)" }}>
                    <div>
                      <h4 style={{ fontWeight: "500", fontSize: "0.875rem" }}>Data Export</h4>
                      <p style={{ fontSize: "0.75rem", color: "#6b7280", fontFamily: "system-ui, sans-serif" }}>Download your wellness data</p>
                    </div>
                    <Button size="sm" variant="outline" className="luxury-hover bg-white/60 border-luxury-gold/40" onClick={() => handlePrivacySetting("Export")}>Export</Button>
                  </div>

                  <div style={{ paddingTop: "1rem", borderTop: "1px solid rgba(202, 138, 4, 0.188)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.875rem", color: "#6b7280" }}>
                      <Shield className="h-4 w-4 text-luxury-emerald" />
                      <span style={{ fontFamily: "system-ui, sans-serif" }}>HIPAA Compliant - Your data is secure and private</span>
                    </div>
                  </div>
                </CardContent>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}