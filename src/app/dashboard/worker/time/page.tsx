"use client";

import { useState } from "react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import {
  Clock,
  Calendar as CalendarIcon,
  Play,
  Pause,
  Stop,
  Plus,
  Filter,
  Download,
  TrendingUp,
  Timer,
  CheckCircle,
  AlertCircle,
  Edit,
  Trash2,
  BarChart3,
  Activity
} from "lucide-react";

interface TimeEntry {
  id: string;
  projectId: string;
  projectName: string;
  taskId: string;
  taskName: string;
  date: string;
  startTime: string;
  endTime: string;
  hours: number;
  description: string;
  status: "pending" | "approved" | "rejected";
  isBillable: boolean;
  approvedBy?: string;
  approvedAt?: string;
}

export default function WorkerTimePage() {
  const [timeEntries, setTimeEntries] = useState<TimeEntry[]>([
    {
      id: "TE-001",
      projectId: "PRJ-001",
      projectName: "Offshore Platform A Construction",
      taskId: "TSK-001",
      taskName: "Safety Inspection",
      date: "2024-12-08",
      startTime: "09:00",
      endTime: "13:00",
      hours: 4,
      description: "Completed comprehensive safety inspection of Platform A",
      status: "approved",
      isBillable: true,
      approvedBy: "John Anderson",
      approvedAt: "2024-12-09"
    },
    {
      id: "TE-002",
      projectId: "PRJ-002",
      projectName: "Pipeline Installation Phase 2",
      taskId: "TSK-002",
      taskName: "Equipment Calibration",
      date: "2024-12-08",
      startTime: "14:00",
      endTime: "17:30",
      hours: 3.5,
      description: "Calibrated drilling equipment sensors",
      status: "pending",
      isBillable: true
    },
    {
      id: "TE-003",
      projectId: "PRJ-003",
      projectName: "Equipment Maintenance Q4",
      taskId: "TSK-003",
      taskName: "Report Preparation",
      date: "2024-12-07",
      startTime: "10:00",
      endTime: "12:00",
      hours: 2,
      description: "Prepared weekly progress report",
      status: "approved",
      isBillable: false,
      approvedBy: "Sarah Wilson",
      approvedAt: "2024-12-08"
    }
  ]);

  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [currentTimer, setCurrentTimer] = useState({
    startTime: new Date(),
    elapsed: 0,
    projectId: "",
    taskId: ""
  });

  const [isAddEntryOpen, setIsAddEntryOpen] = useState(false);
  const [selectedWeek, setSelectedWeek] = useState(new Date());
  const [filterProject, setFilterProject] = useState("all");

  // New time entry form state
  const [newEntry, setNewEntry] = useState({
    projectId: "",
    taskId: "",
    date: new Date(),
    startTime: "",
    endTime: "",
    description: "",
    isBillable: true
  });

  // Calculate weekly stats
  const weeklyStats = {
    totalHours: timeEntries.reduce((sum, entry) => sum + entry.hours, 0),
    billableHours: timeEntries.filter(e => e.isBillable).reduce((sum, entry) => sum + entry.hours, 0),
    approvedHours: timeEntries.filter(e => e.status === "approved").reduce((sum, entry) => sum + entry.hours, 0),
    pendingHours: timeEntries.filter(e => e.status === "pending").reduce((sum, entry) => sum + entry.hours, 0)
  };

  const handleStartTimer = () => {
    setIsTimerRunning(true);
    setCurrentTimer({
      ...currentTimer,
      startTime: new Date(),
      elapsed: 0
    });
  };

  const handleStopTimer = () => {
    setIsTimerRunning(false);
    // Calculate hours and create time entry
    const hours = currentTimer.elapsed / 3600;
    console.log("Timer stopped, hours:", hours);
    // TODO: Create time entry from timer
  };

  const handleDeleteEntry = (id: string) => {
    setTimeEntries(timeEntries.filter(entry => entry.id !== id));
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <DashboardLayout userRole="worker">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Time Tracking</h1>
            <p className="text-muted-foreground">Log and manage your work hours</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              Export Timesheet
            </Button>
            <Button onClick={() => setIsAddEntryOpen(true)} className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add Entry
            </Button>
          </div>
        </div>

        {/* Timer Card */}
        <Card className="border-2 border-blue-200 bg-blue-50/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Timer className="h-5 w-5" />
              Time Tracker
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="flex-1 space-y-4">
                <div className="text-4xl font-bold font-mono">
                  {isTimerRunning ? formatTime(currentTimer.elapsed) : "00:00:00"}
                </div>
                {!isTimerRunning ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Select value={currentTimer.projectId} onValueChange={(value) => setCurrentTimer({...currentTimer, projectId: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select project" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="PRJ-001">Offshore Platform A Construction</SelectItem>
                        <SelectItem value="PRJ-002">Pipeline Installation Phase 2</SelectItem>
                        <SelectItem value="PRJ-003">Equipment Maintenance Q4</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={currentTimer.taskId} onValueChange={(value) => setCurrentTimer({...currentTimer, taskId: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select task" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="TSK-001">Safety Inspection</SelectItem>
                        <SelectItem value="TSK-002">Equipment Calibration</SelectItem>
                        <SelectItem value="TSK-003">Report Preparation</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Activity className="h-4 w-4" />
                    <span>Working on: Pipeline Installation - Equipment Calibration</span>
                  </div>
                )}
              </div>
              <div className="flex gap-2">
                {!isTimerRunning ? (
                  <Button 
                    onClick={handleStartTimer}
                    disabled={!currentTimer.projectId || !currentTimer.taskId}
                    className="flex items-center gap-2"
                  >
                    <Play className="h-4 w-4" />
                    Start
                  </Button>
                ) : (
                  <>
                    <Button variant="outline" className="flex items-center gap-2">
                      <Pause className="h-4 w-4" />
                      Pause
                    </Button>
                    <Button 
                      variant="destructive" 
                      onClick={handleStopTimer}
                      className="flex items-center gap-2"
                    >
                      <Stop className="h-4 w-4" />
                      Stop
                    </Button>
                  </>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Weekly Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Hours</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{weeklyStats.totalHours.toFixed(1)}</div>
              <p className="text-xs text-muted-foreground">This week</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Billable Hours</CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{weeklyStats.billableHours.toFixed(1)}</div>
              <p className="text-xs text-muted-foreground">
                {((weeklyStats.billableHours / weeklyStats.totalHours) * 100).toFixed(0)}% of total
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Approved</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{weeklyStats.approvedHours.toFixed(1)}</div>
              <p className="text-xs text-muted-foreground">Hours approved</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending</CardTitle>
              <AlertCircle className="h-4 w-4 text-yellow-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{weeklyStats.pendingHours.toFixed(1)}</div>
              <p className="text-xs text-muted-foreground">Awaiting approval</p>
            </CardContent>
          </Card>
        </div>

        {/* Time Entries */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Time Entries</CardTitle>
              <div className="flex gap-2">
                <Select value={filterProject} onValueChange={setFilterProject}>
                  <SelectTrigger className="w-[200px]">
                    <SelectValue placeholder="All projects" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Projects</SelectItem>
                    <SelectItem value="PRJ-001">Offshore Platform A</SelectItem>
                    <SelectItem value="PRJ-002">Pipeline Installation</SelectItem>
                    <SelectItem value="PRJ-003">Equipment Maintenance</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="outline" size="icon">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="list" className="w-full">
              <TabsList>
                <TabsTrigger value="list">List View</TabsTrigger>
                <TabsTrigger value="calendar">Calendar View</TabsTrigger>
                <TabsTrigger value="summary">Summary</TabsTrigger>
              </TabsList>

              {/* List View */}
              <TabsContent value="list" className="space-y-4 mt-6">
                <div className="space-y-3">
                  {timeEntries.map((entry) => (
                    <div key={entry.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition-colors">
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-3">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="font-medium">{entry.taskName}</p>
                            <p className="text-sm text-muted-foreground">{entry.projectName}</p>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <CalendarIcon className="h-3 w-3" />
                            <span>{new Date(entry.date).toLocaleDateString()}</span>
                          </div>
                          <span>{entry.startTime} - {entry.endTime}</span>
                          <span className="font-medium">{entry.hours} hours</span>
                          {entry.isBillable && (
                            <Badge variant="outline" className="text-xs">Billable</Badge>
                          )}
                        </div>
                        {entry.description && (
                          <p className="text-sm text-muted-foreground">{entry.description}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant={
                          entry.status === "approved" ? "default" :
                          entry.status === "pending" ? "secondary" : "destructive"
                        }>
                          {entry.status}
                        </Badge>
                        <div className="flex gap-1">
                          <Button variant="ghost" size="icon">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon"
                            onClick={() => handleDeleteEntry(entry.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              {/* Calendar View */}
              <TabsContent value="calendar" className="mt-6">
                <div className="grid grid-cols-7 gap-2">
                  {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                    <div key={day} className="text-center font-semibold text-sm py-2">
                      {day}
                    </div>
                  ))}
                  {Array.from({ length: 35 }, (_, i) => {
                    const dayNum = i - 5; // Adjust for start of month
                    const isCurrentMonth = dayNum > 0 && dayNum <= 31;
                    const hasEntry = isCurrentMonth && Math.random() > 0.7;
                    
                    return (
                      <div
                        key={i}
                        className={cn(
                          "aspect-square border rounded-lg p-2 text-sm",
                          isCurrentMonth ? "bg-white" : "bg-gray-50",
                          hasEntry && "border-blue-200 bg-blue-50"
                        )}
                      >
                        {isCurrentMonth && (
                          <>
                            <div className="font-medium">{dayNum}</div>
                            {hasEntry && (
                              <div className="text-xs text-blue-600 mt-1">
                                {(Math.random() * 8 + 2).toFixed(1)}h
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    );
                  })}
                </div>
              </TabsContent>

              {/* Summary View */}
              <TabsContent value="summary" className="space-y-6 mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Project Summary */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Hours by Project</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {[
                          { name: "Offshore Platform A", hours: 24, percentage: 50 },
                          { name: "Pipeline Installation", hours: 16, percentage: 33 },
                          { name: "Equipment Maintenance", hours: 8, percentage: 17 }
                        ].map((project) => (
                          <div key={project.name} className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>{project.name}</span>
                              <span className="font-medium">{project.hours}h</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-blue-600 h-2 rounded-full"
                                style={{ width: `${project.percentage}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Daily Average */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Daily Average</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div className="text-center">
                          <p className="text-3xl font-bold">8.2</p>
                          <p className="text-sm text-muted-foreground">Hours per day</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                          <div className="text-center">
                            <p className="text-xl font-semibold text-green-600">6.8</p>
                            <p className="text-xs text-muted-foreground">Billable avg</p>
                          </div>
                          <div className="text-center">
                            <p className="text-xl font-semibold text-gray-600">1.4</p>
                            <p className="text-xs text-muted-foreground">Non-billable avg</p>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Weekly Trend */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Weekly Trend</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"].map((day, index) => (
                        <div key={day} className="flex items-center justify-between">
                          <span className="text-sm w-24">{day}</span>
                          <div className="flex-1 mx-4">
                            <div className="w-full bg-gray-200 rounded-full h-4">
                              <div
                                className="bg-gradient-to-r from-blue-500 to-blue-600 h-4 rounded-full"
                                style={{ width: `${(index + 1) * 20}%` }}
                              />
                            </div>
                          </div>
                          <span className="text-sm font-medium w-12 text-right">
                            {((index + 1) * 1.6).toFixed(1)}h
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Add Time Entry Dialog */}
        <Dialog open={isAddEntryOpen} onOpenChange={setIsAddEntryOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Time Entry</DialogTitle>
              <DialogDescription>Log your work hours for a specific task</DialogDescription>
            </DialogHeader>

            <div className="space-y-4 mt-4">
              <div>
                <Label>Project</Label>
                <Select value={newEntry.projectId} onValueChange={(value) => setNewEntry({...newEntry, projectId: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select project" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PRJ-001">Offshore Platform A Construction</SelectItem>
                    <SelectItem value="PRJ-002">Pipeline Installation Phase 2</SelectItem>
                    <SelectItem value="PRJ-003">Equipment Maintenance Q4</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Task</Label>
                <Select value={newEntry.taskId} onValueChange={(value) => setNewEntry({...newEntry, taskId: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select task" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="TSK-001">Safety Inspection</SelectItem>
                    <SelectItem value="TSK-002">Equipment Calibration</SelectItem>
                    <SelectItem value="TSK-003">Report Preparation</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal",
                        !newEntry.date && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {newEntry.date ? format(newEntry.date, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={newEntry.date}
                      onSelect={(date) => date && setNewEntry({...newEntry, date})}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Start Time</Label>
                  <Input
                    type="time"
                    value={newEntry.startTime}
                    onChange={(e) => setNewEntry({...newEntry, startTime: e.target.value})}
                  />
                </div>
                <div>
                  <Label>End Time</Label>
                  <Input
                    type="time"
                    value={newEntry.endTime}
                    onChange={(e) => setNewEntry({...newEntry, endTime: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <Label>Description</Label>
                <Textarea
                  value={newEntry.description}
                  onChange={(e) => setNewEntry({...newEntry, description: e.target.value})}
                  placeholder="What did you work on?"
                  rows={3}
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="billable">Billable</Label>
                <input
                  type="checkbox"
                  id="billable"
                  checked={newEntry.isBillable}
                  onChange={(e) => setNewEntry({...newEntry, isBillable: e.target.checked})}
                  className="h-4 w-4"
                />
              </div>
            </div>

            <DialogFooter className="mt-6">
              <Button variant="outline" onClick={() => setIsAddEntryOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => {
                // TODO: Add time entry logic
                console.log("Adding time entry:", newEntry);
                setIsAddEntryOpen(false);
              }}>
                Add Entry
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}