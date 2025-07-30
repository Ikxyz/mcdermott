"use client";

import React, { useState } from "react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
     User,
     Mail,
     Phone,
     MapPin,
     Shield,
     Key,
     Camera,
     Edit,
     Save,
     X,
     Check,
     AlertCircle,
     Bell,
     Globe,
     CreditCard,
     FileText,
     Settings
} from "lucide-react";
import { currentInvestor } from "@/lib/mock-data";

export default function ProfileSettingsPage() {
     const [isEditing, setIsEditing] = useState(false);
     const [editedProfile, setEditedProfile] = useState({
          firstName: currentInvestor.firstName,
          lastName: currentInvestor.lastName,
          email: currentInvestor.email,
          phone: currentInvestor.phone,
          address: currentInvestor.address,
          origin: currentInvestor.origin
     });

     const [passwordData, setPasswordData] = useState({
          currentPassword: "",
          newPassword: "",
          confirmPassword: ""
     });

     const [notifications, setNotifications] = useState({
          emailInvestmentUpdates: true,
          emailWithdrawalAlerts: true,
          emailMarketingCommunications: false,
          smsWithdrawalAlerts: true,
          smsSecurityAlerts: true,
          pushNotifications: true
     });

     const formatCurrency = (amount: number) => {
          return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
     };

     const formatDate = (dateString: string) => {
          return new Date(dateString).toLocaleDateString('en-US', {
               year: 'numeric',
               month: 'long',
               day: 'numeric'
          });
     };

     const handleSaveProfile = () => {
          // Mock save - would integrate with backend
          alert("Profile updated successfully!");
          setIsEditing(false);
     };

     const handleCancelEdit = () => {
          setEditedProfile({
               firstName: currentInvestor.firstName,
               lastName: currentInvestor.lastName,
               email: currentInvestor.email,
               phone: currentInvestor.phone,
               address: currentInvestor.address,
               origin: currentInvestor.origin
          });
          setIsEditing(false);
     };

     const handlePasswordChange = () => {
          if (passwordData.newPassword !== passwordData.confirmPassword) {
               alert("New passwords don't match!");
               return;
          }
          alert("Password changed successfully!");
          setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
     };

     const handleNotificationChange = (key: string, value: boolean) => {
          setNotifications(prev => ({
               ...prev,
               [key]: value
          }));
     };

     return (
          <DashboardLayout userRole="investor">
               <div className="space-y-8">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                         <div>
                              <h1 className="text-3xl font-bold text-slate-900">Profile Settings</h1>
                              <p className="text-slate-600 mt-1">Manage your account information and preferences</p>
                         </div>
                         <Badge className="bg-green-100 text-green-800 mt-4 sm:mt-0">
                              <Check className="h-4 w-4 mr-1" />
                              Verified Account
                         </Badge>
                    </div>

                    {/* Profile Overview */}
                    <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-blue-100">
                         <CardContent className="p-6">
                              <div className="flex items-center space-x-6">
                                   <div className="relative">
                                        <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center">
                                             <User className="h-10 w-10 text-white" />
                                        </div>
                                        <Button size="sm" className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full p-0">
                                             <Camera className="h-4 w-4" />
                                        </Button>
                                   </div>
                                   <div className="flex-1">
                                        <h2 className="text-2xl font-bold text-slate-900">
                                             {currentInvestor.firstName} {currentInvestor.lastName}
                                        </h2>
                                        <p className="text-slate-600 mb-2">{currentInvestor.email}</p>
                                        <div className="flex items-center space-x-4 text-sm text-slate-600">
                                             <div className="flex items-center space-x-1">
                                                  <MapPin className="h-4 w-4" />
                                                  <span>{currentInvestor.origin}</span>
                                             </div>
                                             <div className="flex items-center space-x-1">
                                                  <Calendar className="h-4 w-4" />
                                                  <span>Member since {formatDate(currentInvestor.joinDate)}</span>
                                             </div>
                                        </div>
                                   </div>
                                   <div className="text-right">
                                        <p className="text-sm text-slate-600">Portfolio Value</p>
                                        <p className="text-2xl font-bold text-green-600">{formatCurrency(currentInvestor.currentBalance)}</p>
                                        <p className="text-sm text-slate-600">{currentInvestor.status === 'active' ? 'Active' : 'Inactive'} Status</p>
                                   </div>
                              </div>
                         </CardContent>
                    </Card>

                    {/* Settings Tabs */}
                    <Tabs defaultValue="personal" className="space-y-6">
                         <TabsList className="grid w-full grid-cols-5">
                              <TabsTrigger value="personal">Personal Info</TabsTrigger>
                              <TabsTrigger value="security">Security</TabsTrigger>
                              <TabsTrigger value="notifications">Notifications</TabsTrigger>
                              <TabsTrigger value="preferences">Preferences</TabsTrigger>
                              <TabsTrigger value="documents">Documents</TabsTrigger>
                         </TabsList>

                         {/* Personal Information Tab */}
                         <TabsContent value="personal" className="space-y-6">
                              <Card>
                                   <CardHeader>
                                        <div className="flex items-center justify-between">
                                             <CardTitle className="flex items-center space-x-2">
                                                  <User className="h-5 w-5" />
                                                  <span>Personal Information</span>
                                             </CardTitle>
                                             {!isEditing ? (
                                                  <Button variant="outline" onClick={() => setIsEditing(true)}>
                                                       <Edit className="h-4 w-4 mr-2" />
                                                       Edit Profile
                                                  </Button>
                                             ) : (
                                                  <div className="flex space-x-2">
                                                       <Button onClick={handleSaveProfile} size="sm">
                                                            <Save className="h-4 w-4 mr-2" />
                                                            Save
                                                       </Button>
                                                       <Button variant="outline" onClick={handleCancelEdit} size="sm">
                                                            <X className="h-4 w-4 mr-2" />
                                                            Cancel
                                                       </Button>
                                                  </div>
                                             )}
                                        </div>
                                   </CardHeader>
                                   <CardContent className="space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                             <div className="space-y-2">
                                                  <Label htmlFor="firstName">First Name</Label>
                                                  <Input
                                                       id="firstName"
                                                       value={editedProfile.firstName}
                                                       onChange={(e) => setEditedProfile(prev => ({ ...prev, firstName: e.target.value }))}
                                                       disabled={!isEditing}
                                                  />
                                             </div>
                                             <div className="space-y-2">
                                                  <Label htmlFor="lastName">Last Name</Label>
                                                  <Input
                                                       id="lastName"
                                                       value={editedProfile.lastName}
                                                       onChange={(e) => setEditedProfile(prev => ({ ...prev, lastName: e.target.value }))}
                                                       disabled={!isEditing}
                                                  />
                                             </div>
                                        </div>

                                        <div className="space-y-2">
                                             <Label htmlFor="email">Email Address</Label>
                                             <div className="relative">
                                                  <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                                  <Input
                                                       id="email"
                                                       type="email"
                                                       value={editedProfile.email}
                                                       onChange={(e) => setEditedProfile(prev => ({ ...prev, email: e.target.value }))}
                                                       disabled={!isEditing}
                                                       className="pl-10"
                                                  />
                                             </div>
                                        </div>

                                        <div className="space-y-2">
                                             <Label htmlFor="phone">Phone Number</Label>
                                             <div className="relative">
                                                  <Phone className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                                  <Input
                                                       id="phone"
                                                       value={editedProfile.phone}
                                                       onChange={(e) => setEditedProfile(prev => ({ ...prev, phone: e.target.value }))}
                                                       disabled={!isEditing}
                                                       className="pl-10"
                                                  />
                                             </div>
                                        </div>

                                        <div className="space-y-2">
                                             <Label htmlFor="address">Address</Label>
                                             <div className="relative">
                                                  <MapPin className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                                  <Textarea
                                                       id="address"
                                                       value={editedProfile.address}
                                                       onChange={(e) => setEditedProfile(prev => ({ ...prev, address: e.target.value }))}
                                                       disabled={!isEditing}
                                                       className="pl-10"
                                                       rows={2}
                                                  />
                                             </div>
                                        </div>

                                        <div className="space-y-2">
                                             <Label htmlFor="origin">Country/Origin</Label>
                                             <div className="relative">
                                                  <Globe className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                                  <Input
                                                       id="origin"
                                                       value={editedProfile.origin}
                                                       onChange={(e) => setEditedProfile(prev => ({ ...prev, origin: e.target.value }))}
                                                       disabled={!isEditing}
                                                       className="pl-10"
                                                  />
                                             </div>
                                        </div>
                                   </CardContent>
                              </Card>

                              {/* Account Statistics */}
                              <Card>
                                   <CardHeader>
                                        <CardTitle>Account Statistics</CardTitle>
                                   </CardHeader>
                                   <CardContent>
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                             <div className="text-center">
                                                  <p className="text-2xl font-bold text-blue-600">{formatCurrency(currentInvestor.totalInvested)}</p>
                                                  <p className="text-sm text-slate-600">Total Invested</p>
                                             </div>
                                             <div className="text-center">
                                                  <p className="text-2xl font-bold text-green-600">{formatCurrency(currentInvestor.totalROI)}</p>
                                                  <p className="text-sm text-slate-600">Total ROI Earned</p>
                                             </div>
                                             <div className="text-center">
                                                  <p className="text-2xl font-bold text-purple-600">
                                                       {Math.round(((currentInvestor.totalROI / currentInvestor.totalInvested) * 100) * 10) / 10}%
                                                  </p>
                                                  <p className="text-sm text-slate-600">Overall ROI Rate</p>
                                             </div>
                                        </div>
                                   </CardContent>
                              </Card>
                         </TabsContent>

                         {/* Security Tab */}
                         <TabsContent value="security" className="space-y-6">
                              <Card>
                                   <CardHeader>
                                        <CardTitle className="flex items-center space-x-2">
                                             <Shield className="h-5 w-5" />
                                             <span>Security Settings</span>
                                        </CardTitle>
                                   </CardHeader>
                                   <CardContent className="space-y-6">
                                        <Alert>
                                             <Shield className="h-4 w-4" />
                                             <AlertDescription>
                                                  Your account is secured with multi-factor authentication and encrypted data storage.
                                             </AlertDescription>
                                        </Alert>

                                        <div className="space-y-4">
                                             <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                                                  <div className="flex items-center space-x-3">
                                                       <Check className="h-5 w-5 text-green-600" />
                                                       <div>
                                                            <p className="font-medium">Email Verification</p>
                                                            <p className="text-sm text-slate-600">Your email is verified and secure</p>
                                                       </div>
                                                  </div>
                                                  <Badge className="bg-green-100 text-green-800">Verified</Badge>
                                             </div>

                                             <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                                                  <div className="flex items-center space-x-3">
                                                       <Check className="h-5 w-5 text-green-600" />
                                                       <div>
                                                            <p className="font-medium">Phone Verification</p>
                                                            <p className="text-sm text-slate-600">SMS alerts enabled for security</p>
                                                       </div>
                                                  </div>
                                                  <Badge className="bg-green-100 text-green-800">Active</Badge>
                                             </div>

                                             <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                                                  <div className="flex items-center space-x-3">
                                                       <AlertCircle className="h-5 w-5 text-yellow-600" />
                                                       <div>
                                                            <p className="font-medium">Two-Factor Authentication</p>
                                                            <p className="text-sm text-slate-600">Add extra security to your account</p>
                                                       </div>
                                                  </div>
                                                  <Button variant="outline" size="sm">
                                                       Enable 2FA
                                                  </Button>
                                             </div>
                                        </div>
                                   </CardContent>
                              </Card>

                              {/* Change Password */}
                              <Card>
                                   <CardHeader>
                                        <CardTitle className="flex items-center space-x-2">
                                             <Key className="h-5 w-5" />
                                             <span>Change Password</span>
                                        </CardTitle>
                                   </CardHeader>
                                   <CardContent className="space-y-4">
                                        <div className="space-y-2">
                                             <Label htmlFor="currentPassword">Current Password</Label>
                                             <Input
                                                  id="currentPassword"
                                                  type="password"
                                                  value={passwordData.currentPassword}
                                                  onChange={(e) => setPasswordData(prev => ({ ...prev, currentPassword: e.target.value }))}
                                                  placeholder="Enter current password"
                                             />
                                        </div>
                                        <div className="space-y-2">
                                             <Label htmlFor="newPassword">New Password</Label>
                                             <Input
                                                  id="newPassword"
                                                  type="password"
                                                  value={passwordData.newPassword}
                                                  onChange={(e) => setPasswordData(prev => ({ ...prev, newPassword: e.target.value }))}
                                                  placeholder="Enter new password"
                                             />
                                        </div>
                                        <div className="space-y-2">
                                             <Label htmlFor="confirmPassword">Confirm New Password</Label>
                                             <Input
                                                  id="confirmPassword"
                                                  type="password"
                                                  value={passwordData.confirmPassword}
                                                  onChange={(e) => setPasswordData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                                                  placeholder="Confirm new password"
                                             />
                                        </div>
                                        <Button onClick={handlePasswordChange} className="w-full">
                                             Update Password
                                        </Button>
                                   </CardContent>
                              </Card>
                         </TabsContent>

                         {/* Notifications Tab */}
                         <TabsContent value="notifications" className="space-y-6">
                              <Card>
                                   <CardHeader>
                                        <CardTitle className="flex items-center space-x-2">
                                             <Bell className="h-5 w-5" />
                                             <span>Notification Preferences</span>
                                        </CardTitle>
                                   </CardHeader>
                                   <CardContent className="space-y-6">
                                        <div className="space-y-4">
                                             <div>
                                                  <h3 className="font-medium mb-4">Email Notifications</h3>
                                                  <div className="space-y-3">
                                                       <div className="flex items-center justify-between">
                                                            <div>
                                                                 <p className="font-medium">Investment Updates</p>
                                                                 <p className="text-sm text-slate-600">ROI updates, maturity alerts, and performance reports</p>
                                                            </div>
                                                            <Button
                                                                 variant={notifications.emailInvestmentUpdates ? "default" : "outline"}
                                                                 size="sm"
                                                                 onClick={() => handleNotificationChange('emailInvestmentUpdates', !notifications.emailInvestmentUpdates)}
                                                            >
                                                                 {notifications.emailInvestmentUpdates ? 'On' : 'Off'}
                                                            </Button>
                                                       </div>
                                                       <div className="flex items-center justify-between">
                                                            <div>
                                                                 <p className="font-medium">Withdrawal Alerts</p>
                                                                 <p className="text-sm text-slate-600">Status updates on withdrawal requests</p>
                                                            </div>
                                                            <Button
                                                                 variant={notifications.emailWithdrawalAlerts ? "default" : "outline"}
                                                                 size="sm"
                                                                 onClick={() => handleNotificationChange('emailWithdrawalAlerts', !notifications.emailWithdrawalAlerts)}
                                                            >
                                                                 {notifications.emailWithdrawalAlerts ? 'On' : 'Off'}
                                                            </Button>
                                                       </div>
                                                       <div className="flex items-center justify-between">
                                                            <div>
                                                                 <p className="font-medium">Marketing Communications</p>
                                                                 <p className="text-sm text-slate-600">New investment opportunities and platform updates</p>
                                                            </div>
                                                            <Button
                                                                 variant={notifications.emailMarketingCommunications ? "default" : "outline"}
                                                                 size="sm"
                                                                 onClick={() => handleNotificationChange('emailMarketingCommunications', !notifications.emailMarketingCommunications)}
                                                            >
                                                                 {notifications.emailMarketingCommunications ? 'On' : 'Off'}
                                                            </Button>
                                                       </div>
                                                  </div>
                                             </div>

                                             <div>
                                                  <h3 className="font-medium mb-4">SMS Notifications</h3>
                                                  <div className="space-y-3">
                                                       <div className="flex items-center justify-between">
                                                            <div>
                                                                 <p className="font-medium">Withdrawal Alerts</p>
                                                                 <p className="text-sm text-slate-600">Instant SMS for withdrawal status changes</p>
                                                            </div>
                                                            <Button
                                                                 variant={notifications.smsWithdrawalAlerts ? "default" : "outline"}
                                                                 size="sm"
                                                                 onClick={() => handleNotificationChange('smsWithdrawalAlerts', !notifications.smsWithdrawalAlerts)}
                                                            >
                                                                 {notifications.smsWithdrawalAlerts ? 'On' : 'Off'}
                                                            </Button>
                                                       </div>
                                                       <div className="flex items-center justify-between">
                                                            <div>
                                                                 <p className="font-medium">Security Alerts</p>
                                                                 <p className="text-sm text-slate-600">Login attempts and security notifications</p>
                                                            </div>
                                                            <Button
                                                                 variant={notifications.smsSecurityAlerts ? "default" : "outline"}
                                                                 size="sm"
                                                                 onClick={() => handleNotificationChange('smsSecurityAlerts', !notifications.smsSecurityAlerts)}
                                                            >
                                                                 {notifications.smsSecurityAlerts ? 'On' : 'Off'}
                                                            </Button>
                                                       </div>
                                                  </div>
                                             </div>

                                             <div>
                                                  <h3 className="font-medium mb-4">Push Notifications</h3>
                                                  <div className="space-y-3">
                                                       <div className="flex items-center justify-between">
                                                            <div>
                                                                 <p className="font-medium">Browser Notifications</p>
                                                                 <p className="text-sm text-slate-600">Real-time alerts in your web browser</p>
                                                            </div>
                                                            <Button
                                                                 variant={notifications.pushNotifications ? "default" : "outline"}
                                                                 size="sm"
                                                                 onClick={() => handleNotificationChange('pushNotifications', !notifications.pushNotifications)}
                                                            >
                                                                 {notifications.pushNotifications ? 'On' : 'Off'}
                                                            </Button>
                                                       </div>
                                                  </div>
                                             </div>
                                        </div>
                                   </CardContent>
                              </Card>
                         </TabsContent>

                         {/* Preferences Tab */}
                         <TabsContent value="preferences" className="space-y-6">
                              <Card>
                                   <CardHeader>
                                        <CardTitle className="flex items-center space-x-2">
                                             <Settings className="h-5 w-5" />
                                             <span>Platform Preferences</span>
                                        </CardTitle>
                                   </CardHeader>
                                   <CardContent className="space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                             <div className="space-y-2">
                                                  <Label>Currency Display</Label>
                                                  <select className="w-full p-2 border border-slate-300 rounded-md">
                                                       <option value="USD">USD ($)</option>
                                                       <option value="EUR">EUR (€)</option>
                                                       <option value="GBP">GBP (£)</option>
                                                  </select>
                                             </div>
                                             <div className="space-y-2">
                                                  <Label>Date Format</Label>
                                                  <select className="w-full p-2 border border-slate-300 rounded-md">
                                                       <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                                                       <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                                                       <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                                                  </select>
                                             </div>
                                             <div className="space-y-2">
                                                  <Label>Time Zone</Label>
                                                  <select className="w-full p-2 border border-slate-300 rounded-md">
                                                       <option value="EST">Eastern Time (EST)</option>
                                                       <option value="CST">Central Time (CST)</option>
                                                       <option value="PST">Pacific Time (PST)</option>
                                                       <option value="UTC">UTC</option>
                                                  </select>
                                             </div>
                                             <div className="space-y-2">
                                                  <Label>Dashboard Theme</Label>
                                                  <select className="w-full p-2 border border-slate-300 rounded-md">
                                                       <option value="light">Light Mode</option>
                                                       <option value="dark">Dark Mode</option>
                                                       <option value="auto">Auto (System)</option>
                                                  </select>
                                             </div>
                                        </div>
                                   </CardContent>
                              </Card>
                         </TabsContent>

                         {/* Documents Tab */}
                         <TabsContent value="documents" className="space-y-6">
                              <Card>
                                   <CardHeader>
                                        <CardTitle className="flex items-center space-x-2">
                                             <FileText className="h-5 w-5" />
                                             <span>Identity Documents</span>
                                        </CardTitle>
                                   </CardHeader>
                                   <CardContent className="space-y-4">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                             <div className="p-4 border-2 border-dashed border-slate-300 rounded-lg text-center">
                                                  <FileText className="h-12 w-12 text-slate-400 mx-auto mb-2" />
                                                  <p className="font-medium">ID Card (Front)</p>
                                                  <p className="text-sm text-slate-600 mb-3">Upload front side of your ID</p>
                                                  <Button variant="outline" size="sm">
                                                       <Camera className="h-4 w-4 mr-2" />
                                                       Upload
                                                  </Button>
                                             </div>
                                             <div className="p-4 border-2 border-dashed border-slate-300 rounded-lg text-center">
                                                  <FileText className="h-12 w-12 text-slate-400 mx-auto mb-2" />
                                                  <p className="font-medium">ID Card (Back)</p>
                                                  <p className="text-sm text-slate-600 mb-3">Upload back side of your ID</p>
                                                  <Button variant="outline" size="sm">
                                                       <Camera className="h-4 w-4 mr-2" />
                                                       Upload
                                                  </Button>
                                             </div>
                                        </div>
                                        <Alert>
                                             <AlertCircle className="h-4 w-4" />
                                             <AlertDescription>
                                                  Identity verification is required for withdrawals above $10,000. All documents are encrypted and stored securely.
                                             </AlertDescription>
                                        </Alert>
                                   </CardContent>
                              </Card>
                         </TabsContent>
                    </Tabs>
               </div>
          </DashboardLayout>
     );
}