"use client";

import { useState } from "react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import {
  Briefcase,
  Calendar,
  Clock,
  Users,
  Target,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Plus,
  Filter,
  Search,
  MoreVertical,
  Edit,
  Eye,
  FileText,
  Activity
} from "lucide-react";

interface Project {
  id: string;
  name: string;
  description: string;
  status: "active" | "completed" | "on_hold" | "planning";
  progress: number;
  startDate: string;
  endDate: string;
  priority: "low" | "medium" | "high" | "critical";
  teamSize: number;
  tasksTotal: number;
  tasksCompleted: number;
  hoursLogged: number;
  budget: number;
  budgetUsed: number;
}

export default function WorkerProjectsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  // Mock projects data
  const [projects] = useState<Project[]>([
    {
      id: "PRJ-001",
      name: "Offshore Platform A Construction",
      description: "Construction and installation of new offshore drilling platform in Gulf region",
      status: "active",
      progress: 75,
      startDate: "2024-06-01",
      endDate: "2024-12-31",
      priority: "high",
      teamSize: 12,
      tasksTotal: 45,
      tasksCompleted: 34,
      hoursLogged: 1240,
      budget: 2500000,
      budgetUsed: 1875000
    },
    {
      id: "PRJ-002",
      name: "Pipeline Installation Phase 2",
      description: "Installation of subsea pipeline connecting Platform A to shore facilities",
      status: "active",
      progress: 45,
      startDate: "2024-08-15",
      endDate: "2025-02-28",
      priority: "critical",
      teamSize: 8,
      tasksTotal: 30,
      tasksCompleted: 14,
      hoursLogged: 680,
      budget: 1800000,
      budgetUsed: 810000
    },
    {
      id: "PRJ-003",
      name: "Equipment Maintenance Q4",
      description: "Quarterly maintenance of drilling equipment and safety systems",
      status: "active",
      progress: 90,
      startDate: "2024-10-01",
      endDate: "2024-12-15",
      priority: "medium",
      teamSize: 6,
      tasksTotal: 20,
      tasksCompleted: 18,
      hoursLogged: 320,
      budget: 500000,
      budgetUsed: 450000
    },
    {
      id: "PRJ-004",
      name: "Safety System Upgrade",
      description: "Upgrade of emergency response and safety monitoring systems",
      status: "completed",
      progress: 100,
      startDate: "2024-07-01",
      endDate: "2024-10-31",
      priority: "high",
      teamSize: 5,
      tasksTotal: 25,
      tasksCompleted: 25,
      hoursLogged: 420,
      budget: 750000,
      budgetUsed: 720000
    },
    {
      id: "PRJ-005",
      name: "Environmental Assessment",
      description: "Comprehensive environmental impact assessment for new drilling sites",
      status: "on_hold",
      progress: 30,
      startDate: "2024-09-01",
      endDate: "2025-01-31",
      priority: "low",
      teamSize: 4,
      tasksTotal: 15,
      tasksCompleted: 5,
      hoursLogged: 120,
      budget: 300000,
      budgetUsed: 90000
    }
  ]);

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === "all" || project.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "default";
      case "completed": return "secondary";
      case "on_hold": return "outline";
      case "planning": return "outline";
      default: return "default";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical": return "destructive";
      case "high": return "default";
      case "medium": return "secondary";
      case "low": return "outline";
      default: return "outline";
    }
  };

  const handleViewDetails = (project: Project) => {
    setSelectedProject(project);
    setIsDetailsOpen(true);
  };

  return (
    <DashboardLayout userRole="worker">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Projects</h1>
            <p className="text-muted-foreground">Manage and track your assigned projects</p>
          </div>
          <Button className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Request New Project
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
              <Briefcase className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3</div>
              <p className="text-xs text-muted-foreground">2 high priority</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Tasks</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">95</div>
              <p className="text-xs text-muted-foreground">66 completed</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Hours Logged</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2,360</div>
              <p className="text-xs text-muted-foreground">This quarter</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg. Progress</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">68%</div>
              <p className="text-xs text-muted-foreground">Across all projects</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search projects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-full sm:w-[180px]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Projects</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="on_hold">On Hold</SelectItem>
                  <SelectItem value="planning">Planning</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                More Filters
              </Button>
            </div>
          </CardHeader>
        </Card>

        {/* Projects List */}
        <div className="grid grid-cols-1 gap-4">
          {filteredProjects.map((project) => (
            <Card key={project.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row gap-6">
                  {/* Project Info */}
                  <div className="flex-1 space-y-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-3">
                          <h3 className="text-lg font-semibold">{project.name}</h3>
                          <Badge variant={getStatusColor(project.status)}>
                            {project.status.replace('_', ' ')}
                          </Badge>
                          <Badge variant={getPriorityColor(project.priority)}>
                            {project.priority} priority
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{project.description}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Project ID</p>
                        <p className="font-medium">{project.id}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Start Date</p>
                        <p className="font-medium">{new Date(project.startDate).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">End Date</p>
                        <p className="font-medium">{new Date(project.endDate).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Team Size</p>
                        <p className="font-medium">{project.teamSize} members</p>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Overall Progress</span>
                        <span className="font-medium">{project.progress}%</span>
                      </div>
                      <Progress value={project.progress} className="h-2" />
                    </div>
                  </div>

                  {/* Project Metrics */}
                  <div className="lg:w-80 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <Card>
                        <CardContent className="p-4">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                            <Target className="h-4 w-4" />
                            Tasks
                          </div>
                          <p className="text-xl font-bold">
                            {project.tasksCompleted}/{project.tasksTotal}
                          </p>
                          <Progress 
                            value={(project.tasksCompleted / project.tasksTotal) * 100} 
                            className="h-1 mt-2" 
                          />
                        </CardContent>
                      </Card>

                      <Card>
                        <CardContent className="p-4">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                            <Clock className="h-4 w-4" />
                            Hours
                          </div>
                          <p className="text-xl font-bold">{project.hoursLogged}</p>
                          <p className="text-xs text-muted-foreground mt-1">Logged</p>
                        </CardContent>
                      </Card>
                    </div>

                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => handleViewDetails(project)}
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                      <Button variant="outline" size="icon">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Project Details Dialog */}
        <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            {selectedProject && (
              <>
                <DialogHeader>
                  <DialogTitle>{selectedProject.name}</DialogTitle>
                  <DialogDescription>{selectedProject.description}</DialogDescription>
                </DialogHeader>

                <Tabs defaultValue="overview" className="mt-6">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="tasks">Tasks</TabsTrigger>
                    <TabsTrigger value="team">Team</TabsTrigger>
                    <TabsTrigger value="documents">Documents</TabsTrigger>
                  </TabsList>

                  <TabsContent value="overview" className="space-y-4 mt-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Project Status</Label>
                        <div className="flex items-center gap-2">
                          <Badge variant={getStatusColor(selectedProject.status)}>
                            {selectedProject.status.replace('_', ' ')}
                          </Badge>
                          <Badge variant={getPriorityColor(selectedProject.priority)}>
                            {selectedProject.priority} priority
                          </Badge>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label>Timeline</Label>
                        <p className="text-sm">
                          {new Date(selectedProject.startDate).toLocaleDateString()} - {new Date(selectedProject.endDate).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label>Progress Overview</Label>
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Overall Progress</span>
                            <span>{selectedProject.progress}%</span>
                          </div>
                          <Progress value={selectedProject.progress} />
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Tasks Completed</span>
                            <span>{selectedProject.tasksCompleted} of {selectedProject.tasksTotal}</span>
                          </div>
                          <Progress value={(selectedProject.tasksCompleted / selectedProject.tasksTotal) * 100} />
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Budget Used</span>
                            <span>${selectedProject.budgetUsed.toLocaleString()} of ${selectedProject.budget.toLocaleString()}</span>
                          </div>
                          <Progress value={(selectedProject.budgetUsed / selectedProject.budget) * 100} />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                      <Card>
                        <CardContent className="pt-6">
                          <div className="text-center">
                            <Clock className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                            <p className="text-2xl font-bold">{selectedProject.hoursLogged}</p>
                            <p className="text-sm text-muted-foreground">Hours Logged</p>
                          </div>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="pt-6">
                          <div className="text-center">
                            <Users className="h-8 w-8 text-green-600 mx-auto mb-2" />
                            <p className="text-2xl font-bold">{selectedProject.teamSize}</p>
                            <p className="text-sm text-muted-foreground">Team Members</p>
                          </div>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="pt-6">
                          <div className="text-center">
                            <Activity className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                            <p className="text-2xl font-bold">92%</p>
                            <p className="text-sm text-muted-foreground">Efficiency</p>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  <TabsContent value="tasks" className="space-y-4 mt-4">
                    <div className="space-y-3">
                      {["Design Review", "Material Procurement", "Installation Phase 1", "Quality Testing", "Documentation"].map((task, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <CheckCircle className={`h-5 w-5 ${index < 3 ? 'text-green-600' : 'text-gray-400'}`} />
                            <div>
                              <p className="font-medium">{task}</p>
                              <p className="text-sm text-muted-foreground">
                                {index < 3 ? 'Completed' : 'In Progress'}
                              </p>
                            </div>
                          </div>
                          <Badge variant={index < 3 ? "default" : "secondary"}>
                            {index < 3 ? 'Done' : 'Active'}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="team" className="space-y-4 mt-4">
                    <div className="space-y-3">
                      {["John Anderson - Project Manager", "Sarah Wilson - Lead Engineer", "Mike Johnson - Safety Officer", "Emily Davis - Quality Control"].map((member, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                              <Users className="h-5 w-5 text-blue-600" />
                            </div>
                            <div>
                              <p className="font-medium">{member.split(' - ')[0]}</p>
                              <p className="text-sm text-muted-foreground">{member.split(' - ')[1]}</p>
                            </div>
                          </div>
                          <Badge variant="outline">Active</Badge>
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="documents" className="space-y-4 mt-4">
                    <div className="space-y-3">
                      {["Project Charter.pdf", "Technical Specifications.docx", "Safety Protocol.pdf", "Progress Report.xlsx"].map((doc, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <FileText className="h-5 w-5 text-red-600" />
                            <div>
                              <p className="font-medium">{doc}</p>
                              <p className="text-sm text-muted-foreground">Updated 2 days ago</p>
                            </div>
                          </div>
                          <Button variant="outline" size="sm">Download</Button>
                        </div>
                      ))}
                    </div>
                  </TabsContent>
                </Tabs>

                <DialogFooter className="mt-6">
                  <Button variant="outline" onClick={() => setIsDetailsOpen(false)}>Close</Button>
                  <Button>Go to Project Workspace</Button>
                </DialogFooter>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}