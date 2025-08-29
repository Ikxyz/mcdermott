"use client";

import Link from "next/link";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  BarChart3,
  DollarSign,
  Users,
  TrendingUp,
  FileText,
  Activity,
  ArrowRight
} from "lucide-react";
import { 
  mockInvestments, 
  mockInvestors,
  formatCurrency 
} from "@/lib/mock-data";

export default function ReportsPage() {
  const totalInvestmentVolume = mockInvestments.reduce((sum, inv) => sum + inv.amount, 0);
  const totalUsers = mockInvestors.length;
  const activeInvestments = mockInvestments.filter(inv => inv.status === "active").length;

  return (
    <DashboardLayout userRole="admin">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Reports & Analytics</h1>
            <p className="text-muted-foreground">Comprehensive financial and user analytics for the platform.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
                <DollarSign className="h-4 w-4 mr-2" />
                Total Investment Volume
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(totalInvestmentVolume)}</div>
              <p className="text-xs text-muted-foreground">Across all tiers</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
                <Users className="h-4 w-4 mr-2" />
                Total Users
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalUsers}</div>
              <p className="text-xs text-muted-foreground">Platform users</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
                <Activity className="h-4 w-4 mr-2" />
                Active Investments
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{activeInvestments}</div>
              <p className="text-xs text-muted-foreground">Currently active</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 className="h-5 w-5 text-blue-600" />
                <span>Investment Reports</span>
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Financial performance analytics, investment volumes, and ROI tracking across all tiers.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Key Metrics:</span>
                </div>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• Total investment volumes and ROI tracking</li>
                  <li>• Tier performance breakdown</li>
                  <li>• Recent investment activity</li>
                  <li>• Financial performance analytics</li>
                </ul>
              </div>
              <Link href="/dashboard/admin/reports/investments">
                <Button className="w-full">
                  View Investment Reports
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-green-600" />
                <span>User Analytics</span>
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                User growth metrics, engagement analytics, and platform adoption insights.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Key Metrics:</span>
                </div>
                <ul className="text-sm space-y-1 text-muted-foreground">
                  <li>• User growth and registration trends</li>
                  <li>• Engagement and activity metrics</li>
                  <li>• Investment participation rates</li>
                  <li>• User status distribution</li>
                </ul>
              </div>
              <Link href="/dashboard/admin/reports/users">
                <Button className="w-full" variant="outline">
                  View User Analytics
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5" />
              <span>Report Features</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto">
                  <BarChart3 className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="font-semibold">Financial Analytics</h3>
                <p className="text-sm text-muted-foreground">
                  Comprehensive investment performance and ROI tracking
                </p>
              </div>
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="font-semibold">Growth Metrics</h3>
                <p className="text-sm text-muted-foreground">
                  User growth trends and platform adoption insights
                </p>
              </div>
              <div className="text-center space-y-2">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto">
                  <Activity className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="font-semibold">Real-time Data</h3>
                <p className="text-sm text-muted-foreground">
                  Live updates and current platform statistics
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}