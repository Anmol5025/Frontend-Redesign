import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Separator } from "./ui/separator";
import { BrainAnalyticsImage } from "./ui/dashboard-image";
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
  Bell,
  Settings,
  User,
  UserPlus,
  Lightbulb,
  Smile,
  Send,
  Plus,
  Star,
  Shield,
  Zap,
  CheckCircle,
  ArrowRight
} from "lucide-react";
import { Input } from "./ui/input";
import { toast } from "sonner";

interface User {
  name: string;
  email: string;
  role: string;
  department: string;
  joinDate: string;
  employeeId: string;
}

interface NewUserDashboardProps {
  user: User;
  onLogout: () => void;
}

export function NewUserDashboard({ user, onLogout }: NewUserDashboardProps) {
  const [activeTab, setActiveTab] = useState("welcome");
  const [chatMessage, setChatMessage] = useState("");
  const [isCompleted, setIsCompleted] = useState({
    profile: false,
    firstChat: false,
    firstAssessment: false,
    exploreFeatures: false
  });

  // Mock wellness data for new user
  const wellnessMetrics = {
    overall: 75,
    stress: 45,
    mood: 78,
    sleep: 82,
    energy: 68
  };

  // Mock onboarding steps
  const onboardingSteps = [
    {
      id: "profile",
      title: "Complete Your Profile",
      description: "Add personal information to customize your experience",
      completed: isCompleted.profile,
      action: "Setup Profile"
    },
    {
      id: "firstChat",
      title: "Meet Your AI Companion",
      description: "Have your first conversation with your personal AI friend",
      completed: isCompleted.firstChat,
      action: "Start Chat"
    },
    {
      id: "firstAssessment",
      title: "Take Wellness Assessment",
      description: "Complete your initial mental health check-in",
      completed: isCompleted.firstAssessment,
      action: "Take Assessment"
    },
    {
      id: "exploreFeatures",
      title: "Explore Platform Features",
      description: "Discover tools and resources available to you",
      completed: isCompleted.exploreFeatures,
      action: "Explore"
    }
  ];

  // Mock chat history for new user
  const [chatHistory, setChatHistory] = useState([
    {
      type: 'ai',
      message: `Welcome ${user.name}! I'm your personal AI wellness companion. I'm here to support your mental health journey with personalized guidance, emotional support, and helpful resources. How are you feeling today?`,
      timestamp: '10:30 AM'
    }
  ]);

  // Mock recommendations for new users
  const recommendations = [
    {
      type: "getting-started",
      title: "Complete Your Wellness Profile",
      description: "Help us personalize your experience",
      action: "Setup Now"
    },
    {
      type: "feature",
      title: "Try Daily Check-ins",
      description: "Track your mood and energy levels",
      action: "Start Today"
    },
    {
      type: "community",
      title: "Join Support Groups",
      description: "Connect with others on similar journeys",
      action: "Explore"
    }
  ];

  const handleStepComplete = (stepId: string) => {
    setIsCompleted(prev => ({ ...prev, [stepId]: true }));
    toast.success("Step completed! Great progress on your wellness journey.");
  };

  const handleSendMessage = () => {
    if (!chatMessage.trim()) return;
    
    const newMessage = {
      type: 'user' as const,
      message: chatMessage,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setChatHistory(prev => [...prev, newMessage]);
    setChatMessage("");
    
    // Simulate AI response for new users
    setTimeout(() => {
      const aiResponse = {
        type: 'ai' as const,
        message: "Thank you for sharing! As you're new to our platform, I'm here to help you get started. I can assist with wellness tips, emotional support, or answer questions about using our features. What would you like to explore first?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatHistory(prev => [...prev, aiResponse]);
      
      if (!isCompleted.firstChat) {
        handleStepComplete("firstChat");
      }
    }, 1000);
  };

  const completedSteps = Object.values(isCompleted).filter(Boolean).length;
  const progressPercentage = (completedSteps / onboardingSteps.length) * 100;

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(to bottom right, #fefefe, #e0f2f1)" }}>
      {/* Header */}
      <header style={{ backgroundColor: "rgba(255, 255, 255, 0.8)", backdropFilter: "blur(10px)", borderBottom: "1px solid rgba(202, 138, 4, 0.188)", boxShadow: "0 1px 2px rgba(0,0,0,0.05)", position: "sticky", top: 0, zIndex: 50 }}>
        <div style={{ maxWidth: "112rem", margin: "0 auto", padding: "0 1rem" }}>
          <div style={{ display: "flex", height: "4rem", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <div style={{ width: "2.5rem", height: "2.5rem", background: "linear-gradient(to bottom right, #ffd700, #50c878)", borderRadius: "0.5rem", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)" }}>
                <Brain style={{ height: "1.5rem", width: "1.5rem", color: "white" }} />
              </div>
              <div>
                <div style={{ fontWeight: "700", fontSize: "1.125rem" }}>Diltak AI</div>
                <div style={{ fontSize: "0.75rem", color: "#6b7280", fontFamily: "system-ui, sans-serif" }}>New User Experience</div>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontWeight: "600", fontSize: "0.875rem" }}>{user.name}</div>
                <div style={{ fontSize: "0.75rem", color: "#6b7280", fontFamily: "system-ui, sans-serif" }}>Welcome!</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <Button variant="ghost" size="sm" style={{ padding: "0.25rem" }}>
                  <Settings style={{ height: "1rem", width: "1rem" }} />
                </Button>
                <Button variant="ghost" size="sm" onClick={onLogout} style={{ padding: "0.25rem" }}>
                  <LogOut style={{ height: "1rem", width: "1rem" }} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div style={{ maxWidth: "112rem", margin: "0 auto", padding: "2rem 1rem" }}>
        <Tabs value={activeTab} onValueChange={setActiveTab} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <TabsList style={{ display: "grid", width: "100%", gridTemplateColumns: "repeat(4, 1fr)", backgroundColor: "rgba(255, 255, 255, 0.4)", borderRadius: "0.5rem", padding: "0.5rem", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", backdropFilter: "blur(10px)" }}>
            <TabsTrigger value="welcome" style={{ display: "flex", alignItems: "center", gap: "0.5rem", justifyContent: "center", fontWeight: activeTab === "welcome" ? "600" : "400" }}>
              <Star style={{ height: "1rem", width: "1rem" }} />
              <span style={{ display: "none" }}>Welcome</span>
            </TabsTrigger>
            <TabsTrigger value="wellness" style={{ display: "flex", alignItems: "center", gap: "0.5rem", justifyContent: "center", fontWeight: activeTab === "wellness" ? "600" : "400" }}>
              <Heart style={{ height: "1rem", width: "1rem" }} />
              <span style={{ display: "none" }}>Wellness</span>
            </TabsTrigger>
            <TabsTrigger value="ai-friend" style={{ display: "flex", alignItems: "center", gap: "0.5rem", justifyContent: "center", fontWeight: activeTab === "ai-friend" ? "600" : "400" }}>
              <MessageCircle style={{ height: "1rem", width: "1rem" }} />
              <span style={{ display: "none" }}>AI Friend</span>
            </TabsTrigger>
            <TabsTrigger value="community" style={{ display: "flex", alignItems: "center", gap: "0.5rem", justifyContent: "center", fontWeight: activeTab === "community" ? "600" : "400" }}>
              <Users style={{ height: "1rem", width: "1rem" }} />
              <span style={{ display: "none" }}>Community</span>
            </TabsTrigger>
          </TabsList>

          {/* Welcome Tab */}
          <TabsContent value="welcome" style={{ gap: "1.5rem", display: "flex", flexDirection: "column" }}>
            {/* Welcome Hero */}
            <div style={{ backgroundColor: "rgba(255, 255, 255, 0.4)", borderRadius: "0.5rem", padding: "2rem", textAlign: "center", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", backdropFilter: "blur(10px)", transition: "transform 0.3s ease" }}>
              <div style={{ width: "5rem", height: "5rem", background: "linear-gradient(to bottom right, #ffd700, #50c878)", borderRadius: "9999px", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1rem auto", boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)" }}>
                <UserPlus style={{ height: "2.5rem", width: "2.5rem", color: "white" }} />
              </div>
              <h1 style={{ fontSize: "1.875rem", fontWeight: "700", marginBottom: "1rem" }}>
                Welcome to Your Wellness Journey, {user.name.split(' ')[0]}!
              </h1>
              <p style={{ fontSize: "1.125rem", color: "#6b7280", fontFamily: "system-ui, sans-serif", marginBottom: "1.5rem", maxWidth: "40rem", marginLeft: "auto", marginRight: "auto" }}>
                You now have access to enterprise-grade mental health tools and AI-powered support.
                Let's get you started on your personalized wellness journey.
              </p>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem", fontSize: "0.875rem", fontWeight: "600", color: "#50c878" }}>
                <Shield style={{ height: "1rem", width: "1rem" }} />
                <span>HIPAA Compliant & Secure</span>
              </div>
            </div>

            {/* Onboarding Progress */}
            <div style={{ backgroundColor: "rgba(255, 255, 255, 0.4)", borderRadius: "0.5rem", padding: "1rem", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", backdropFilter: "blur(10px)", transition: "transform 0.3s ease" }}>
              <CardHeader style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <CardTitle style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Target style={{ height: "1.25rem", width: "1.25rem", color: "#50c878" }} />
                    <span style={{ fontWeight: "600" }}>Getting Started</span>
                  </CardTitle>
                  <CardDescription style={{ fontFamily: "system-ui, sans-serif", fontSize: "0.875rem", color: "#6b7280" }}>Complete these steps to unlock your full wellness experience</CardDescription>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "1.5rem", fontWeight: "700", color: "#50c878" }}>{completedSteps}/{onboardingSteps.length}</div>
                  <div style={{ fontSize: "0.75rem", color: "#6b7280" }}>Steps Completed</div>
                </div>
              </CardHeader>
              <CardContent style={{ gap: "1rem", display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.875rem" }}>
                  <span style={{ fontWeight: "600" }}>Progress</span>
                  <span style={{ fontWeight: "600", color: "#50c878" }}>{Math.round(progressPercentage)}%</span>
                </div>
                <Progress value={progressPercentage} style={{ height: "0.75rem" }} />

                <div style={{ display: "grid", gap: "1rem" }}>
                  {onboardingSteps.map((step, index) => (
                    <div key={step.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "1rem", border: "1px solid rgba(202, 138, 4, 0.125)", borderRadius: "0.5rem", backgroundColor: "rgba(255, 255, 255, 0.4)", backdropFilter: "blur(10px)" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                        <div style={{
                          width: "2rem",
                          height: "2rem",
                          borderRadius: "9999px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          backgroundColor: step.completed ? "#50c878" : "rgba(255, 215, 0, 0.125)",
                          color: step.completed ? "white" : "#ffd700",
                          border: step.completed ? "none" : "2px solid rgba(255, 215, 0, 0.188)"
                        }}>
                          {step.completed ? (
                            <CheckCircle style={{ height: "1rem", width: "1rem" }} />
                          ) : (
                            <span style={{ fontSize: "0.875rem", fontWeight: "700" }}>{index + 1}</span>
                          )}
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: "600", fontSize: "0.875rem" }}>{step.title}</div>
                          <p style={{ fontSize: "0.75rem", color: "#6b7280", fontFamily: "system-ui, sans-serif" }}>{step.description}</p>
                        </div>
                      </div>
                      {!step.completed && (
                        <Button size="sm" style={{ backgroundColor: "#50c878", color: "white", fontWeight: "600" }} onClick={() => handleStepComplete(step.id)}>
                          {step.action}
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </div>

            {/* Quick Access Features */}
            <div style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(auto-fit, minmax(15rem, 1fr))" }}>
              <div style={{ backgroundColor: "rgba(255, 255, 255, 0.4)", borderRadius: "0.5rem", padding: "1.5rem", textAlign: "center", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", backdropFilter: "blur(10px)", transition: "transform 0.3s ease" }}>
                <Brain style={{ height: "2.5rem", width: "2.5rem", color: "#50c878", margin: "0 auto 1rem auto" }} />
                <h3 style={{ fontWeight: "600", fontSize: "1.125rem", marginBottom: "0.5rem" }}>AI Wellness Companion</h3>
                <p style={{ fontSize: "0.875rem", color: "#6b7280", fontFamily: "system-ui, sans-serif", marginBottom: "1rem" }}>Chat with your personal AI friend for support and guidance</p>
                <Button size="sm" style={{ backgroundColor: "#50c878", color: "white", fontWeight: "600" }} onClick={() => setActiveTab("ai-friend")}>
                  Start Chatting
                </Button>
              </div>

              <div style={{ backgroundColor: "rgba(255, 255, 255, 0.4)", borderRadius: "0.5rem", padding: "1.5rem", textAlign: "center", position: "relative", overflow: "hidden", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", backdropFilter: "blur(10px)", transition: "transform 0.3s ease" }}>
                <div style={{ position: "absolute", top: "0.5rem", right: "0.5rem", width: "4rem", height: "4rem", opacity: 0.2 }}>
                  <BrainAnalyticsImage />
                </div>
                <Activity style={{ height: "2.5rem", width: "2.5rem", color: "#50c878", margin: "0 auto 1rem auto" }} />
                <h3 style={{ fontWeight: "600", fontSize: "1.125rem", marginBottom: "0.5rem" }}>AI-Powered Analytics</h3>
                <p style={{ fontSize: "0.875rem", color: "#6b7280", fontFamily: "system-ui, sans-serif", marginBottom: "1rem" }}>Advanced mental health insights with real-time AI evaluation</p>
                <Button size="sm" style={{ backgroundColor: "#50c878", color: "white", fontWeight: "600" }} onClick={() => setActiveTab("wellness")}>
                  View Analytics
                </Button>
              </div>

              <div style={{ backgroundColor: "rgba(255, 255, 255, 0.4)", borderRadius: "0.5rem", padding: "1.5rem", textAlign: "center", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", backdropFilter: "blur(10px)", transition: "transform 0.3s ease" }}>
                <Users style={{ height: "2.5rem", width: "2.5rem", color: "#50c878", margin: "0 auto 1rem auto" }} />
                <h3 style={{ fontWeight: "600", fontSize: "1.125rem", marginBottom: "0.5rem" }}>Community Support</h3>
                <p style={{ fontSize: "0.875rem", color: "#6b7280", fontFamily: "system-ui, sans-serif", marginBottom: "1rem" }}>Connect with others on similar wellness journeys</p>
                <Button size="sm" style={{ backgroundColor: "#50c878", color: "white", fontWeight: "600" }} onClick={() => setActiveTab("community")}>
                  Join Community
                </Button>
              </div>
            </div>
          </TabsContent>

          {/* Wellness Tab - Similar to Employee Dashboard */}
          <TabsContent value="wellness" style={{ gap: "1.5rem", display: "flex", flexDirection: "column" }}>
            {/* AI Analytics Showcase */}
            <div style={{ backgroundColor: "rgba(255, 255, 255, 0.4)", borderRadius: "0.5rem", padding: "2rem", textAlign: "center", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", backdropFilter: "blur(10px)", transition: "transform 0.3s ease" }}>
              <div style={{ display: "grid", gap: "2rem", gridTemplateColumns: "repeat(2, 1fr)", alignItems: "center" }}>
                <div style={{ gap: "1.5rem", display: "flex", flexDirection: "column" }}>
                  <div>
                    <h2 style={{ fontSize: "1.875rem", fontWeight: "700", marginBottom: "1rem" }}>
                      AI-Powered Mental Health Analytics
                    </h2>
                    <p style={{ fontSize: "1.125rem", color: "#6b7280", fontFamily: "system-ui, sans-serif", marginBottom: "1.5rem" }}>
                      Our advanced AI continuously analyzes your wellness patterns, providing real-time insights into anxiety, depression, stress levels, and coping mechanisms to deliver personalized mental health support.
                    </p>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1rem", textAlign: "center" }}>
                    <div style={{ padding: "1rem", backgroundColor: "rgba(255, 255, 255, 0.4)", backdropFilter: "blur(10px)", borderRadius: "0.5rem", border: "1px solid rgba(202, 138, 4, 0.125)" }}>
                      <div style={{ fontSize: "1.5rem", fontWeight: "700", color: "#50c878", marginBottom: "0.5rem" }}>24/7</div>
                      <div style={{ fontSize: "0.875rem", fontWeight: "600" }}>AI Monitoring</div>
                    </div>
                    <div style={{ padding: "1rem", backgroundColor: "rgba(255, 255, 255, 0.4)", backdropFilter: "blur(10px)", borderRadius: "0.5rem", border: "1px solid rgba(202, 138, 4, 0.125)" }}>
                      <div style={{ fontSize: "1.5rem", fontWeight: "700", color: "#50c878", marginBottom: "0.5rem" }}>99.2%</div>
                      <div style={{ fontSize: "0.875rem", fontWeight: "600" }}>Accuracy Rate</div>
                    </div>
                    <div style={{ padding: "1rem", backgroundColor: "rgba(255, 255, 255, 0.4)", backdropFilter: "blur(10px)", borderRadius: "0.5rem", border: "1px solid rgba(202, 138, 4, 0.125)" }}>
                      <div style={{ fontSize: "1.5rem", fontWeight: "700", color: "#50c878", marginBottom: "0.5rem" }}>50+</div>
                      <div style={{ fontSize: "0.875rem", fontWeight: "600" }}>Health Metrics</div>
                    </div>
                    <div style={{ padding: "1rem", backgroundColor: "rgba(255, 255, 255, 0.4)", backdropFilter: "blur(10px)", borderRadius: "0.5rem", border: "1px solid rgba(202, 138, 4, 0.125)" }}>
                      <div style={{ fontSize: "1.5rem", fontWeight: "700", color: "#50c878", marginBottom: "0.5rem" }}>Real-time</div>
                      <div style={{ fontSize: "0.875rem", fontWeight: "600" }}>Insights</div>
                    </div>
                  </div>
                </div>
                <div style={{ position: "relative" }}>
                  <BrainAnalyticsImage />
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(80, 200, 120, 0.1), transparent)", borderRadius: "1rem", pointerEvents: "none" }}></div>
                </div>
              </div>
            </div>

            {/* Wellness Overview */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <div className="glass-card luxury-hover">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="luxury-subheading text-sm">Overall Wellness</CardTitle>
                  <Brain className="h-5 w-5 text-luxury-emerald" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-luxury-emerald">{wellnessMetrics.overall}%</div>
                  <p className="text-xs text-muted-foreground">Great progress!</p>
                </CardContent>
              </div>

              <div className="glass-card luxury-hover">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="luxury-subheading text-sm">Stress Level</CardTitle>
                  <Activity className="h-5 w-5 text-orange-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-orange-600">{wellnessMetrics.stress}%</div>
                  <p className="text-xs text-muted-foreground">Within healthy range</p>
                </CardContent>
              </div>

              <div className="glass-card luxury-hover">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="luxury-subheading text-sm">Mood Rating</CardTitle>
                  <Smile className="h-5 w-5 text-green-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-600">{wellnessMetrics.mood}%</div>
                  <p className="text-xs text-muted-foreground">Positive trend</p>
                </CardContent>
              </div>

              <div className="glass-card luxury-hover">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="luxury-subheading text-sm">Sleep Quality</CardTitle>
                  <Clock className="h-5 w-5 text-blue-500" />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-blue-600">{wellnessMetrics.sleep}%</div>
                  <p className="text-xs text-muted-foreground">Excellent quality</p>
                </CardContent>
              </div>
            </div>

            {/* Recommendations */}
            <div className="glass-card luxury-hover">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Lightbulb className="h-5 w-5 text-luxury-gold" />
                  <span className="luxury-subheading">Personalized Recommendations</span>
                </CardTitle>
                <CardDescription className="modern-text">Tailored suggestions based on your wellness data</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recommendations.map((rec, index) => (
                  <div key={index} className="flex items-center justify-between p-4 border border-luxury-gold/20 rounded-lg bg-white/40 backdrop-blur-sm">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <Badge variant="secondary" className="text-xs">
                          {rec.type}
                        </Badge>
                        <span className="font-medium luxury-subheading">{rec.title}</span>
                      </div>
                      <p className="text-sm text-muted-foreground modern-text">{rec.description}</p>
                    </div>
                    <Button size="sm" className="premium-button ml-3">
                      {rec.action}
                    </Button>
                  </div>
                ))}
              </CardContent>
            </div>
          </TabsContent>

          {/* AI Friend Tab - Same as Employee Dashboard */}
          <TabsContent value="ai-friend" className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="glass-card luxury-hover">
                <CardHeader>
                  <CardTitle className="luxury-subheading">Meet Your AI Companion</CardTitle>
                  <CardDescription className="modern-text">
                    Advanced emotional support AI designed to provide guidance and wellness aid.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <img
                src="/images/robot_with_brain_hologram.png"
                alt="Robot with brain hologram"
                className="rounded-lg shadow-lg w-full"
              />
                </CardContent>
              </div>
              
              <div className="glass-card h-[600px] flex flex-col luxury-hover">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <MessageCircle className="h-5 w-5 text-luxury-emerald" />
                    <span className="luxury-subheading">AI Wellness Companion</span>
                  </CardTitle>
                  <CardDescription className="modern-text">
                    Your personal AI friend is here to provide support, guidance, and a listening ear 24/7.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  <div className="flex-1 space-y-4 overflow-y-auto mb-4 p-4 rounded-lg bg-white/20 backdrop-blur-sm">
                    {chatHistory.map((msg, index) => (
                      <div key={index} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[80%] p-4 rounded-lg ${
                          msg.type === 'user' 
                            ? 'bg-gradient-to-r from-luxury-gold to-luxury-emerald text-white shadow-lg' 
                            : 'bg-white/60 text-gray-800 border border-luxury-platinum/30 backdrop-blur-sm'
                        }`}>
                          <p className="text-sm modern-text">{msg.message}</p>
                          <p className="text-xs opacity-70 mt-2">{msg.timestamp}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex space-x-3">
                    <Input
                      placeholder="Type your message..."
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                      className="flex-1"
                    />
                    <Button onClick={handleSendMessage} className="premium-button">
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </div>
            </div>
          </TabsContent>

          {/* Community Tab */}
          <TabsContent value="community" className="space-y-6">
            <div className="glass-card luxury-hover text-center p-8">
              <Users className="h-16 w-16 text-luxury-emerald mx-auto mb-4" />
              <h2 className="text-2xl luxury-heading mb-4">Welcome to Our Wellness Community</h2>
              <p className="text-lg modern-text text-muted-foreground mb-6 max-w-2xl mx-auto">
                Connect with others on similar wellness journeys. Share experiences, get support, and grow together in a safe, moderated environment.
              </p>
              <div className="flex items-center justify-center space-x-4">
                <Button className="premium-button">
                  <Plus className="h-4 w-4 mr-2" />
                  Join Support Group
                </Button>
                <Button variant="outline">
                  Browse Communities
                </Button>
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="glass-card luxury-hover">
                <CardHeader>
                  <CardTitle className="luxury-subheading">Featured Communities</CardTitle>
                  <CardDescription className="modern-text">Popular wellness groups you can join</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 border border-luxury-gold/20 rounded-lg bg-white/40 backdrop-blur-sm">
                    <h4 className="luxury-subheading text-sm mb-2">Stress Management Circle</h4>
                    <p className="text-xs text-muted-foreground mb-2">Share tips and techniques for managing daily stress</p>
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary">247 members</Badge>
                      <Button size="sm" variant="outline">Join</Button>
                    </div>
                  </div>
                  <div className="p-4 border border-luxury-gold/20 rounded-lg bg-white/40 backdrop-blur-sm">
                    <h4 className="luxury-subheading text-sm mb-2">Mindfulness & Meditation</h4>
                    <p className="text-xs text-muted-foreground mb-2">Explore mindfulness practices together</p>
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary">182 members</Badge>
                      <Button size="sm" variant="outline">Join</Button>
                    </div>
                  </div>
                </CardContent>
              </div>

              <div className="glass-card luxury-hover">
                <CardHeader>
                  <CardTitle className="luxury-subheading">Community Guidelines</CardTitle>
                  <CardDescription className="modern-text">Creating a supportive environment for everyone</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <Shield className="h-4 w-4 text-luxury-emerald mt-1" />
                    <div>
                      <h4 className="luxury-subheading text-sm">Safe Space</h4>
                      <p className="text-xs text-muted-foreground">Respectful, judgment-free environment</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Heart className="h-4 w-4 text-luxury-emerald mt-1" />
                    <div>
                      <h4 className="luxury-subheading text-sm">Support First</h4>
                      <p className="text-xs text-muted-foreground">Encourage and uplift each other</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Zap className="h-4 w-4 text-luxury-emerald mt-1" />
                    <div>
                      <h4 className="luxury-subheading text-sm">Active Participation</h4>
                      <p className="text-xs text-muted-foreground">Share, learn, and grow together</p>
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