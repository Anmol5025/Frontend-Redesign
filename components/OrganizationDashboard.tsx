import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Separator } from "./ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Input } from "./ui/input";
import { toast } from "sonner";
import { 
  Building, 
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
  DollarSign,
  Globe,
  Database,
  Lock,
  Zap,
  MapPin,
  UserCheck,
  Briefcase,
  Award,
  ArrowUp,
  ArrowDown,
  Minus
} from "lucide-react";

interface OrganizationDashboardProps {
  user: {
    name: string;
    email: string;
    role: string;
    department: string;
    joinDate: string;
    employeeId: string;
    title?: string;
    organization?: string;
  };
  onLogout: () => void;
}

export function OrganizationDashboard({ user, onLogout }: OrganizationDashboardProps) {
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedTimeframe, setSelectedTimeframe] = useState("quarter");
  const [searchTerm, setSearchTerm] = useState("");
  const [showComplianceDialog, setShowComplianceDialog] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState("all");

  // Organization-level data
  const organizationStats = {
    totalEmployees: 2847,
    activeUsers: 2631,
    averageWellnessScore: 76.3,
    riskEmployees: 127,
    totalDepartments: 12,
    managerCount: 89,
    engagementRate: 92.4,
    roiMetric: 340, // in percentage
    costSavings: 1.2, // in millions
    absenteeismReduction: 23.5 // percentage
  };

  const departmentData = [
    {
      name: "Engineering",
      employees: 845,
      wellnessScore: 78.2,
      riskLevel: "low",
      engagement: 94.1,
      trend: "up",
      alerts: 12,
      managers: 23
    },
    {
      name: "Sales",
      employees: 432,
      wellnessScore: 72.8,
      riskLevel: "medium",
      engagement: 88.7,
      trend: "stable",
      alerts: 18,
      managers: 15
    },
    {
      name: "Marketing",
      employees: 284,
      wellnessScore: 81.4,
      riskLevel: "low",
      engagement: 96.2,
      trend: "up",
      alerts: 3,
      managers: 12
    },
    {
      name: "HR",
      employees: 156,
      wellnessScore: 69.1,
      riskLevel: "high",
      engagement: 85.3,
      trend: "down",
      alerts: 24,
      managers: 8
    },
    {
      name: "Finance",
      employees: 198,
      wellnessScore: 74.6,
      riskLevel: "medium",
      engagement: 90.1,
      trend: "stable",
      alerts: 7,
      managers: 11
    },
    {
      name: "Operations",
      employees: 512,
      wellnessScore: 77.9,
      riskLevel: "low",
      engagement: 93.8,
      trend: "up",
      alerts: 9,
      managers: 20
    }
  ];

  const complianceMetrics = {
    hipaaCompliance: 98.7,
    dataEncryption: 100,
    accessControl: 99.2,
    auditTrail: 100,
    incidentResponse: 97.1,
    lastAudit: "2024-11-15",
    nextAudit: "2025-02-15",
    certifications: ["SOC 2 Type II", "HIPAA", "GDPR", "ISO 27001"]
  };

  const executiveAlerts = [
    {
      id: "exec-001",
      type: "department",
      severity: "high",
      department: "HR",
      message: "HR department showing 15% increase in stress indicators",
      timestamp: "2 hours ago",
      impact: "124 employees affected",
      status: "pending"
    },
    {
      id: "exec-002",
      type: "compliance",
      severity: "medium",
      department: "All",
      message: "Quarterly HIPAA compliance audit due in 30 days",
      timestamp: "1 day ago",
      impact: "Documentation required",
      status: "pending"
    },
    {
      id: "exec-003",
      type: "roi",
      severity: "low",
      department: "Finance",
      message: "Q4 wellness ROI exceeded targets by 23%",
      timestamp: "3 days ago",
      impact: "$1.2M cost savings identified",
      status: "acknowledged"
    }
  ];

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <ArrowUp className="h-4 w-4 text-green-600" />;
      case "down":
        return <ArrowDown className="h-4 w-4 text-red-600" />;
      case "stable":
        return <Minus className="h-4 w-4 text-gray-600" />;
      default:
        return <Minus className="h-4 w-4 text-gray-600" />;
    }
  };

  const getRiskBadge = (risk: string) => {
    switch (risk) {
      case "low":
        return <Badge variant="secondary" className="bg-green-100 text-green-800">Low Risk</Badge>;
      case "medium":
        return <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">Medium Risk</Badge>;
      case "high":
        return <Badge variant="destructive">High Risk</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const handleExportExecutiveReport = () => {
    const reportData = {
      generatedAt: new Date().toISOString(),
      timeframe: selectedTimeframe,
      organizationStats,
      departmentData,
      complianceMetrics,
      executiveAlerts: executiveAlerts.filter(alert => alert.status === "pending")
    };
    
    const dataStr = JSON.stringify(reportData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `executive-wellness-report-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    toast.success("Executive report exported successfully");
  };

  const handleScheduleAudit = () => {
    toast.success("Compliance audit scheduled for Q1 2025");
  };

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "hsl(0, 0%, 100%)" }}>
      {/* Header */}
      <div style={{ borderBottom: "1px solid hsl(var(--border))", backgroundColor: "hsl(0, 0%, 100%)" }}>
        <div style={{ display: "flex", height: "4rem", alignItems: "center", justifyContent: "space-between", paddingLeft: "1.5rem", paddingRight: "1.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <div style={{ width: "2rem", height: "2rem", background: "linear-gradient(to bottom right, hsl(45, 93%, 47%), hsl(142.1, 76.2%, 36.3%))", borderRadius: "0.5rem", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)", border: "2px solid hsl(142.1, 76.2%, 36.3%)" }}>
              <Building style={{ height: "1.25rem", width: "1.25rem", color: "white", filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.5))" }} />
            </div>
            <div>
              <h1 style={{ fontWeight: "700", fontSize: "1.125rem", lineHeight: "1.75rem" }}>Organization Portal</h1>
              <p style={{ fontSize: "0.875rem", color: "hsl(215.4, 16.3%, 46.9%)" }}>{user.organization}</p>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <div style={{ textAlign: "right" }}>
              <div style={{ fontWeight: "500", fontSize: "0.875rem" }}>{user.name}</div>
              <div style={{ fontSize: "0.75rem", color: "hsl(215.4, 16.3%, 46.9%)" }}>{user.title}</div>
            </div>
            <Badge variant="outline" style={{ display: "none", border: "2px solid hsl(142.1, 76.2%, 36.3%)", color: "hsl(142.1, 76.2%, 36.3%)", backgroundColor: "white", fontWeight: "500" }}>
              <Shield style={{ height: "0.75rem", width: "0.75rem", marginRight: "0.25rem", color: "hsl(142.1, 76.2%, 36.3%)" }} />
              Executive Access
            </Badge>
            <div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
              <Bell style={{ height: "1rem", width: "1rem" }} />
              <span style={{ backgroundColor: "hsl(0, 84.2%, 60.2%)", color: "white", fontSize: "0.75rem", borderRadius: "9999px", paddingLeft: "0.375rem", paddingRight: "0.375rem", paddingTop: "0.125rem", paddingBottom: "0.125rem" }}>
                {executiveAlerts.filter(a => a.status === "pending").length}
              </span>
            </div>
            <Button variant="outline" size="sm" onClick={handleExportExecutiveReport}>
              <Download style={{ height: "1rem", width: "1rem", marginRight: "0.5rem" }} />
              Export Report
            </Button>
            <Button variant="outline" size="sm" onClick={onLogout} style={{ backgroundColor: "white", border: "2px solid hsl(142.1, 76.2%, 36.3%)", color: "hsl(142.1, 76.2%, 36.3%)" }}>
              <LogOut style={{ height: "1rem", width: "1rem", marginRight: "0.5rem" }} />
              Logout
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ padding: "1.5rem" }}>
        <Tabs value={activeTab} onValueChange={setActiveTab} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <TabsList style={{ display: "grid", width: "fit-content", gridTemplateColumns: "repeat(5, minmax(0, 1fr))" }}>
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="departments">Departments</TabsTrigger>
              <TabsTrigger value="compliance">Compliance</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
              <TabsTrigger value="alerts">Alerts</TabsTrigger>
            </TabsList>

            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
                <SelectTrigger style={{ width: "8rem" }}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="month">This Month</SelectItem>
                  <SelectItem value="quarter">This Quarter</SelectItem>
                  <SelectItem value="year">This Year</SelectItem>
                  <SelectItem value="ytd">Year to Date</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Overview Tab */}
          <TabsContent value="overview" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {/* Key Metrics */}
            <div style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))" }}>
              <Card>
                <CardHeader style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingBottom: "0.5rem" }}>
                  <CardTitle style={{ fontSize: "0.875rem", fontWeight: "500" }}>Total Employees</CardTitle>
                  <Users style={{ width: "1rem", height: "1rem", color: "hsl(215.4, 16.3%, 46.9%)" }} />
                </CardHeader>
                <CardContent>
                  <div style={{ fontSize: "1.5rem", fontWeight: "700" }}>{organizationStats.totalEmployees.toLocaleString()}</div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingBottom: "0.5rem" }}>
                  <CardTitle style={{ fontSize: "0.875rem", fontWeight: "500" }}>Average Wellness Score</CardTitle>
                  <Heart style={{ width: "1rem", height: "1rem", color: "hsl(215.4, 16.3%, 46.9%)" }} />
                </CardHeader>
                <CardContent>
                  <div style={{ fontSize: "1.5rem", fontWeight: "700" }}>{organizationStats.averageWellnessScore}/100</div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingBottom: "0.5rem" }}>
                  <CardTitle style={{ fontSize: "0.875rem", fontWeight: "500" }}>ROI Achievement</CardTitle>
                  <DollarSign style={{ width: "1rem", height: "1rem", color: "hsl(215.4, 16.3%, 46.9%)" }} />
                </CardHeader>
                <CardContent>
                  <div style={{ fontSize: "1.5rem", fontWeight: "700" }}>{organizationStats.roiMetric}%</div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingBottom: "0.5rem" }}>
                  <CardTitle style={{ fontSize: "0.875rem", fontWeight: "500" }}>Risk Employees</CardTitle>
                  <AlertTriangle style={{ width: "1rem", height: "1rem", color: "hsl(215.4, 16.3%, 46.9%)" }} />
                </CardHeader>
                <CardContent>
                  <div style={{ fontSize: "1.5rem", fontWeight: "700" }}>{organizationStats.riskEmployees}</div>
                </CardContent>
              </Card>
            </div>

            <div style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))" }}>
              {/* Department Summary */}
              <Card>
                <CardHeader>
                  <CardTitle style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Building style={{ width: "1.25rem", height: "1.25rem", color: "hsl(142.1, 76.2%, 36.3%)" }} />
                    <span>Department Overview</span>
                  </CardTitle>
                  <CardDescription>Wellness performance across departments</CardDescription>
                </CardHeader>
                <CardContent>
                  <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    {departmentData.slice(0, 4).map((dept) => (
                      <div key={dept.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.75rem", border: "1px solid hsl(215.4, 16.3%, 46.9%)", borderRadius: "0.5rem" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                          <div style={{ width: "2.5rem", height: "2.5rem", backgroundColor: "rgba(142, 197, 144, 0.1)", borderRadius: "0.5rem", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <Briefcase style={{ width: "1.25rem", height: "1.25rem", color: "hsl(142.1, 76.2%, 36.3%)" }} />
                          </div>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                            <span style={{ fontWeight: "500" }}>{dept.wellnessScore}/100</span>
                            {getTrendIcon(dept.trend)}
                          </div>
                          {dept.alerts > 0 && (
                            <Badge variant="destructive" style={{ fontSize: "0.75rem", marginTop: "0.25rem" }}>
                              {dept.alerts} alerts
                            </Badge>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" style={{ width: "100%", marginTop: "1rem" }} onClick={() => setActiveTab("departments")}>
                    View All Departments
                  </Button>
                </CardContent>
              </Card>

              {/* Executive Alerts */}
              <Card>
                <CardHeader>
                  <CardTitle style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <AlertTriangle style={{ width: "1.25rem", height: "1.25rem", color: "hsl(142.1, 76.2%, 36.3%)" }} />
                    <span>Executive Alerts</span>
                  </CardTitle>
                  <CardDescription>Strategic insights requiring leadership attention</CardDescription>
                </CardHeader>
                <CardContent>
                  <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    {executiveAlerts.slice(0, 3).map((alert) => (
                      <div key={alert.id} style={{ padding: "0.75rem", border: "1px solid hsl(215.4, 16.3%, 46.9%)", borderRadius: "0.5rem" }}>
                        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                            <AlertCircle style={{
                              width: "1rem",
                              height: "1rem",
                              color: alert.severity === "high" ? "hsl(0, 84%, 60%)" :
                                     alert.severity === "medium" ? "hsl(25, 95%, 53%)" : "hsl(142, 100%, 34%)"
                            }} />
                            <span style={{ fontWeight: "500", fontSize: "0.875rem" }}>{alert.department}</span>
                          </div>
                          <span style={{ fontSize: "0.75rem", color: "hsl(156, 7%, 65%)" }}>{alert.timestamp}</span>
                        </div>
                        <p style={{ fontSize: "0.875rem", color: "hsl(156, 7%, 65%)", marginBottom: "0.25rem" }}>{alert.message}</p>
                        <p style={{ fontSize: "0.75rem", color: "hsl(217, 91%, 60%)", marginBottom: "0.5rem" }}>Impact: {alert.impact}</p>
                        <Badge variant={alert.status === "pending" ? "destructive" : "secondary"} style={{ fontSize: "0.75rem" }}>
                          {alert.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" style={{ width: "100%", marginTop: "1rem" }} onClick={() => setActiveTab("alerts")}>
                    View All Alerts
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Business Impact */}
            <Card>
              <CardHeader>
                <CardTitle>Business Impact Metrics</CardTitle>
                <CardDescription>Quantified impact of wellness initiatives on business outcomes</CardDescription>
              </CardHeader>
              <CardContent>
                <div style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>
                  <div style={{ textAlign: "center", padding: "1rem", backgroundColor: "rgba(34, 197, 94, 0.1)", borderRadius: "0.5rem" }}>
                    <div style={{ fontSize: "1.5rem", fontWeight: "700", color: "hsl(142, 100%, 34%)" }}>
                      {organizationStats.absenteeismReduction}%
                    </div>
                    <div style={{ fontSize: "0.875rem", color: "hsl(142, 100%, 34%)" }}>Absenteeism Reduction</div>
                    <div style={{ fontSize: "0.75rem", color: "hsl(156, 7%, 65%)", marginTop: "0.25rem" }}>vs. previous year</div>
                  </div>
                  <div style={{ textAlign: "center", padding: "1rem", backgroundColor: "rgba(59, 130, 246, 0.1)", borderRadius: "0.5rem" }}>
                    <div style={{ fontSize: "1.5rem", fontWeight: "700", color: "hsl(217, 91%, 60%)" }}>
                      {organizationStats.engagementRate}%
                    </div>
                    <div style={{ fontSize: "0.875rem", color: "hsl(217, 91%, 60%)" }}>Employee Engagement</div>
                    <div style={{ fontSize: "0.75rem", color: "hsl(156, 7%, 65%)", marginTop: "0.25rem" }}>organization-wide</div>
                  </div>
                  <div style={{ textAlign: "center", padding: "1rem", backgroundColor: "rgba(147, 51, 234, 0.1)", borderRadius: "0.5rem" }}>
                    <div style={{ fontSize: "1.5rem", fontWeight: "700", color: "hsl(262, 83%, 58%)" }}>
                      ${organizationStats.costSavings}M
                    </div>
                    <div style={{ fontSize: "0.875rem", color: "hsl(262, 83%, 58%)" }}>Cost Savings</div>
                    <div style={{ fontSize: "0.75rem", color: "hsl(156, 7%, 65%)", marginTop: "0.25rem" }}>this fiscal year</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Departments Tab */}
          <TabsContent value="departments" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <Card>
              <CardHeader>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div>
                    <CardTitle>Department Analytics</CardTitle>
                    <CardDescription>Detailed wellness metrics by department</CardDescription>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                      <SelectTrigger style={{ width: "10rem" }}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Departments</SelectItem>
                        {departmentData.map((dept) => (
                          <SelectItem key={dept.name} value={dept.name.toLowerCase()}>
                            {dept.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Department</TableHead>
                      <TableHead>Employees</TableHead>
                      <TableHead>Wellness Score</TableHead>
                      <TableHead>Risk Level</TableHead>
                      <TableHead>Engagement</TableHead>
                      <TableHead>Trend</TableHead>
                      <TableHead>Active Alerts</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {departmentData.map((dept) => (
                      <TableRow key={dept.name}>
                        <TableCell>
                          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                            <div style={{ width: "2rem", height: "2rem", backgroundColor: "rgba(142, 197, 144, 0.1)", borderRadius: "0.5rem", display: "flex", alignItems: "center", justifyContent: "center" }}>
                              <Briefcase style={{ width: "1rem", height: "1rem", color: "hsl(142.1, 76.2%, 36.3%)" }} />
                            </div>
                            <div>
                              <div style={{ fontWeight: "500" }}>{dept.name}</div>
                              <div style={{ fontSize: "0.875rem", color: "hsl(156, 7%, 65%)" }}>{dept.managers} managers</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell style={{ fontWeight: "500" }}>{dept.employees}</TableCell>
                        <TableCell>
                          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                            <Progress value={dept.wellnessScore} style={{ width: "4rem", height: "0.5rem" }} />
                            <span style={{ fontSize: "0.875rem", fontWeight: "500" }}>{dept.wellnessScore}/100</span>
                          </div>
                        </TableCell>
                        <TableCell>{getRiskBadge(dept.riskLevel)}</TableCell>
                        <TableCell style={{ fontWeight: "500" }}>{dept.engagement}%</TableCell>
                        <TableCell>{getTrendIcon(dept.trend)}</TableCell>
                        <TableCell>
                          {dept.alerts > 0 ? (
                            <Badge variant="destructive">{dept.alerts}</Badge>
                          ) : (
                            <Badge variant="secondary">0</Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
                            <Button size="sm" variant="ghost" onClick={() => toast.success(`Viewing detailed analytics for ${dept.name} department. Opening department-specific wellness metrics, risk analysis, and performance trends.`)}>
                              <Eye style={{ width: "1rem", height: "1rem" }} />
                            </Button>
                            <Button size="sm" variant="ghost" onClick={() => toast.success(`Opening communication panel for ${dept.name} department. Send targeted wellness messages to department managers and team leads.`)}>
                              <MessageCircle style={{ width: "1rem", height: "1rem" }} />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Compliance Tab */}
          <TabsContent value="compliance" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div style={{ display: "grid", gap: "1.5rem", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))" }}>
              <Card>
                <CardHeader>
                  <CardTitle style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Shield style={{ width: "1.25rem", height: "1.25rem", color: "hsl(142.1, 76.2%, 36.3%)" }} />
                    <span>Compliance Status</span>
                  </CardTitle>
                  <CardDescription>Current compliance metrics and certifications</CardDescription>
                </CardHeader>
                <CardContent style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <span style={{ fontSize: "0.875rem" }}>HIPAA Compliance</span>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        <Progress value={complianceMetrics.hipaaCompliance} style={{ width: "5rem", height: "0.5rem" }} />
                        <span style={{ fontSize: "0.875rem", fontWeight: "500" }}>{complianceMetrics.hipaaCompliance}%</span>
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <span style={{ fontSize: "0.875rem" }}>Data Encryption</span>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        <Progress value={complianceMetrics.dataEncryption} style={{ width: "5rem", height: "0.5rem" }} />
                        <span style={{ fontSize: "0.875rem", fontWeight: "500" }}>{complianceMetrics.dataEncryption}%</span>
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <span style={{ fontSize: "0.875rem" }}>Access Control</span>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        <Progress value={complianceMetrics.accessControl} style={{ width: "5rem", height: "0.5rem" }} />
                        <span style={{ fontSize: "0.875rem", fontWeight: "500" }}>{complianceMetrics.accessControl}%</span>
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <span style={{ fontSize: "0.875rem" }}>Audit Trail</span>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        <Progress value={complianceMetrics.auditTrail} style={{ width: "5rem", height: "0.5rem" }} />
                        <span style={{ fontSize: "0.875rem", fontWeight: "500" }}>{complianceMetrics.auditTrail}%</span>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "0.875rem" }}>
                      <span>Last Audit:</span>
                      <span style={{ fontWeight: "500" }}>{complianceMetrics.lastAudit}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "0.875rem" }}>
                      <span>Next Audit:</span>
                      <span style={{ fontWeight: "500" }}>{complianceMetrics.nextAudit}</span>
                    </div>
                  </div>

                  <Button style={{ width: "100%" }} onClick={handleScheduleAudit}>
                    Schedule Compliance Audit
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Award style={{ width: "1.25rem", height: "1.25rem", color: "hsl(142.1, 76.2%, 36.3%)" }} />
                    <span>Certifications</span>
                  </CardTitle>
                  <CardDescription>Active security and compliance certifications</CardDescription>
                </CardHeader>
                <CardContent>
                  <div style={{ display: "grid", gap: "0.75rem" }}>
                    {complianceMetrics.certifications.map((cert, index) => (
                      <div key={index} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.75rem", border: "1px solid hsl(215.4, 16.3%, 46.9%)", borderRadius: "0.5rem" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                          <div style={{ width: "2rem", height: "2rem", backgroundColor: "rgba(34, 197, 94, 0.1)", borderRadius: "0.5rem", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <CheckCircle style={{ width: "1rem", height: "1rem", color: "hsl(142, 100%, 34%)" }} />
                          </div>
                          <span style={{ fontWeight: "500" }}>{cert}</span>
                        </div>
                        <Badge variant="secondary" style={{ backgroundColor: "rgba(34, 197, 94, 0.1)", color: "hsl(142, 100%, 34%)" }}>
                          Active
                        </Badge>
                      </div>
                    ))}
                  </div>

                  <Button variant="outline" style={{ width: "100%", marginTop: "1rem" }} onClick={() => setShowComplianceDialog(true)}>
                    <FileText style={{ width: "1rem", height: "1rem", marginRight: "0.5rem" }} />
                    Generate Compliance Report
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <Card>
              <CardHeader>
                <CardTitle>Executive Analytics</CardTitle>
                <CardDescription>Advanced insights and predictive analytics for strategic decision making</CardDescription>
              </CardHeader>
              <CardContent>
                <div style={{ textAlign: "center", paddingTop: "3rem", paddingBottom: "3rem" }}>
                  <BarChart3 style={{ width: "4rem", height: "4rem", color: "hsl(156, 7%, 65%)", marginLeft: "auto", marginRight: "auto", marginBottom: "1rem" }} />
                  <h3 style={{ fontSize: "1.125rem", fontWeight: "500", marginBottom: "0.5rem" }}>Advanced Analytics Dashboard</h3>
                  <p style={{ color: "hsl(156, 7%, 65%)", marginBottom: "1rem" }}>
                    Detailed analytics with predictive insights, ROI tracking, and strategic recommendations
                  </p>
                  <Button>
                    <TrendingUp style={{ width: "1rem", height: "1rem", marginRight: "0.5rem" }} />
                    Launch Analytics Suite
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Alerts Tab */}
          <TabsContent value="alerts" style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <Card>
              <CardHeader>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div>
                    <CardTitle>Executive Alerts</CardTitle>
                    <CardDescription>Strategic alerts requiring executive attention</CardDescription>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <Badge variant="destructive">
                      {executiveAlerts.filter(a => a.status === "pending").length} Pending
                    </Badge>
                    <Button size="sm" onClick={() => {
                      toast.success("All alerts marked as reviewed");
                    }}>
                      Mark All Reviewed
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  {executiveAlerts.map((alert) => (
                    <div key={alert.id} style={{
                      padding: "1rem",
                      border: alert.status === "pending" ? "1px solid hsl(25, 95%, 53%)" : "1px solid hsl(215.4, 16.3%, 46.9%)",
                      borderRadius: "0.5rem",
                      backgroundColor: alert.status === "pending" ? "rgba(251, 146, 60, 0.05)" : "transparent"
                    }}>
                      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "0.75rem" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                          <AlertCircle style={{
                            width: "1.25rem",
                            height: "1.25rem",
                            color: alert.severity === "high" ? "hsl(0, 84%, 60%)" :
                                   alert.severity === "medium" ? "hsl(25, 95%, 53%)" : "hsl(142, 100%, 34%)"
                          }} />
                          <div>
                            <h4 style={{ fontWeight: "500" }}>{alert.department} - {alert.type.toUpperCase()}</h4>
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

                      <p style={{ fontSize: "0.875rem", marginBottom: "0.5rem" }}>{alert.message}</p>
                      <p style={{ fontSize: "0.75rem", color: "hsl(217, 91%, 60%)", marginBottom: "0.75rem" }}>Impact: {alert.impact}</p>

                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        <Button size="sm">
                          <MessageCircle style={{ width: "1rem", height: "1rem", marginRight: "0.5rem" }} />
                          Escalate
                        </Button>
                        <Button size="sm" variant="outline">
                          <Eye style={{ width: "1rem", height: "1rem", marginRight: "0.5rem" }} />
                          Investigate
                        </Button>
                        {alert.status === "pending" && (
                          <Button size="sm" variant="outline" onClick={() => {
                            toast.success("Alert marked as reviewed");
                          }}>
                            <CheckCircle style={{ width: "1rem", height: "1rem", marginRight: "0.5rem" }} />
                            Mark Reviewed
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Compliance Report Dialog */}
      <Dialog open={showComplianceDialog} onOpenChange={setShowComplianceDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Generate Compliance Report</DialogTitle>
            <DialogDescription>
              Create a comprehensive compliance report for regulatory requirements
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium">Report Type</label>
                <Select defaultValue="full">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="full">Full Compliance Report</SelectItem>
                    <SelectItem value="hipaa">HIPAA Compliance Only</SelectItem>
                    <SelectItem value="security">Security Assessment</SelectItem>
                    <SelectItem value="audit">Audit Preparation</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Time Period</label>
                <Select defaultValue="quarter">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="month">Last Month</SelectItem>
                    <SelectItem value="quarter">Last Quarter</SelectItem>
                    <SelectItem value="year">Last Year</SelectItem>
                    <SelectItem value="ytd">Year to Date</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="p-3 bg-secondary rounded-lg">
              <p className="text-sm text-muted-foreground">
                This report will include all compliance metrics, audit trails, and certification status.
                Report generation may take 2-3 minutes.
              </p>
            </div>
          </div>
          <div className="flex justify-end space-x-2">
            <Button variant="outline" onClick={() => setShowComplianceDialog(false)}>
              Cancel
            </Button>
            <Button onClick={() => {
              setShowComplianceDialog(false);
              toast.success("Compliance report is being generated. You'll receive an email when ready.");
            }}>
              <FileText className="h-4 w-4 mr-2" />
              Generate Report
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}