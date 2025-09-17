import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Separator } from "./ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { toast } from "sonner";
import { MedicalRobotImage } from "./ui/dashboard-image";
import { 
  Brain, 
  Users, 
  TrendingUp, 
  AlertTriangle, 
  Shield, 
  Calendar,
  Target,
  Activity,
  Heart,
  Clock,
  MessageCircle,
  BookOpen,
  Settings,
  Bell,
  LogOut,
  ChevronDown,
  ChevronRight,
  User,
  AlertCircle,
  CheckCircle,
  XCircle,
  Eye,
  Send,
  Filter,
  Download,
  BarChart3,
  PieChart,
  TrendingDown,
  X,
  Search,
  FileText,
  UserPlus,
  Mail
} from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

interface User {
  name: string;
  email: string;
  role: string;
  department: string;
  joinDate: string;
  employeeId: string;
}

interface ManagerDashboardProps {
  user: User;
  onLogout: () => void;
}

export function ManagerDashboard({ user, onLogout }: ManagerDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedTimeframe, setSelectedTimeframe] = useState("week");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [alertsRead, setAlertsRead] = useState<string[]>([]);
  const [selectedMember, setSelectedMember] = useState<any>(null);
  const [showMemberDetails, setShowMemberDetails] = useState(false);
  const [showMessageDialog, setShowMessageDialog] = useState(false);
  const [messageContent, setMessageContent] = useState("");
  const [messageSubject, setMessageSubject] = useState("");
  const [showCheckInDialog, setShowCheckInDialog] = useState(false);
  const [checkInMessage, setCheckInMessage] = useState("");
  const [showScheduleDialog, setShowScheduleDialog] = useState(false);
  const [meetingDate, setMeetingDate] = useState("");
  const [meetingTime, setMeetingTime] = useState("");
  const [showResourceDialog, setShowResourceDialog] = useState(false);
  const [selectedResources, setSelectedResources] = useState<string[]>([]);

  // Mock team data
  const teamMembers = [
    {
      id: "emp-001",
      name: "Krishna Patel",
      email: "krishna@gmail.com",
      wellnessScore: 78,
      stressLevel: 65,
      lastActivity: "2 hours ago",
      status: "active",
      alerts: 1,
      department: "Engineering"
    },
    {
      id: "emp-002",
      name: "Priya Sharma",
      email: "priya@gmail.com",
      wellnessScore: 85,
      stressLevel: 45,
      lastActivity: "1 hour ago",
      status: "active",
      alerts: 0,
      department: "Engineering"
    },
    {
      id: "emp-003",
      name: "Arjun Singh",
      email: "arjun@gmail.com",
      wellnessScore: 62,
      stressLevel: 78,
      lastActivity: "1 day ago",
      status: "concern",
      alerts: 3,
      department: "Engineering"
    },
    {
      id: "emp-004",
      name: "Maya Chen",
      email: "maya@gmail.com",
      wellnessScore: 91,
      stressLevel: 35,
      lastActivity: "30 min ago",
      status: "excellent",
      alerts: 0,
      department: "Engineering"
    },
    {
      id: "emp-005",
      name: "Rahul Gupta",
      email: "rahul@gmail.com",
      wellnessScore: 71,
      stressLevel: 58,
      lastActivity: "4 hours ago",
      status: "active",
      alerts: 0,
      department: "Engineering"
    }
  ];

  const teamStats = {
    totalEmployees: teamMembers.length,
    averageWellness: Math.round(teamMembers.reduce((sum, member) => sum + member.wellnessScore, 0) / teamMembers.length),
    activeAlerts: teamMembers.reduce((sum, member) => sum + member.alerts, 0),
    concernMembers: teamMembers.filter(member => member.status === "concern").length,
    excellentMembers: teamMembers.filter(member => member.status === "excellent").length
  };

  const [alerts, setAlerts] = useState([
    {
      id: "alert-001",
      employee: "Arjun Singh",
      type: "stress",
      severity: "high",
      message: "Elevated stress levels for 3 consecutive days",
      timestamp: "2 hours ago",
      status: "pending"
    },
    {
      id: "alert-002",
      employee: "Krishna Patel",
      type: "engagement",
      severity: "medium",
      message: "Decreased wellness platform engagement",
      timestamp: "1 day ago",
      status: "pending"
    },
    {
      id: "alert-003",
      employee: "Priya Sharma",
      type: "positive",
      severity: "low",
      message: "Consistent improvement in wellness metrics",
      timestamp: "2 days ago",
      status: "acknowledged"
    }
  ]);

  // Filtered data
  const filteredTeamMembers = teamMembers.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "all" || member.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const pendingAlerts = alerts.filter(alert => alert.status === "pending");

  // Handler functions
  const handleMarkAllRead = () => {
    setAlerts(alerts.map(alert => ({ ...alert, status: "acknowledged" })));
    toast.success("All alerts marked as read");
  };

  const handleMarkAlertRead = (alertId: string) => {
    setAlerts(alerts.map(alert => 
      alert.id === alertId ? { ...alert, status: "acknowledged" } : alert
    ));
    toast.success("Alert marked as addressed");
  };

  const handleExportReport = () => {
    // Simulate export functionality
    const reportData = {
      generatedAt: new Date().toISOString(),
      timeframe: selectedTimeframe,
      teamStats,
      teamMembers: filteredTeamMembers,
      alerts: alerts.filter(alert => alert.status === "pending")
    };
    
    const dataStr = JSON.stringify(reportData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `team-wellness-report-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    toast.success("Report exported successfully");
  };

  const handleViewMemberDetails = (member: any) => {
    setSelectedMember(member);
    setShowMemberDetails(true);
  };

  const handleMessageMember = (member: any) => {
    setSelectedMember(member);
    setMessageSubject(`Wellness Check-in - ${member.name}`);
    setShowMessageDialog(true);
  };

  const handleSendMessage = () => {
    if (!messageContent.trim()) {
      toast.error("Please enter a message");
      return;
    }
    
    // Simulate sending message
    toast.success(`Message sent to ${selectedMember?.name}`);
    setShowMessageDialog(false);
    setMessageContent("");
    setMessageSubject("");
    setSelectedMember(null);
  };

  const handleSendTeamCheckIn = () => {
    if (!checkInMessage.trim()) {
      toast.error("Please enter a check-in message");
      return;
    }
    
    // Simulate sending team check-in
    toast.success("Team check-in sent to all members");
    setShowCheckInDialog(false);
    setCheckInMessage("");
  };

  const handleScheduleMeetings = () => {
    if (!meetingDate || !meetingTime) {
      toast.error("Please select date and time");
      return;
    }
    
    // Simulate scheduling meetings
    toast.success("1:1 meetings scheduled for all team members");
    setShowScheduleDialog(false);
    setMeetingDate("");
    setMeetingTime("");
  };

  const handleShareResources = () => {
    if (selectedResources.length === 0) {
      toast.error("Please select at least one resource");
      return;
    }
    
    // Simulate sharing resources
    toast.success(`${selectedResources.length} resources shared with team`);
    setShowResourceDialog(false);
    setSelectedResources([]);
  };

  const availableResources = [
    "Managing Work Stress - Comprehensive Guide",
    "Mindfulness at Work - Quick Techniques",
    "Building Resilience - Team Edition", 
    "Difficult Conversations - Mental Health",
    "Early Warning Signs - Burnout Prevention",
    "Team Wellness Best Practices"
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "excellent":
        return <Badge className="bg-green-100 text-green-800 border-green-300">Excellent</Badge>;
      case "concern":
        return <Badge className="bg-red-100 text-red-800 border-red-300">Needs Attention</Badge>;
      default:
        return <Badge className="bg-blue-100 text-blue-800 border-blue-300">Active</Badge>;
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "high":
        return <AlertTriangle className="h-4 w-4 text-red-600" />;
      case "medium":
        return <AlertCircle className="h-4 w-4 text-orange-600" />;
      default:
        return <CheckCircle className="h-4 w-4 text-green-600" />;
    }
  };

  return (
    <div className="min-h-screen premium-bg">
      {/* Premium floating elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-luxury-gold/5 to-luxury-emerald/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-3/4 right-1/4 w-48 h-48 bg-gradient-to-l from-luxury-bronze/8 to-luxury-platinum/5 rounded-full blur-2xl" style={{ animationDelay: "2s" }}></div>
        <div className="absolute top-1/2 right-1/6 w-32 h-32 bg-gradient-to-br from-luxury-emerald/10 to-primary/5 rounded-full blur-xl" style={{ animationDelay: "4s" }}></div>
      </div>
      {/* Header */}
      <div className="glass-nav border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-emerald-600 rounded-lg flex items-center justify-center shadow-lg border-2 border-emerald-700">
                <Brain className="h-6 w-6 text-white drop-shadow-md" />
              </div>
              <div>
                <div className="font-semibold text-lg">Wellness Hub</div>
                <div className="text-sm text-muted-foreground">Manager Portal</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="border-2 border-emerald-600 text-emerald-700 bg-white font-medium">
                {user.department} Manager
              </Badge>
              <div className="flex items-center gap-1">
                <Bell className="w-4 h-4" />
                <span className="bg-red-600 text-white text-xs rounded-full px-1.5 py-0.5">{pendingAlerts.length}</span>
              </div>
              <Button variant="outline" size="sm" onClick={() => toast.success("Settings panel opened. Configure team notifications, reporting preferences, and alert thresholds.")} className="bg-white border-2 border-emerald-600 text-emerald-700">
                <Settings className="w-4 h-4" />
                <span className="ml-2">Settings</span>
              </Button>
              <Button variant="outline" size="sm" onClick={onLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: "80rem", marginLeft: "auto", marginRight: "auto", paddingLeft: "1rem", paddingRight: "1rem", paddingTop: "2rem", paddingBottom: "2rem" }}>
        {/* Welcome Section */}
        <div style={{ marginBottom: "2rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <h1 style={{ fontSize: "2.5rem", fontWeight: "700", marginBottom: "1rem" }}>Welcome, {user.name.split(' ')[0]}!</h1>
              <p style={{ fontSize: "1.25rem", color: "hsl(156, 7%, 65%)" }}>
                Manage your team's wellness and provide support where needed.
              </p>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
                <SelectTrigger style={{ width: "8rem" }}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="week">This Week</SelectItem>
                  <SelectItem value="month">This Month</SelectItem>
                  <SelectItem value="quarter">This Quarter</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm" onClick={handleExportReport}>
                <Download style={{ width: "1rem", height: "1rem", marginRight: "0.5rem" }} />
                Export Report
              </Button>
            </div>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <TabsList style={{ display: "grid", width: "100%", gridTemplateColumns: "repeat(5, minmax(0, 1fr))" }}>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="team">Team Details</TabsTrigger>
            <TabsTrigger value="alerts">Alerts</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {/* Key Metrics */}
            <div style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(4, minmax(0, 1fr))" }}>
              <Card>
                <CardHeader style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingBottom: "0.5rem" }}>
                  <CardTitle style={{ fontSize: "0.875rem", fontWeight: "500" }}>Team Size</CardTitle>
                  <Users style={{ width: "1rem", height: "1rem", color: "hsl(156, 7%, 65%)" }} />
                </CardHeader>
                <CardContent>
                  <div style={{ fontSize: "1.5rem", fontWeight: "700", color: "hsl(142.1, 76.2%, 36.3%)" }}>{teamStats.totalEmployees}</div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingBottom: "0.5rem" }}>
                  <CardTitle style={{ fontSize: "0.875rem", fontWeight: "500" }}>Avg Wellness</CardTitle>
                  <Heart style={{ width: "1rem", height: "1rem", color: "hsl(156, 7%, 65%)" }} />
                </CardHeader>
                <CardContent>
                  <div style={{ fontSize: "1.5rem", fontWeight: "700", color: "hsl(142, 100%, 34%)" }}>{teamStats.averageWellness}/100</div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingBottom: "0.5rem" }}>
                  <CardTitle style={{ fontSize: "0.875rem", fontWeight: "500" }}>Active Alerts</CardTitle>
                  <AlertTriangle style={{ width: "1rem", height: "1rem", color: "hsl(156, 7%, 65%)" }} />
                </CardHeader>
                <CardContent>
                  <div style={{ fontSize: "1.5rem", fontWeight: "700", color: "hsl(25, 95%, 53%)" }}>{teamStats.activeAlerts}</div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingBottom: "0.5rem" }}>
                  <CardTitle style={{ fontSize: "0.875rem", fontWeight: "500" }}>Top Performers</CardTitle>
                  <TrendingUp style={{ width: "1rem", height: "1rem", color: "hsl(156, 7%, 65%)" }} />
                </CardHeader>
                <CardContent>
                  <div style={{ fontSize: "1.5rem", fontWeight: "700", color: "hsl(217, 91%, 60%)" }}>{teamStats.excellentMembers}</div>
                </CardContent>
              </Card>
            </div>

            {/* Team Overview & Recent Alerts */}
            <div style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
              <Card>
                <CardHeader>
                  <CardTitle style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Users style={{ width: "1.25rem", height: "1.25rem", color: "hsl(142.1, 76.2%, 36.3%)" }} />
                    <span>Team Wellness Overview</span>
                  </CardTitle>
                  <CardDescription>Quick snapshot of your team's current wellness status</CardDescription>
                </CardHeader>
                <CardContent>
                  <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    {teamMembers.slice(0, 4).map((member) => (
                      <div key={member.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.75rem", border: "1px solid hsl(215.4, 16.3%, 46.9%)", borderRadius: "0.5rem" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                          <div style={{ width: "2rem", height: "2rem", backgroundColor: "rgba(142, 197, 144, 0.1)", borderRadius: "9999px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <User style={{ width: "1rem", height: "1rem", color: "hsl(142.1, 76.2%, 36.3%)" }} />
                          </div>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                          {member.alerts > 0 && (
                            <Badge variant="destructive" style={{ fontSize: "0.75rem" }}>{member.alerts}</Badge>
                          )}
                          {getStatusBadge(member.status)}
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" style={{ width: "100%", marginTop: "1rem" }} onClick={() => setActiveTab("team")}>
                    View All Team Members
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <AlertTriangle style={{ width: "1.25rem", height: "1.25rem", color: "hsl(142.1, 76.2%, 36.3%)" }} />
                    <span>Recent Alerts</span>
                  </CardTitle>
                  <CardDescription>Latest wellness alerts requiring your attention</CardDescription>
                </CardHeader>
                <CardContent>
                  <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    {alerts.slice(0, 3).map((alert) => (
                      <div key={alert.id} style={{ padding: "0.75rem", border: "1px solid hsl(215.4, 16.3%, 46.9%)", borderRadius: "0.5rem" }}>
                        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                            {getSeverityIcon(alert.severity)}
                            <span style={{ fontWeight: "500", fontSize: "0.875rem" }}>{alert.employee}</span>
                          </div>
                          <span style={{ fontSize: "0.75rem", color: "hsl(156, 7%, 65%)" }}>{alert.timestamp}</span>
                        </div>
                        <p style={{ fontSize: "0.875rem", color: "hsl(156, 7%, 65%)", marginBottom: "0.5rem" }}>{alert.message}</p>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                          <Badge variant={alert.status === "pending" ? "destructive" : "secondary"} style={{ fontSize: "0.75rem" }}>
                            {alert.status}
                          </Badge>
                          <Button size="sm" variant="outline" onClick={() => handleMarkAlertRead(alert.id)}>
                            {alert.status === "pending" ? "Address" : "Review"}
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" style={{ width: "100%", marginTop: "1rem" }} onClick={() => setActiveTab("alerts")}>
                    View All Alerts
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
                <CardDescription>Common management tasks and interventions</CardDescription>
              </CardHeader>
              <CardContent>
                <div style={{ display: "grid", gap: "1rem", gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}>
                  <Button style={{ height: "5rem", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "0.5rem" }} onClick={() => setShowCheckInDialog(true)}>
                    <MessageCircle style={{ width: "1.25rem", height: "1.25rem" }} />
                    <span>Send Team Check-in</span>
                  </Button>
                  <Button variant="outline" style={{ height: "5rem", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "0.5rem" }} onClick={() => setShowScheduleDialog(true)}>
                    <Calendar style={{ width: "1.25rem", height: "1.25rem" }} />
                    <span>Schedule 1:1 Meetings</span>
                  </Button>
                  <Button variant="outline" style={{ height: "5rem", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "0.5rem" }} onClick={() => setShowResourceDialog(true)}>
                    <BookOpen style={{ width: "1.25rem", height: "1.25rem" }} />
                    <span>Share Wellness Resources</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Team Details Tab */}
          <TabsContent value="team" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <Card>
              <CardHeader>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div>
                    <CardTitle>Team Member Details</CardTitle>
                    <CardDescription>Detailed wellness information for all team members</CardDescription>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                      <Search style={{ width: "1rem", height: "1rem", color: "hsl(156, 7%, 65%)" }} />
                      <Input
                        placeholder="Search members..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        style={{ width: "12rem" }}
                      />
                    </div>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                      <SelectTrigger style={{ width: "8rem" }}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Status</SelectItem>
                        <SelectItem value="excellent">Excellent</SelectItem>
                        <SelectItem value="active">Active</SelectItem>
                        <SelectItem value="concern">Needs Attention</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button variant="outline" size="sm" onClick={handleExportReport}>
                      <Download style={{ width: "1rem", height: "1rem", marginRight: "0.5rem" }} />
                      Export
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Employee</TableHead>
                      <TableHead>Wellness Score</TableHead>
                      <TableHead>Stress Level</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Alerts</TableHead>
                      <TableHead>Last Activity</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredTeamMembers.map((member) => (
                      <TableRow key={member.id}>
                        <TableCell>
                          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                            <div style={{ width: "2rem", height: "2rem", backgroundColor: "rgba(142, 197, 144, 0.1)", borderRadius: "9999px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                              <User style={{ width: "1rem", height: "1rem", color: "hsl(142.1, 76.2%, 36.3%)" }} />
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                            <Progress value={member.wellnessScore} style={{ width: "4rem", height: "0.5rem" }} />
                            <span style={{ fontSize: "0.875rem", fontWeight: "500" }}>{member.wellnessScore}/100</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                            <Progress value={member.stressLevel} style={{ width: "4rem", height: "0.5rem" }} />
                            <span style={{ fontSize: "0.875rem", fontWeight: "500", color: member.stressLevel > 70 ? "hsl(0, 84%, 60%)" : member.stressLevel > 50 ? "hsl(25, 95%, 53%)" : "hsl(142, 100%, 34%)" }}>
                              {member.stressLevel}%
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>{getStatusBadge(member.status)}</TableCell>
                        <TableCell>
                          {member.alerts > 0 ? (
                            <Badge variant="destructive">{member.alerts}</Badge>
                          ) : (
                            <Badge variant="secondary">0</Badge>
                          )}
                        </TableCell>
                        <TableCell style={{ fontSize: "0.875rem", color: "hsl(156, 7%, 65%)" }}>{member.lastActivity}</TableCell>
                        <TableCell>
                          <div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
                            <Button size="sm" variant="ghost" onClick={() => handleViewMemberDetails(member)}>
                              <Eye style={{ width: "1rem", height: "1rem" }} />
                            </Button>
                            <Button size="sm" variant="ghost" onClick={() => handleMessageMember(member)}>
                              <MessageCircle style={{ width: "1rem", height: "1rem" }} />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                {filteredTeamMembers.length === 0 && (
                  <div style={{ textAlign: "center", paddingTop: "2rem", paddingBottom: "2rem", color: "hsl(156, 7%, 65%)" }}>
                    No team members found matching your search criteria.
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Alerts Tab */}
          <TabsContent value="alerts" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <Card>
              <CardHeader>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div>
                    <CardTitle>Wellness Alerts</CardTitle>
                    <CardDescription>Monitor and respond to team wellness alerts</CardDescription>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Badge variant="destructive">{pendingAlerts.length} Pending</Badge>
                    <Button size="sm" onClick={handleMarkAllRead} disabled={pendingAlerts.length === 0}>
                      Mark All Read
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  {alerts.map((alert) => (
                    <div key={alert.id} style={{ padding: "1rem", border: "1px solid hsl(215.4, 16.3%, 46.9%)", borderRadius: "0.5rem", backgroundColor: alert.status === "pending" ? "rgba(251, 146, 60, 0.05)" : "transparent" }}>
                      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "0.75rem" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                          {getSeverityIcon(alert.severity)}
                          <div>
                            <h4 style={{ fontWeight: "500" }}>{alert.employee}</h4>
                            <p style={{ fontSize: "0.875rem", color: "hsl(156, 7%, 65%)", textTransform: "capitalize" }}>{alert.type} Alert</p>
                          </div>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <div style={{ fontSize: "0.875rem", color: "hsl(156, 7%, 65%)" }}>{alert.timestamp}</div>
                          <Badge variant={alert.status === "pending" ? "destructive" : "secondary"} style={{ fontSize: "0.75rem", marginTop: "0.25rem" }}>
                            {alert.status}
                          </Badge>
                        </div>
                      </div>

                      <p style={{ fontSize: "0.875rem", marginBottom: "1rem", color: "hsl(222.2, 84%, 4.9%)" }}>{alert.message}</p>

                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        <Button size="sm" onClick={() => {
                          const member = teamMembers.find(m => m.name === alert.employee);
                          if (member) handleMessageMember(member);
                        }}>
                          <MessageCircle style={{ width: "1rem", height: "1rem", marginRight: "0.5rem" }} />
                          Reach Out
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => {
                          const member = teamMembers.find(m => m.name === alert.employee);
                          if (member) handleViewMemberDetails(member);
                        }}>
                          <Eye style={{ width: "1rem", height: "1rem", marginRight: "0.5rem" }} />
                          View Details
                        </Button>
                        {alert.status === "pending" && (
                          <Button size="sm" variant="outline" onClick={() => handleMarkAlertRead(alert.id)}>
                            <CheckCircle style={{ width: "1rem", height: "1rem", marginRight: "0.5rem" }} />
                            Mark Addressed
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <Card style={{ marginBottom: "1.5rem" }}>
              <CardHeader>
                <CardTitle style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <Brain style={{ width: "1.25rem", height: "1.25rem", color: "hsl(142.1, 76.2%, 36.3%)" }} />
                  <span>AI-Powered Mental Health Analytics</span>
                </CardTitle>
                <CardDescription>Advanced medical-grade AI providing real-time wellness insights</CardDescription>
              </CardHeader>
              <CardContent>
                <MedicalRobotImage
                  alt="AI Medical Health Analytics Dashboard"
                  className="rounded-lg shadow-lg w-full"
                />
              </CardContent>
            </Card>

            <div style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
              <Card>
                <CardHeader>
                  <CardTitle style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <BarChart3 style={{ width: "1.25rem", height: "1.25rem", color: "hsl(142.1, 76.2%, 36.3%)" }} />
                    <span>Team Wellness Trends</span>
                  </CardTitle>
                  <CardDescription>Weekly wellness score progression</CardDescription>
                </CardHeader>
                <CardContent>
                  <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    <div style={{ textAlign: "center", padding: "2rem", border: "2px dashed hsl(215.4, 16.3%, 46.9%)", borderRadius: "0.5rem" }}>
                      <BarChart3 style={{ width: "3rem", height: "3rem", color: "hsl(156, 7%, 65%)", marginLeft: "auto", marginRight: "auto", marginBottom: "1rem" }} />
                      <p style={{ fontSize: "0.875rem", color: "hsl(156, 7%, 65%)" }}>
                        Wellness trend chart would be displayed here with real data visualization
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <PieChart style={{ width: "1.25rem", height: "1.25rem", color: "hsl(142.1, 76.2%, 36.3%)" }} />
                    <span>Stress Distribution</span>
                  </CardTitle>
                  <CardDescription>Team stress level breakdown</CardDescription>
                </CardHeader>
                <CardContent>
                  <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.875rem" }}>
                        <span>Low Stress (0-40%)</span>
                        <span>2 members</span>
                      </div>
                      <Progress value={40} style={{ height: "0.5rem" }} />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.875rem" }}>
                        <span>Moderate Stress (41-70%)</span>
                        <span>2 members</span>
                      </div>
                      <Progress value={40} style={{ height: "0.5rem" }} />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.875rem" }}>
                        <span>High Stress (71-100%)</span>
                        <span>1 member</span>
                      </div>
                      <Progress value={20} style={{ height: "0.5rem" }} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Performance Insights</CardTitle>
                <CardDescription>AI-powered analysis of your team's wellness patterns</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <TrendingUp className="h-4 w-4 text-green-600" />
                      <span className="font-medium text-sm">Positive Trend</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Overall team wellness has improved 12% this month with consistent engagement.
                    </p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <AlertTriangle className="h-4 w-4 text-orange-600" />
                      <span className="font-medium text-sm">Attention Required</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      1 team member showing elevated stress levels - consider intervention.
                    </p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <Target className="h-4 w-4 text-blue-600" />
                      <span className="font-medium text-sm">Team Goal</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      80% of team actively using wellness resources - exceeding target by 15%.
                    </p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <Clock className="h-4 w-4 text-purple-600" />
                      <span className="font-medium text-sm">Peak Stress Times</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Team stress peaks Tuesday-Thursday 2-4 PM. Consider wellness breaks.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Resources Tab */}
          <TabsContent value="resources" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
              <Card>
                <CardHeader>
                  <CardTitle style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <BookOpen style={{ width: "1.25rem", height: "1.25rem", color: "hsl(142.1, 76.2%, 36.3%)" }} />
                    <span>Manager Resources</span>
                  </CardTitle>
                </CardHeader>
                <CardContent style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  <div style={{ padding: "0.75rem", border: "1px solid hsl(215.4, 16.3%, 46.9%)", borderRadius: "0.5rem", cursor: "pointer" }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "rgba(142, 197, 144, 0.1)"} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}>
                    <h4 style={{ fontWeight: "500", fontSize: "0.875rem" }}>Managing Team Wellness</h4>
                    <p style={{ fontSize: "0.75rem", color: "hsl(156, 7%, 65%)" }}>Comprehensive guide • 8 min read</p>
                  </div>
                  <div style={{ padding: "0.75rem", border: "1px solid hsl(215.4, 16.3%, 46.9%)", borderRadius: "0.5rem", cursor: "pointer" }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "rgba(142, 197, 144, 0.1)"} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}>
                    <h4 style={{ fontWeight: "500", fontSize: "0.875rem" }}>Difficult Conversations</h4>
                    <p style={{ fontSize: "0.75rem", color: "hsl(156, 7%, 65%)" }}>Mental health discussions • 5 min read</p>
                  </div>
                  <div style={{ padding: "0.75rem", border: "1px solid hsl(215.4, 16.3%, 46.9%)", borderRadius: "0.5rem", cursor: "pointer" }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "rgba(142, 197, 144, 0.1)"} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}>
                    <h4 style={{ fontWeight: "500", fontSize: "0.875rem" }}>Early Warning Signs</h4>
                    <p style={{ fontSize: "0.75rem", color: "hsl(156, 7%, 65%)" }}>Identifying burnout • 4 min read</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <MessageCircle style={{ width: "1.25rem", height: "1.25rem", color: "hsl(142.1, 76.2%, 36.3%)" }} />
                    <span>Communication Tools</span>
                  </CardTitle>
                </CardHeader>
                <CardContent style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  <Button variant="outline" style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "flex-start" }}>
                    <span>Wellness Check-in Templates</span>
                    <ChevronRight style={{ width: "1rem", height: "1rem", marginLeft: "auto" }} />
                  </Button>
                  <Button variant="outline" style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "flex-start" }}>
                    <span>Team Meeting Agendas</span>
                    <ChevronRight style={{ width: "1rem", height: "1rem", marginLeft: "auto" }} />
                  </Button>
                  <Button variant="outline" style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "flex-start" }}>
                    <span>Support Conversation Scripts</span>
                    <ChevronRight style={{ width: "1rem", height: "1rem", marginLeft: "auto" }} />
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Shield style={{ width: "1.25rem", height: "1.25rem", color: "hsl(142.1, 76.2%, 36.3%)" }} />
                    <span>Support Network</span>
                  </CardTitle>
                </CardHeader>
                <CardContent style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                  <div style={{ padding: "0.75rem", border: "1px solid hsl(215.4, 16.3%, 46.9%)", borderRadius: "0.5rem" }}>
                    <h4 style={{ fontWeight: "500", fontSize: "0.875rem" }}>HR Partnership</h4>
                    <p style={{ fontSize: "0.75rem", color: "hsl(156, 7%, 65%)" }}>Escalation and policy guidance</p>
                    <Button size="sm" style={{ width: "100%", marginTop: "0.5rem" }}>Contact HR</Button>
                  </div>
                  <div style={{ padding: "0.75rem", border: "1px solid hsl(215.4, 16.3%, 46.9%)", borderRadius: "0.5rem" }}>
                    <h4 style={{ fontWeight: "500", fontSize: "0.875rem" }}>Manager Peer Network</h4>
                    <p style={{ fontSize: "0.75rem", color: "hsl(156, 7%, 65%)" }}>Connect with other managers</p>
                    <Button size="sm" variant="outline" style={{ width: "100%", marginTop: "0.5rem" }}>Join Network</Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Member Details Dialog */}
      <Dialog open={showMemberDetails} onOpenChange={setShowMemberDetails}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Team Member Details</DialogTitle>
            <DialogDescription>
              Detailed wellness information for {selectedMember?.name}
            </DialogDescription>
          </DialogHeader>
          {selectedMember && (
            <div className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Name</label>
                  <div className="p-2 bg-secondary rounded">{selectedMember.name}</div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email</label>
                  <div className="p-2 bg-secondary rounded">{selectedMember.email}</div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Department</label>
                  <div className="p-2 bg-secondary rounded">{selectedMember.department}</div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Status</label>
                  <div className="p-2 bg-secondary rounded">{getStatusBadge(selectedMember.status)}</div>
                </div>
              </div>
              
              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Wellness Metrics</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Overall Wellness</span>
                        <span>{selectedMember.wellnessScore}/100</span>
                      </div>
                      <Progress value={selectedMember.wellnessScore} className="h-2" />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Stress Level</span>
                        <span>{selectedMember.stressLevel}%</span>
                      </div>
                      <Progress value={selectedMember.stressLevel} className="h-2" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Recent Activity</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        <span className="text-sm">Completed daily check-in</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MessageCircle className="h-4 w-4 text-blue-600" />
                        <span className="text-sm">Used AI wellness companion</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <BookOpen className="h-4 w-4 text-purple-600" />
                        <span className="text-sm">Accessed wellness resources</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setShowMemberDetails(false)}>
                  Close
                </Button>
                <Button onClick={() => {
                  setShowMemberDetails(false);
                  handleMessageMember(selectedMember);
                }}>
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Message Dialog */}
      <Dialog open={showMessageDialog} onOpenChange={setShowMessageDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Send Message</DialogTitle>
            <DialogDescription>
              Send a wellness check-in message to {selectedMember?.name}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Subject</label>
              <Input
                value={messageSubject}
                onChange={(e) => setMessageSubject(e.target.value)}
                placeholder="Message subject"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Message</label>
              <Textarea
                value={messageContent}
                onChange={(e) => setMessageContent(e.target.value)}
                placeholder="Type your message here..."
                rows={4}
              />
            </div>
          </div>
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setShowMessageDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleSendMessage}>
              <Send className="h-4 w-4 mr-2" />
              Send Message
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Team Check-in Dialog */}
      <Dialog open={showCheckInDialog} onOpenChange={setShowCheckInDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Send Team Check-in</DialogTitle>
            <DialogDescription>
              Send a wellness check-in message to all team members
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Check-in Message</label>
              <Textarea
                value={checkInMessage}
                onChange={(e) => setCheckInMessage(e.target.value)}
                placeholder="How is everyone doing today? Please share any concerns or feedback..."
                rows={4}
              />
            </div>
            <div className="p-3 bg-secondary rounded-lg">
              <p className="text-sm text-muted-foreground">
                This message will be sent to all {teamMembers.length} team members with instructions to respond within 24 hours.
              </p>
            </div>
          </div>
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setShowCheckInDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleSendTeamCheckIn}>
              <MessageCircle className="h-4 w-4 mr-2" />
              Send to Team
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Schedule Meetings Dialog */}
      <Dialog open={showScheduleDialog} onOpenChange={setShowScheduleDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Schedule 1:1 Meetings</DialogTitle>
            <DialogDescription>
              Schedule individual wellness check-in meetings with team members
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Date</label>
                <Input
                  type="date"
                  value={meetingDate}
                  onChange={(e) => setMeetingDate(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Time</label>
                <Input
                  type="time"
                  value={meetingTime}
                  onChange={(e) => setMeetingTime(e.target.value)}
                />
              </div>
            </div>
            <div className="p-3 bg-secondary rounded-lg">
              <p className="text-sm text-muted-foreground">
                30-minute individual meetings will be scheduled with each team member starting from the selected time.
              </p>
            </div>
          </div>
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setShowScheduleDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleScheduleMeetings}>
              <Calendar className="h-4 w-4 mr-2" />
              Schedule Meetings
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Share Resources Dialog */}
      <Dialog open={showResourceDialog} onOpenChange={setShowResourceDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Share Wellness Resources</DialogTitle>
            <DialogDescription>
              Select resources to share with your team members
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-3">
              {availableResources.map((resource, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    id={`resource-${index}`}
                    checked={selectedResources.includes(resource)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedResources([...selectedResources, resource]);
                      } else {
                        setSelectedResources(selectedResources.filter(r => r !== resource));
                      }
                    }}
                    className="rounded border-gray-300"
                  />
                  <label htmlFor={`resource-${index}`} className="text-sm flex-1 cursor-pointer">
                    {resource}
                  </label>
                </div>
              ))}
            </div>
            <div className="p-3 bg-secondary rounded-lg">
              <p className="text-sm text-muted-foreground">
                Selected resources will be shared with all team members via email with access links.
              </p>
            </div>
          </div>
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setShowResourceDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleShareResources} disabled={selectedResources.length === 0}>
              <BookOpen className="h-4 w-4 mr-2" />
              Share Resources ({selectedResources.length})
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}