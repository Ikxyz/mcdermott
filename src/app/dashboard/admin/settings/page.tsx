"use client";

import { useState } from "react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import {
  Settings,
  Shield,
  Bell,
  Users,
  Database,
  Mail,
  Globe,
  Lock,
  Save,
  AlertCircle,
  CheckCircle,
  RefreshCw,
  Key,
  Monitor,
  DollarSign,
  FileText,
  Activity
} from "lucide-react";

export default function AdminSettingsPage() {
  const [isSaving, setIsSaving] = useState(false);
  const [savedSection, setSavedSection] = useState<string | null>(null);

  // Settings state
  const [generalSettings, setGeneralSettings] = useState({
    platformName: "McDermott Investment Platform",
    companyName: "McDermott Oil & Gas",
    supportEmail: "support@mcdermott.com",
    adminEmail: "admin@mcdermott.com",
    timezone: "UTC-6",
    currency: "USD",
    dateFormat: "MM/DD/YYYY",
    maintenanceMode: false
  });

  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: true,
    sessionTimeout: 30,
    passwordExpiry: 90,
    minPasswordLength: 8,
    requireSpecialChars: true,
    maxLoginAttempts: 5,
    ipWhitelisting: false,
    auditLogging: true
  });

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    newInvestmentAlert: true,
    withdrawalRequestAlert: true,
    systemMaintenanceAlert: true,
    performanceReportAlert: false,
    securityAlertEmail: true,
    dailyDigest: false,
    weeklyReport: true
  });

  const [investmentSettings, setInvestmentSettings] = useState({
    minInvestmentAmount: 5000,
    maxInvestmentAmount: 1000000,
    withdrawalProcessingDays: 3,
    autoApproveThreshold: 10000,
    requireKYC: true,
    allowPartialWithdrawals: true,
    compoundingEnabled: true,
    referralProgram: false
  });

  const handleSave = (section: string) => {
    setIsSaving(true);
    // Simulate save operation
    setTimeout(() => {
      setIsSaving(false);
      setSavedSection(section);
      setTimeout(() => setSavedSection(null), 3000);
      console.log(`Saving ${section} settings...`);
    }, 1000);
  };

  return (
    <DashboardLayout userRole="admin">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">System Settings</h1>
          <p className="text-muted-foreground">Configure platform settings and preferences</p>
        </div>

        {/* Settings Tabs */}
        <Card>
          <CardContent className="p-6">
            <Tabs defaultValue="general" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="general">General</TabsTrigger>
                <TabsTrigger value="security">Security</TabsTrigger>
                <TabsTrigger value="notifications">Notifications</TabsTrigger>
                <TabsTrigger value="investments">Investments</TabsTrigger>
                <TabsTrigger value="system">System</TabsTrigger>
              </TabsList>

              {/* General Settings */}
              <TabsContent value="general" className="space-y-6 mt-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <Settings className="h-5 w-5 text-muted-foreground" />
                    <h3 className="text-lg font-semibold">General Settings</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="platformName">Platform Name</Label>
                      <Input
                        id="platformName"
                        value={generalSettings.platformName}
                        onChange={(e) => setGeneralSettings({...generalSettings, platformName: e.target.value})}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="companyName">Company Name</Label>
                      <Input
                        id="companyName"
                        value={generalSettings.companyName}
                        onChange={(e) => setGeneralSettings({...generalSettings, companyName: e.target.value})}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="supportEmail">Support Email</Label>
                      <Input
                        id="supportEmail"
                        type="email"
                        value={generalSettings.supportEmail}
                        onChange={(e) => setGeneralSettings({...generalSettings, supportEmail: e.target.value})}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="adminEmail">Admin Email</Label>
                      <Input
                        id="adminEmail"
                        type="email"
                        value={generalSettings.adminEmail}
                        onChange={(e) => setGeneralSettings({...generalSettings, adminEmail: e.target.value})}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="timezone">Timezone</Label>
                      <Select value={generalSettings.timezone} onValueChange={(value) => setGeneralSettings({...generalSettings, timezone: value})}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="UTC-8">Pacific Time (UTC-8)</SelectItem>
                          <SelectItem value="UTC-6">Central Time (UTC-6)</SelectItem>
                          <SelectItem value="UTC-5">Eastern Time (UTC-5)</SelectItem>
                          <SelectItem value="UTC">UTC</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="currency">Currency</Label>
                      <Select value={generalSettings.currency} onValueChange={(value) => setGeneralSettings({...generalSettings, currency: value})}>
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

                    <div className="space-y-2">
                      <Label htmlFor="dateFormat">Date Format</Label>
                      <Select value={generalSettings.dateFormat} onValueChange={(value) => setGeneralSettings({...generalSettings, dateFormat: value})}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                          <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                          <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="maintenanceMode">Maintenance Mode</Label>
                        <Switch
                          id="maintenanceMode"
                          checked={generalSettings.maintenanceMode}
                          onCheckedChange={(checked) => setGeneralSettings({...generalSettings, maintenanceMode: checked})}
                        />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Enable to prevent user access during maintenance
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-end pt-4">
                    <Button onClick={() => handleSave('general')} disabled={isSaving}>
                      {isSaving ? (
                        <>
                          <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        <>
                          <Save className="h-4 w-4 mr-2" />
                          Save Changes
                        </>
                      )}
                    </Button>
                  </div>

                  {savedSection === 'general' && (
                    <Alert className="border-green-200 bg-green-50">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <AlertTitle className="text-green-900">Success</AlertTitle>
                      <AlertDescription className="text-green-700">
                        General settings have been saved successfully.
                      </AlertDescription>
                    </Alert>
                  )}
                </div>
              </TabsContent>

              {/* Security Settings */}
              <TabsContent value="security" className="space-y-6 mt-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <Shield className="h-5 w-5 text-muted-foreground" />
                    <h3 className="text-lg font-semibold">Security Settings</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="twoFactorAuth">Two-Factor Authentication</Label>
                        <Switch
                          id="twoFactorAuth"
                          checked={securitySettings.twoFactorAuth}
                          onCheckedChange={(checked) => setSecuritySettings({...securitySettings, twoFactorAuth: checked})}
                        />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Require 2FA for all admin accounts
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="sessionTimeout">Session Timeout (minutes)</Label>
                      <Input
                        id="sessionTimeout"
                        type="number"
                        value={securitySettings.sessionTimeout}
                        onChange={(e) => setSecuritySettings({...securitySettings, sessionTimeout: parseInt(e.target.value)})}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="passwordExpiry">Password Expiry (days)</Label>
                      <Input
                        id="passwordExpiry"
                        type="number"
                        value={securitySettings.passwordExpiry}
                        onChange={(e) => setSecuritySettings({...securitySettings, passwordExpiry: parseInt(e.target.value)})}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="minPasswordLength">Minimum Password Length</Label>
                      <Input
                        id="minPasswordLength"
                        type="number"
                        value={securitySettings.minPasswordLength}
                        onChange={(e) => setSecuritySettings({...securitySettings, minPasswordLength: parseInt(e.target.value)})}
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="requireSpecialChars">Require Special Characters</Label>
                        <Switch
                          id="requireSpecialChars"
                          checked={securitySettings.requireSpecialChars}
                          onCheckedChange={(checked) => setSecuritySettings({...securitySettings, requireSpecialChars: checked})}
                        />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Passwords must contain special characters
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="maxLoginAttempts">Max Login Attempts</Label>
                      <Input
                        id="maxLoginAttempts"
                        type="number"
                        value={securitySettings.maxLoginAttempts}
                        onChange={(e) => setSecuritySettings({...securitySettings, maxLoginAttempts: parseInt(e.target.value)})}
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="ipWhitelisting">IP Whitelisting</Label>
                        <Switch
                          id="ipWhitelisting"
                          checked={securitySettings.ipWhitelisting}
                          onCheckedChange={(checked) => setSecuritySettings({...securitySettings, ipWhitelisting: checked})}
                        />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Restrict access to whitelisted IPs only
                      </p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="auditLogging">Audit Logging</Label>
                        <Switch
                          id="auditLogging"
                          checked={securitySettings.auditLogging}
                          onCheckedChange={(checked) => setSecuritySettings({...securitySettings, auditLogging: checked})}
                        />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Log all administrative actions
                      </p>
                    </div>
                  </div>

                  {/* Security Status */}
                  <Alert className="border-blue-200 bg-blue-50">
                    <Shield className="h-4 w-4 text-blue-600" />
                    <AlertTitle className="text-blue-900">Security Status</AlertTitle>
                    <AlertDescription className="text-blue-700">
                      Last security audit: November 15, 2024. All systems secure.
                    </AlertDescription>
                  </Alert>

                  <div className="flex justify-end pt-4">
                    <Button onClick={() => handleSave('security')} disabled={isSaving}>
                      {isSaving ? (
                        <>
                          <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        <>
                          <Save className="h-4 w-4 mr-2" />
                          Save Changes
                        </>
                      )}
                    </Button>
                  </div>

                  {savedSection === 'security' && (
                    <Alert className="border-green-200 bg-green-50">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <AlertTitle className="text-green-900">Success</AlertTitle>
                      <AlertDescription className="text-green-700">
                        Security settings have been saved successfully.
                      </AlertDescription>
                    </Alert>
                  )}
                </div>
              </TabsContent>

              {/* Notification Settings */}
              <TabsContent value="notifications" className="space-y-6 mt-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <Bell className="h-5 w-5 text-muted-foreground" />
                    <h3 className="text-lg font-semibold">Notification Settings</h3>
                  </div>

                  <div className="space-y-4">
                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">Email Notifications</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <Label htmlFor="emailNotifications">Enable Email Notifications</Label>
                            <p className="text-sm text-muted-foreground">Send email alerts for important events</p>
                          </div>
                          <Switch
                            id="emailNotifications"
                            checked={notificationSettings.emailNotifications}
                            onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, emailNotifications: checked})}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label htmlFor="newInvestmentAlert">New Investment Alerts</Label>
                            <p className="text-sm text-muted-foreground">Notify when new investments are made</p>
                          </div>
                          <Switch
                            id="newInvestmentAlert"
                            checked={notificationSettings.newInvestmentAlert}
                            onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, newInvestmentAlert: checked})}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label htmlFor="withdrawalRequestAlert">Withdrawal Request Alerts</Label>
                            <p className="text-sm text-muted-foreground">Notify when withdrawal requests are submitted</p>
                          </div>
                          <Switch
                            id="withdrawalRequestAlert"
                            checked={notificationSettings.withdrawalRequestAlert}
                            onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, withdrawalRequestAlert: checked})}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label htmlFor="systemMaintenanceAlert">System Maintenance Alerts</Label>
                            <p className="text-sm text-muted-foreground">Notify about scheduled maintenance</p>
                          </div>
                          <Switch
                            id="systemMaintenanceAlert"
                            checked={notificationSettings.systemMaintenanceAlert}
                            onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, systemMaintenanceAlert: checked})}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label htmlFor="securityAlertEmail">Security Alerts</Label>
                            <p className="text-sm text-muted-foreground">Notify about security events and breaches</p>
                          </div>
                          <Switch
                            id="securityAlertEmail"
                            checked={notificationSettings.securityAlertEmail}
                            onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, securityAlertEmail: checked})}
                          />
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="text-base">Report Settings</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <Label htmlFor="dailyDigest">Daily Digest</Label>
                            <p className="text-sm text-muted-foreground">Send daily summary of platform activity</p>
                          </div>
                          <Switch
                            id="dailyDigest"
                            checked={notificationSettings.dailyDigest}
                            onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, dailyDigest: checked})}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div>
                            <Label htmlFor="weeklyReport">Weekly Reports</Label>
                            <p className="text-sm text-muted-foreground">Send weekly performance reports</p>
                          </div>
                          <Switch
                            id="weeklyReport"
                            checked={notificationSettings.weeklyReport}
                            onCheckedChange={(checked) => setNotificationSettings({...notificationSettings, weeklyReport: checked})}
                          />
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="flex justify-end pt-4">
                    <Button onClick={() => handleSave('notifications')} disabled={isSaving}>
                      {isSaving ? (
                        <>
                          <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        <>
                          <Save className="h-4 w-4 mr-2" />
                          Save Changes
                        </>
                      )}
                    </Button>
                  </div>

                  {savedSection === 'notifications' && (
                    <Alert className="border-green-200 bg-green-50">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <AlertTitle className="text-green-900">Success</AlertTitle>
                      <AlertDescription className="text-green-700">
                        Notification settings have been saved successfully.
                      </AlertDescription>
                    </Alert>
                  )}
                </div>
              </TabsContent>

              {/* Investment Settings */}
              <TabsContent value="investments" className="space-y-6 mt-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <DollarSign className="h-5 w-5 text-muted-foreground" />
                    <h3 className="text-lg font-semibold">Investment Settings</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="minInvestmentAmount">Minimum Investment Amount ($)</Label>
                      <Input
                        id="minInvestmentAmount"
                        type="number"
                        value={investmentSettings.minInvestmentAmount}
                        onChange={(e) => setInvestmentSettings({...investmentSettings, minInvestmentAmount: parseInt(e.target.value)})}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="maxInvestmentAmount">Maximum Investment Amount ($)</Label>
                      <Input
                        id="maxInvestmentAmount"
                        type="number"
                        value={investmentSettings.maxInvestmentAmount}
                        onChange={(e) => setInvestmentSettings({...investmentSettings, maxInvestmentAmount: parseInt(e.target.value)})}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="withdrawalProcessingDays">Withdrawal Processing Days</Label>
                      <Input
                        id="withdrawalProcessingDays"
                        type="number"
                        value={investmentSettings.withdrawalProcessingDays}
                        onChange={(e) => setInvestmentSettings({...investmentSettings, withdrawalProcessingDays: parseInt(e.target.value)})}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="autoApproveThreshold">Auto-Approve Threshold ($)</Label>
                      <Input
                        id="autoApproveThreshold"
                        type="number"
                        value={investmentSettings.autoApproveThreshold}
                        onChange={(e) => setInvestmentSettings({...investmentSettings, autoApproveThreshold: parseInt(e.target.value)})}
                      />
                      <p className="text-sm text-muted-foreground">
                        Automatically approve withdrawals below this amount
                      </p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="requireKYC">Require KYC Verification</Label>
                        <Switch
                          id="requireKYC"
                          checked={investmentSettings.requireKYC}
                          onCheckedChange={(checked) => setInvestmentSettings({...investmentSettings, requireKYC: checked})}
                        />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Require identity verification for investors
                      </p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="allowPartialWithdrawals">Allow Partial Withdrawals</Label>
                        <Switch
                          id="allowPartialWithdrawals"
                          checked={investmentSettings.allowPartialWithdrawals}
                          onCheckedChange={(checked) => setInvestmentSettings({...investmentSettings, allowPartialWithdrawals: checked})}
                        />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Allow investors to withdraw partial amounts
                      </p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="compoundingEnabled">Enable Compounding</Label>
                        <Switch
                          id="compoundingEnabled"
                          checked={investmentSettings.compoundingEnabled}
                          onCheckedChange={(checked) => setInvestmentSettings({...investmentSettings, compoundingEnabled: checked})}
                        />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Allow automatic reinvestment of returns
                      </p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="referralProgram">Referral Program</Label>
                        <Switch
                          id="referralProgram"
                          checked={investmentSettings.referralProgram}
                          onCheckedChange={(checked) => setInvestmentSettings({...investmentSettings, referralProgram: checked})}
                        />
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Enable referral rewards for investors
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-end pt-4">
                    <Button onClick={() => handleSave('investments')} disabled={isSaving}>
                      {isSaving ? (
                        <>
                          <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        <>
                          <Save className="h-4 w-4 mr-2" />
                          Save Changes
                        </>
                      )}
                    </Button>
                  </div>

                  {savedSection === 'investments' && (
                    <Alert className="border-green-200 bg-green-50">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <AlertTitle className="text-green-900">Success</AlertTitle>
                      <AlertDescription className="text-green-700">
                        Investment settings have been saved successfully.
                      </AlertDescription>
                    </Alert>
                  )}
                </div>
              </TabsContent>

              {/* System Settings */}
              <TabsContent value="system" className="space-y-6 mt-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <Database className="h-5 w-5 text-muted-foreground" />
                    <h3 className="text-lg font-semibold">System Information</h3>
                  </div>

                  {/* System Status */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Card>
                      <CardContent className="pt-6">
                        <div className="text-center">
                          <Activity className="h-8 w-8 text-green-600 mx-auto mb-2" />
                          <p className="text-sm text-muted-foreground">System Status</p>
                          <p className="text-lg font-semibold text-green-600">Operational</p>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="pt-6">
                        <div className="text-center">
                          <Database className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                          <p className="text-sm text-muted-foreground">Database</p>
                          <p className="text-lg font-semibold">Connected</p>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="pt-6">
                        <div className="text-center">
                          <Monitor className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                          <p className="text-sm text-muted-foreground">Version</p>
                          <p className="text-lg font-semibold">v2.1.0</p>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="pt-6">
                        <div className="text-center">
                          <Users className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                          <p className="text-sm text-muted-foreground">Active Users</p>
                          <p className="text-lg font-semibold">247</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* System Actions */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">System Maintenance</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Button variant="outline" className="justify-start">
                          <Database className="h-4 w-4 mr-2" />
                          Backup Database
                        </Button>
                        <Button variant="outline" className="justify-start">
                          <RefreshCw className="h-4 w-4 mr-2" />
                          Clear Cache
                        </Button>
                        <Button variant="outline" className="justify-start">
                          <FileText className="h-4 w-4 mr-2" />
                          Export Logs
                        </Button>
                        <Button variant="outline" className="justify-start">
                          <Activity className="h-4 w-4 mr-2" />
                          Run Diagnostics
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* System Logs */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-base">Recent System Events</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {[
                          { event: "Database backup completed", time: "2 hours ago", type: "success" },
                          { event: "User authentication service updated", time: "5 hours ago", type: "info" },
                          { event: "Cache cleared successfully", time: "1 day ago", type: "success" },
                          { event: "Security patch applied", time: "2 days ago", type: "warning" },
                          { event: "System maintenance completed", time: "3 days ago", type: "success" }
                        ].map((log, index) => (
                          <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex items-center gap-3">
                              {log.type === 'success' && <CheckCircle className="h-4 w-4 text-green-600" />}
                              {log.type === 'warning' && <AlertCircle className="h-4 w-4 text-yellow-600" />}
                              {log.type === 'info' && <Activity className="h-4 w-4 text-blue-600" />}
                              <div>
                                <p className="text-sm font-medium">{log.event}</p>
                                <p className="text-xs text-muted-foreground">{log.time}</p>
                              </div>
                            </div>
                            <Badge variant={
                              log.type === 'success' ? 'default' :
                              log.type === 'warning' ? 'secondary' : 'outline'
                            }>
                              {log.type}
                            </Badge>
                          </div>
                        ))}
                      </div>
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