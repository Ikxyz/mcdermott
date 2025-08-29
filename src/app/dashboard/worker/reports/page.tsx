"use client";

import { useState } from "react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  FileText,
  Download,
  Filter,
  Calendar,
  TrendingUp,
  Clock,
  CheckCircle,
  BarChart3,
  PieChart,
  Activity,
  Target,
  Award,
  AlertCircle
} from "lucide-react";

export default function WorkerReportsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("month");
  const [selectedReport, setSelectedReport] = useState("performance");

  // Mock data for reports
  const performanceData = {
    overall: 4.5,
    tasksCompleted: 45,
    hoursWorked: 168,
    efficiency: 92,
    quality: 4.7,
    punctuality: 98,
    teamwork: 4.6
  };

  const timeReports = [
    { week: "Week 48", hours: 42, overtime: 2, projects: 3 },
    { week: "Week 47", hours: 40, overtime: 0, projects: 3 },
    { week: "Week 46", hours: 44, overtime: 4, projects: 4 },
    { week: "Week 45", hours: 38, overtime: 0, projects: 2 }
  ];

  const projectReports = [
    { name: "Offshore Platform A", hours: 120, tasks: 15, completion: 75, status: "On Track" },
    { name: "Pipeline Installation", hours: 80, tasks: 10, completion: 45, status: "In Progress" },
    { name: "Equipment Maintenance", hours: 60, tasks: 8, completion: 90, status: "Near Completion" }
  ];

  const availableReports = [
    { id: "REP-2024-11", name: "November 2024 Performance Report", type: "Monthly", date: "2024-11-30" },
    { id: "REP-2024-10", name: "October 2024 Performance Report", type: "Monthly", date: "2024-10-31" },
    { id: "REP-2024-Q3", name: "Q3 2024 Quarterly Report", type: "Quarterly", date: "2024-09-30" },
    { id: "REP-2024-09", name: "September 2024 Performance Report", type: "Monthly", date: "2024-09-30" }
  ];

  return (
    <DashboardLayout userRole="worker">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Reports</h1>
            <p className="text-muted-foreground">View your performance reports and work analytics</p>
          </div>
          <div className="flex gap-2">
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="quarter">This Quarter</SelectItem>
                <SelectItem value="year">This Year</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Filter
            </Button>
            <Button className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Performance Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Performance Score</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{performanceData.overall}/5.0</div>
              <p className="text-xs text-muted-foreground flex items-center">
                <TrendingUp className="h-3 w-3 text-green-600 mr-1" />
                +0.3 from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tasks Completed</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{performanceData.tasksCompleted}</div>
              <p className="text-xs text-muted-foreground">
                This month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Hours Worked</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{performanceData.hoursWorked}</div>
              <p className="text-xs text-muted-foreground">
                Including 8 overtime hours
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Efficiency Rate</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{performanceData.efficiency}%</div>
              <p className="text-xs text-muted-foreground">
                Above target (85%)
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Reports */}
        <Card>
          <CardHeader>
            <CardTitle>Detailed Reports</CardTitle>
            <CardDescription>Comprehensive view of your work performance and metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="performance" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="performance">Performance</TabsTrigger>
                <TabsTrigger value="time">Time Tracking</TabsTrigger>
                <TabsTrigger value="projects">Projects</TabsTrigger>
                <TabsTrigger value="documents">Documents</TabsTrigger>
              </TabsList>

              <TabsContent value="performance" className="space-y-6 mt-6">
                {/* Performance Metrics */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold">Performance Breakdown</h3>
                    <div className="space-y-3">
                      {[
                        { metric: "Quality of Work", score: performanceData.quality, max: 5 },
                        { metric: "Punctuality", score: performanceData.punctuality, max: 100 },
                        { metric: "Team Collaboration", score: performanceData.teamwork, max: 5 },
                        { metric: "Efficiency", score: performanceData.efficiency, max: 100 }
                      ].map((item, index) => (
                        <div key={index} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>{item.metric}</span>
                            <span className="font-medium">
                              {item.score}{item.max === 5 ? '/5.0' : '%'}
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${(item.score / item.max) * 100}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold">Monthly Comparison</h3>
                    <div className="space-y-3">
                      {[
                        { month: "November", score: 4.5, tasks: 45, hours: 168 },
                        { month: "October", score: 4.2, tasks: 42, hours: 160 },
                        { month: "September", score: 4.3, tasks: 38, hours: 152 }
                      ].map((month, index) => (
                        <div key={index} className="p-3 border rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-medium">{month.month} 2024</span>
                            <Badge variant={index === 0 ? "default" : "secondary"}>
                              Score: {month.score}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                            <span>Tasks: {month.tasks}</span>
                            <span>Hours: {month.hours}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Achievement Highlights */}
                <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                  <h4 className="font-semibold text-green-900 mb-3">Achievement Highlights</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {[
                      "Perfect attendance this month",
                      "Zero safety incidents",
                      "Completed all tasks on time"
                    ].map((achievement, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm text-green-700">
                        <CheckCircle className="h-4 w-4" />
                        <span>{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="time" className="space-y-6 mt-6">
                {/* Time Summary */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <p className="text-3xl font-bold">168</p>
                        <p className="text-sm text-muted-foreground">Total Hours This Month</p>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <p className="text-3xl font-bold">8</p>
                        <p className="text-sm text-muted-foreground">Overtime Hours</p>
                      </div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <p className="text-3xl font-bold">42</p>
                        <p className="text-sm text-muted-foreground">Average Hours/Week</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Weekly Breakdown */}
                <div>
                  <h3 className="font-semibold mb-4">Weekly Time Reports</h3>
                  <div className="space-y-3">
                    {timeReports.map((week, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <p className="font-medium">{week.week}</p>
                          <p className="text-sm text-muted-foreground">
                            {week.projects} projects worked on
                          </p>
                        </div>
                        <div className="flex gap-4">
                          <div className="text-center">
                            <p className="font-semibold">{week.hours}h</p>
                            <p className="text-xs text-muted-foreground">Regular</p>
                          </div>
                          {week.overtime > 0 && (
                            <div className="text-center">
                              <p className="font-semibold text-orange-600">{week.overtime}h</p>
                              <p className="text-xs text-muted-foreground">Overtime</p>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Time Distribution */}
                <div className="p-4 bg-slate-50 rounded-lg">
                  <h4 className="font-semibold mb-3">Time Distribution by Activity</h4>
                  <div className="space-y-2">
                    {[
                      { activity: "Direct Project Work", percentage: 70, hours: 118 },
                      { activity: "Meetings & Collaboration", percentage: 15, hours: 25 },
                      { activity: "Training & Development", percentage: 10, hours: 17 },
                      { activity: "Administrative Tasks", percentage: 5, hours: 8 }
                    ].map((item, index) => (
                      <div key={index} className="space-y-1">
                        <div className="flex justify-between text-sm">
                          <span>{item.activity}</span>
                          <span className="text-muted-foreground">{item.hours}h ({item.percentage}%)</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${item.percentage}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="projects" className="space-y-6 mt-6">
                <div className="space-y-4">
                  <h3 className="font-semibold">Project Reports</h3>
                  
                  {projectReports.map((project, index) => (
                    <Card key={index}>
                      <CardContent className="pt-6">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h4 className="font-semibold text-lg">{project.name}</h4>
                            <Badge variant={
                              project.status === "Near Completion" ? "default" : 
                              project.status === "On Track" ? "secondary" : "outline"
                            }>
                              {project.status}
                            </Badge>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold">{project.completion}%</p>
                            <p className="text-sm text-muted-foreground">Complete</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-4 mb-4">
                          <div>
                            <p className="text-sm text-muted-foreground">Hours Logged</p>
                            <p className="font-semibold">{project.hours}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Tasks Completed</p>
                            <p className="font-semibold">{project.tasks}</p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Efficiency</p>
                            <p className="font-semibold">95%</p>
                          </div>
                        </div>

                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-green-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${project.completion}%` }}
                          />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Project Summary */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Project Distribution</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-sm">Active Projects</span>
                          <span className="font-semibold">3</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Completed This Month</span>
                          <span className="font-semibold">2</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Total Tasks</span>
                          <span className="font-semibold">33</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Performance Metrics</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-sm">On-Time Delivery</span>
                          <span className="font-semibold text-green-600">100%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Quality Score</span>
                          <span className="font-semibold">4.8/5.0</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm">Rework Rate</span>
                          <span className="font-semibold text-green-600">2%</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="documents" className="space-y-6 mt-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="font-semibold">Available Reports</h3>
                    <Button variant="outline" size="sm">
                      Generate New Report
                    </Button>
                  </div>
                  
                  <div className="space-y-3">
                    {availableReports.map((report, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition-colors">
                        <div className="flex items-center gap-3">
                          <FileText className="h-8 w-8 text-blue-600" />
                          <div>
                            <p className="font-medium">{report.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {report.type} Report • Generated {report.date}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            View
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Report Generation */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Generate Custom Report</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label>Report Type</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select report type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="performance">Performance Report</SelectItem>
                              <SelectItem value="time">Time Tracking Report</SelectItem>
                              <SelectItem value="project">Project Report</SelectItem>
                              <SelectItem value="comprehensive">Comprehensive Report</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label>Period</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select period" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="week">Last Week</SelectItem>
                              <SelectItem value="month">Last Month</SelectItem>
                              <SelectItem value="quarter">Last Quarter</SelectItem>
                              <SelectItem value="custom">Custom Range</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <Button className="w-full">Generate Report</Button>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}