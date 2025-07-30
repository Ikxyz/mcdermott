"use client";

import { useState } from "react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Shield,
  Key,
  Bell,
  Settings,
  Eye,
  EyeOff,
  Save,
  Edit,
  Check,
  AlertTriangle,
  Globe,
  Smartphone,
  CreditCard,
  Download
} from "lucide-react";
import {
  currentInvestor,
  formatCurrency,
  formatDate
} from "@/lib/mock-data";

export default function ProfileSettingsPage() {
  const [isEditing, setIsEditing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  
  const [profileForm, setProfileForm] = useState({
    fullName: currentInvestor.fullName,
    email: currentInvestor.email,
    phone: currentInvestor.phone,
    address: currentInvestor.address,
    origin: currentInvestor.origin,
    bio: "Experienced investor focused on sustainable growth and long-term portfolio development.",
    timezone: "America/New_York",
    language: "English",
    currency: "USD"
  });

  const [securityForm, setSecurityForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    twoFactorEnabled: true,
    emailNotifications: true,
    smsNotifications: false,
    loginAlerts: true
  });

  const [notificationSettings, setNotificationSettings] = useState({
    investmentUpdates: true,
    performanceReports: true,
    withdrawalAlerts: true,
    marketNews: false,
    promotionalEmails: false,
    weeklyDigest: true,
    monthlyStatements: true,
    portfolioAlerts: true
  });

  const handleSaveProfile = async () => {
    setIsSaving(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      setIsEditing(false);
      alert("Profile updated successfully!");
    }, 2000);
  };

  const handleChangePassword = async () => {
    if (securityForm.newPassword !== securityForm.confirmPassword) {
      alert("Passwords don't match!");
      return;
    }
    
    setIsSaving(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      setSecurityForm({
        ...securityForm,
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
      });
      alert("Password changed successfully!");
    }, 2000);
  };

  const handleNotificationUpdate = (key: string, value: boolean) => {
    setNotificationSettings({
      ...notificationSettings,
      [key]: value
    });
    // Auto-save notification preferences
    setTimeout(() => {
      console.log("Notification preferences saved");
    }, 500);
  };

  return (
    <DashboardLayout userRole="investor">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Profile Settings</h1>
            <p className="text-slate-600 mt-1">Manage your account details and preferences</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 sm:mt-0">
            {isEditing ? (
              <>
                <Button 
                  variant="outline" 
                  onClick={() => setIsEditing(false)}
                  disabled={isSaving}
                >
                  Cancel
                </Button>
                <Button 
                  onClick={handleSaveProfile}
                  className="bg-blue-600 hover:bg-blue-700"
                  disabled={isSaving}
                >
                  {isSaving ? (
                    <>
                      <Save className="h-4 w-4 mr-2 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4 mr-2" />
                      Save Changes
                    </>
                  )}
                </Button>
              </>
            ) : (
              <Button 
                onClick={() => setIsEditing(true)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                <Edit className="h-4 w-4 mr-2" />
                Edit Profile
              </Button>
            )}
          </div>
        </div>

        {/* Profile Overview Card */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-6">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center">
                <User className="h-10 w-10 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-slate-900">{currentInvestor.fullName}</h2>
                <p className="text-slate-600">{currentInvestor.email}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    <Check className="h-3 w-3 mr-1" />
                    Active Investor
                  </Badge>
                  <span className="text-sm text-slate-600">
                    Member since {formatDate(currentInvestor.joinDate)}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-slate-600">Portfolio Value</p>
                <p className="text-2xl font-bold text-slate-900">{formatCurrency(currentInvestor.currentPortfolioValue)}</p>
                <p className="text-sm text-emerald-600">+{formatCurrency(currentInvestor.totalROI)} ROI</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Settings Tabs */}
        <Tabs defaultValue="personal" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-[800px]">
            <TabsTrigger value="personal">Personal Info</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="preferences">Preferences</TabsTrigger>
          </TabsList>

          <TabsContent value="personal">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <User className="h-5 w-5" />
                    <span>Personal Information</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <Label htmlFor="fullName">Full Name</Label>
                      <Input
                        id="fullName"
                        value={profileForm.fullName}
                        onChange={(e) => setProfileForm({...profileForm, fullName: e.target.value})}
                        disabled={!isEditing}
                        className={!isEditing ? "bg-slate-50" : ""}
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                        <Input
                          id="email"
                          type="email"
                          value={profileForm.email}
                          onChange={(e) => setProfileForm({...profileForm, email: e.target.value})}
                          disabled={!isEditing}
                          className={`pl-9 ${!isEditing ? "bg-slate-50" : ""}`}
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                        <Input
                          id="phone"
                          value={profileForm.phone}
                          onChange={(e) => setProfileForm({...profileForm, phone: e.target.value})}
                          disabled={!isEditing}
                          className={`pl-9 ${!isEditing ? "bg-slate-50" : ""}`}
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="origin">Location</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                        <Input
                          id="origin"
                          value={profileForm.origin}
                          onChange={(e) => setProfileForm({...profileForm, origin: e.target.value})}
                          disabled={!isEditing}
                          className={`pl-9 ${!isEditing ? "bg-slate-50" : ""}`}
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="address">Full Address</Label>
                      <Textarea
                        id="address"
                        value={profileForm.address}
                        onChange={(e) => setProfileForm({...profileForm, address: e.target.value})}
                        disabled={!isEditing}
                        className={!isEditing ? "bg-slate-50" : ""}
                        rows={3}
                      />
                    </div>

                    <div>
                      <Label htmlFor="bio">Bio</Label>
                      <Textarea
                        id="bio"
                        value={profileForm.bio}
                        onChange={(e) => setProfileForm({...profileForm, bio: e.target.value})}
                        disabled={!isEditing}
                        className={!isEditing ? "bg-slate-50" : ""}
                        rows={4}
                        placeholder="Tell us about yourself..."
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Account Statistics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <p className="text-2xl font-bold text-blue-600">{currentInvestor.activeInvestments}</p>
                      <p className="text-sm text-slate-600">Active Investments</p>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <p className="text-2xl font-bold text-green-600">{currentInvestor.completedInvestments}</p>
                      <p className="text-sm text-slate-600">Completed</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Total Invested</span>
                      <span className="font-medium">{formatCurrency(currentInvestor.totalInvested)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Current Value</span>
                      <span className="font-medium">{formatCurrency(currentInvestor.currentPortfolioValue)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Total ROI</span>
                      <span className="font-medium text-green-600">{formatCurrency(currentInvestor.totalROI)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Success Rate</span>
                      <span className="font-medium">100%</span>
                    </div>
                  </div>

                  <Alert>
                    <Shield className="h-4 w-4" />
                    <AlertDescription>
                      Your account is verified and secured with two-factor authentication.
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="security">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Key className="h-5 w-5" />
                    <span>Change Password</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="currentPassword">Current Password</Label>
                    <div className="relative">
                      <Key className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                      <Input
                        id="currentPassword"
                        type={showPassword ? "text" : "password"}
                        value={securityForm.currentPassword}
                        onChange={(e) => setSecurityForm({...securityForm, currentPassword: e.target.value})}
                        className="pl-9 pr-9"
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-0 top-0 h-full"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="newPassword">New Password</Label>
                    <Input
                      id="newPassword"
                      type="password"
                      value={securityForm.newPassword}
                      onChange={(e) => setSecurityForm({...securityForm, newPassword: e.target.value})}
                    />
                  </div>

                  <div>
                    <Label htmlFor="confirmPassword">Confirm New Password</Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      value={securityForm.confirmPassword}
                      onChange={(e) => setSecurityForm({...securityForm, confirmPassword: e.target.value})}
                    />
                  </div>

                  <Button onClick={handleChangePassword} className="w-full" disabled={isSaving}>
                    {isSaving ? "Updating..." : "Update Password"}
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Shield className="h-5 w-5" />
                    <span>Security Settings</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Two-Factor Authentication</p>
                      <p className="text-sm text-slate-600">Add an extra layer of security</p>
                    </div>
                    <Switch
                      checked={securityForm.twoFactorEnabled}
                      onCheckedChange={(value) => setSecurityForm({...securityForm, twoFactorEnabled: value})}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">Login Alerts</p>
                      <p className="text-sm text-slate-600">Get notified of new login attempts</p>
                    </div>
                    <Switch
                      checked={securityForm.loginAlerts}
                      onCheckedChange={(value) => setSecurityForm({...securityForm, loginAlerts: value})}
                    />
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-medium text-slate-900">Recent Login Activity</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 bg-green-50 rounded-lg">
                            <Smartphone className="h-4 w-4 text-green-600" />
                          </div>
                          <div>
                            <p className="font-medium text-slate-900">Current Session</p>
                            <p className="text-sm text-slate-600">Chrome on MacOS • New York</p>
                          </div>
                        </div>
                        <Badge variant="outline" className="bg-green-50 text-green-700">
                          Active
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 bg-blue-50 rounded-lg">
                            <Globe className="h-4 w-4 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium text-slate-900">Web Login</p>
                            <p className="text-sm text-slate-600">Safari on iPhone • 2 hours ago</p>
                          </div>
                        </div>
                        <span className="text-sm text-slate-600">Logged out</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Bell className="h-5 w-5" />
                  <span>Notification Preferences</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <h4 className="font-semibold text-slate-900">Investment Notifications</h4>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Investment Updates</p>
                        <p className="text-sm text-slate-600">New investments and status changes</p>
                      </div>
                      <Switch
                        checked={notificationSettings.investmentUpdates}
                        onCheckedChange={(value) => handleNotificationUpdate('investmentUpdates', value)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Performance Reports</p>
                        <p className="text-sm text-slate-600">Monthly portfolio performance</p>
                      </div>
                      <Switch
                        checked={notificationSettings.performanceReports}
                        onCheckedChange={(value) => handleNotificationUpdate('performanceReports', value)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Withdrawal Alerts</p>
                        <p className="text-sm text-slate-600">Withdrawal request updates</p>
                      </div>
                      <Switch
                        checked={notificationSettings.withdrawalAlerts}
                        onCheckedChange={(value) => handleNotificationUpdate('withdrawalAlerts', value)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Portfolio Alerts</p>
                        <p className="text-sm text-slate-600">Important portfolio changes</p>
                      </div>
                      <Switch
                        checked={notificationSettings.portfolioAlerts}
                        onCheckedChange={(value) => handleNotificationUpdate('portfolioAlerts', value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-6">
                    <h4 className="font-semibold text-slate-900">Marketing & Updates</h4>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Market News</p>
                        <p className="text-sm text-slate-600">Investment market updates</p>
                      </div>
                      <Switch
                        checked={notificationSettings.marketNews}
                        onCheckedChange={(value) => handleNotificationUpdate('marketNews', value)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Promotional Emails</p>
                        <p className="text-sm text-slate-600">Special offers and promotions</p>
                      </div>
                      <Switch
                        checked={notificationSettings.promotionalEmails}
                        onCheckedChange={(value) => handleNotificationUpdate('promotionalEmails', value)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Weekly Digest</p>
                        <p className="text-sm text-slate-600">Weekly summary of activities</p>
                      </div>
                      <Switch
                        checked={notificationSettings.weeklyDigest}
                        onCheckedChange={(value) => handleNotificationUpdate('weeklyDigest', value)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Monthly Statements</p>
                        <p className="text-sm text-slate-600">Automated monthly reports</p>
                      </div>
                      <Switch
                        checked={notificationSettings.monthlyStatements}
                        onCheckedChange={(value) => handleNotificationUpdate('monthlyStatements', value)}
                      />
                    </div>
                  </div>
                </div>

                <Alert>
                  <Bell className="h-4 w-4" />
                  <AlertDescription>
                    Notification preferences are saved automatically. You can change them anytime.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="preferences">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Settings className="h-5 w-5" />
                    <span>General Preferences</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label htmlFor="language">Language</Label>
                    <Select value={profileForm.language} onValueChange={(value) => setProfileForm({...profileForm, language: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="English">English</SelectItem>
                        <SelectItem value="Spanish">Spanish</SelectItem>
                        <SelectItem value="French">French</SelectItem>
                        <SelectItem value="German">German</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="timezone">Timezone</Label>
                    <Select value={profileForm.timezone} onValueChange={(value) => setProfileForm({...profileForm, timezone: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="America/New_York">Eastern Time (ET)</SelectItem>
                        <SelectItem value="America/Chicago">Central Time (CT)</SelectItem>
                        <SelectItem value="America/Denver">Mountain Time (MT)</SelectItem>
                        <SelectItem value="America/Los_Angeles">Pacific Time (PT)</SelectItem>
                        <SelectItem value="UTC">UTC</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="currency">Preferred Currency</Label>
                    <Select value={profileForm.currency} onValueChange={(value) => setProfileForm({...profileForm, currency: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="USD">USD - US Dollar</SelectItem>
                        <SelectItem value="EUR">EUR - Euro</SelectItem>
                        <SelectItem value="GBP">GBP - British Pound</SelectItem>
                        <SelectItem value="CAD">CAD - Canadian Dollar</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Account Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Alert>
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                      These actions are permanent and cannot be undone. Please proceed with caution.
                    </AlertDescription>
                  </Alert>

                  <div className="space-y-4">
                    <Button variant="outline" className="w-full justify-start">
                      <Download className="h-4 w-4 mr-2" />
                      Download My Data
                    </Button>

                    <Button variant="outline" className="w-full justify-start">
                      <CreditCard className="h-4 w-4 mr-2" />
                      Export Investment History
                    </Button>

                    <Button variant="outline" className="w-full justify-start text-red-600 border-red-200 hover:bg-red-50">
                      <AlertTriangle className="h-4 w-4 mr-2" />
                      Request Account Closure
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
} 