"use client";

import { useState } from "react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Edit,
  Save,
  X,
  Briefcase,
  Award,
  Clock,
  CheckCircle
} from "lucide-react";
import { mockWorkers } from "@/lib/mock-data";

export default function WorkerProfilePage() {
  // Using first worker from mock data for demonstration
  const [worker, setWorker] = useState(mockWorkers[0]);
  const [isEditing, setIsEditing] = useState(false);
  const [editedWorker, setEditedWorker] = useState(worker);

  const handleSave = () => {
    setWorker(editedWorker);
    setIsEditing(false);
    // TODO: In production, this would save to database
    console.log("Saving worker profile:", editedWorker);
  };

  const handleCancel = () => {
    setEditedWorker(worker);
    setIsEditing(false);
  };

  const handleInputChange = (field: string, value: string) => {
    setEditedWorker(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <DashboardLayout userRole="worker">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">My Profile</h1>
            <p className="text-muted-foreground">Manage your personal information and work details</p>
          </div>
          <div className="flex gap-2">
            {isEditing ? (
              <>
                <Button onClick={handleSave} className="flex items-center gap-2">
                  <Save className="h-4 w-4" />
                  Save Changes
                </Button>
                <Button variant="outline" onClick={handleCancel} className="flex items-center gap-2">
                  <X className="h-4 w-4" />
                  Cancel
                </Button>
              </>
            ) : (
              <Button onClick={() => setIsEditing(true)} className="flex items-center gap-2">
                <Edit className="h-4 w-4" />
                Edit Profile
              </Button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Overview Card */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Profile Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col items-center space-y-4">
                <Avatar className="h-24 w-24">
                  <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${worker.firstName} ${worker.lastName}`} />
                  <AvatarFallback>{worker.firstName[0]}{worker.lastName[0]}</AvatarFallback>
                </Avatar>
                <div className="text-center">
                  <h3 className="text-xl font-semibold">{worker.firstName} {worker.lastName}</h3>
                  <p className="text-sm text-muted-foreground">@{worker.username}</p>
                  <Badge className="mt-2" variant={worker.status === "active" ? "default" : "secondary"}>
                    {worker.status}
                  </Badge>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>{worker.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>{worker.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>{worker.origin}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span>Joined {new Date(worker.joinDate).toLocaleDateString()}</span>
                </div>
              </div>

              {/* Work Stats */}
              <div className="pt-4 border-t space-y-3">
                <h4 className="font-semibold text-sm">Work Statistics</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div className="text-center p-3 bg-slate-50 rounded-lg">
                    <p className="text-2xl font-bold text-blue-600">156</p>
                    <p className="text-xs text-muted-foreground">Tasks Completed</p>
                  </div>
                  <div className="text-center p-3 bg-slate-50 rounded-lg">
                    <p className="text-2xl font-bold text-green-600">98%</p>
                    <p className="text-xs text-muted-foreground">Completion Rate</p>
                  </div>
                  <div className="text-center p-3 bg-slate-50 rounded-lg">
                    <p className="text-2xl font-bold text-purple-600">4.8</p>
                    <p className="text-xs text-muted-foreground">Performance Rating</p>
                  </div>
                  <div className="text-center p-3 bg-slate-50 rounded-lg">
                    <p className="text-2xl font-bold text-orange-600">1,240</p>
                    <p className="text-xs text-muted-foreground">Hours Logged</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Detailed Information */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Detailed Information</CardTitle>
              <CardDescription>Your personal and professional details</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="personal" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="personal">Personal Info</TabsTrigger>
                  <TabsTrigger value="work">Work Details</TabsTrigger>
                  <TabsTrigger value="skills">Skills & Certifications</TabsTrigger>
                </TabsList>

                <TabsContent value="personal" className="space-y-4 mt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input
                        id="firstName"
                        value={editedWorker.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        id="lastName"
                        value={editedWorker.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={editedWorker.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        value={editedWorker.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="username">Username</Label>
                      <Input
                        id="username"
                        value={editedWorker.username}
                        onChange={(e) => handleInputChange('username', e.target.value)}
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="origin">Location</Label>
                      <Input
                        id="origin"
                        value={editedWorker.origin}
                        onChange={(e) => handleInputChange('origin', e.target.value)}
                        disabled={!isEditing}
                      />
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="work" className="space-y-4 mt-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="contractInfo">Contract Information</Label>
                      <Textarea
                        id="contractInfo"
                        value={editedWorker.contractInfo}
                        onChange={(e) => handleInputChange('contractInfo', e.target.value)}
                        disabled={!isEditing}
                        rows={4}
                        className="resize-none"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Department</Label>
                        <Input value="Offshore Operations" disabled />
                      </div>
                      <div className="space-y-2">
                        <Label>Position</Label>
                        <Input value="Senior Technician" disabled />
                      </div>
                      <div className="space-y-2">
                        <Label>Employee ID</Label>
                        <Input value={worker.id} disabled />
                      </div>
                      <div className="space-y-2">
                        <Label>Join Date</Label>
                        <Input value={worker.joinDate} disabled />
                      </div>
                    </div>

                    {/* Current Projects */}
                    <div className="space-y-2">
                      <Label>Current Projects</Label>
                      <div className="space-y-2">
                        {["Offshore Platform A", "Pipeline Installation B", "Maintenance Project C"].map((project, index) => (
                          <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex items-center gap-3">
                              <Briefcase className="h-4 w-4 text-muted-foreground" />
                              <span className="font-medium">{project}</span>
                            </div>
                            <Badge variant="outline">Active</Badge>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="skills" className="space-y-4 mt-6">
                  <div className="space-y-4">
                    {/* Skills */}
                    <div className="space-y-2">
                      <Label>Technical Skills</Label>
                      <div className="flex flex-wrap gap-2">
                        {["Welding", "Equipment Operation", "Safety Protocols", "Quality Control", "Maintenance", "Troubleshooting"].map((skill) => (
                          <Badge key={skill} variant="secondary">{skill}</Badge>
                        ))}
                      </div>
                    </div>

                    {/* Certifications */}
                    <div className="space-y-2">
                      <Label>Certifications</Label>
                      <div className="space-y-3">
                        {[
                          { name: "BOSIET - Basic Offshore Safety", date: "2023-06-15", status: "Valid" },
                          { name: "H2S Safety Training", date: "2023-08-20", status: "Valid" },
                          { name: "Crane Operations License", date: "2022-12-10", status: "Renewal Due" }
                        ].map((cert, index) => (
                          <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex items-center gap-3">
                              <Award className="h-4 w-4 text-muted-foreground" />
                              <div>
                                <p className="font-medium">{cert.name}</p>
                                <p className="text-xs text-muted-foreground">Issued: {cert.date}</p>
                              </div>
                            </div>
                            <Badge variant={cert.status === "Valid" ? "default" : "destructive"}>
                              {cert.status}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Training History */}
                    <div className="space-y-2">
                      <Label>Recent Training</Label>
                      <div className="space-y-2">
                        {[
                          { title: "Advanced Safety Procedures", date: "2024-01-15", hours: 16 },
                          { title: "Equipment Maintenance Workshop", date: "2024-02-20", hours: 8 },
                          { title: "Emergency Response Training", date: "2024-03-10", hours: 12 }
                        ].map((training, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                            <div>
                              <p className="font-medium text-sm">{training.title}</p>
                              <p className="text-xs text-muted-foreground">{training.date}</p>
                            </div>
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              <span>{training.hours}h</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}