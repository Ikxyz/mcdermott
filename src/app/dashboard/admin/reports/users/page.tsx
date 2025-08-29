"use client";

import { useMemo } from "react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { 
  Users,
  UserPlus,
  Activity,
  TrendingUp,
  PieChart,
  Calendar
} from "lucide-react";
import { 
  mockInvestors, 
  mockWorkers,
  mockInvestments,
  formatCurrency, 
  formatDate
} from "@/lib/mock-data";

export default function UserAnalyticsPage() {
  const analyticsData = useMemo(() => {
    const totalInvestors = mockInvestors.length;
    const totalWorkers = mockWorkers.length;
    const totalUsers = totalInvestors + totalWorkers;
    
    const activeInvestors = mockInvestors.filter(inv => inv.status === "active").length;
    const activeWorkers = mockWorkers.filter(worker => worker.status === "active").length;
    
    const investorsWithActiveInvestments = new Set(
      mockInvestments.filter(inv => inv.status === "active").map(inv => inv.investorId)
    ).size;

    const totalInvestmentValue = mockInvestors.reduce((sum, inv) => sum + inv.totalInvested, 0);
    const totalROIValue = mockInvestors.reduce((sum, inv) => sum + inv.totalROI, 0);
    
    const avgInvestmentPerUser = totalInvestmentValue / totalInvestors;

    const monthlyGrowth = mockInvestors.reduce((acc, investor) => {
      const monthYear = new Date(investor.joinDate).toLocaleString('default', { 
        month: 'short', 
        year: 'numeric' 
      });
      acc[monthYear] = (acc[monthYear] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const sortedMonths = Object.entries(monthlyGrowth).sort(([a], [b]) => 
      new Date(a).getTime() - new Date(b).getTime()
    );

    const recentJoins = [...mockInvestors, ...mockWorkers]
      .sort((a, b) => new Date(b.joinDate).getTime() - new Date(a.joinDate).getTime())
      .slice(0, 10);

    return {
      totalUsers,
      totalInvestors,
      totalWorkers,
      activeInvestors,
      activeWorkers,
      investorsWithActiveInvestments,
      totalInvestmentValue,
      totalROIValue,
      avgInvestmentPerUser,
      monthlyGrowth: sortedMonths,
      recentJoins
    };
  }, []);

  return (
    <DashboardLayout userRole="admin">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">User Analytics</h1>
            <p className="text-muted-foreground">User growth metrics and engagement analytics.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
                <Users className="h-4 w-4 mr-2" />
                Total Users
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{analyticsData.totalUsers}</div>
              <p className="text-xs text-muted-foreground">
                {analyticsData.totalInvestors} investors, {analyticsData.totalWorkers} workers
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
                <Activity className="h-4 w-4 mr-2" />
                Active Users
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {analyticsData.activeInvestors + analyticsData.activeWorkers}
              </div>
              <p className="text-xs text-muted-foreground">
                {analyticsData.activeInvestors} investors, {analyticsData.activeWorkers} workers
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
                <TrendingUp className="h-4 w-4 mr-2" />
                Engaged Investors
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">
                {analyticsData.investorsWithActiveInvestments}
              </div>
              <p className="text-xs text-muted-foreground">With active investments</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
                <PieChart className="h-4 w-4 mr-2" />
                Total Investment Value
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(analyticsData.totalInvestmentValue)}</div>
              <p className="text-xs text-muted-foreground">Across all investors</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
                <TrendingUp className="h-4 w-4 mr-2" />
                Total ROI Generated
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {formatCurrency(analyticsData.totalROIValue)}
              </div>
              <p className="text-xs text-muted-foreground">For all investors</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
                <UserPlus className="h-4 w-4 mr-2" />
                Avg Investment per User
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(analyticsData.avgInvestmentPerUser)}</div>
              <p className="text-xs text-muted-foreground">Per investor</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5" />
              <span>User Growth by Month</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Month</TableHead>
                  <TableHead>New Investors</TableHead>
                  <TableHead>Growth Rate</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {analyticsData.monthlyGrowth.map(([month, count], index) => {
                  const prevCount = index > 0 ? analyticsData.monthlyGrowth[index - 1][1] : 0;
                  const growthRate = prevCount > 0 ? ((count - prevCount) / prevCount * 100) : 0;
                  
                  return (
                    <TableRow key={month}>
                      <TableCell className="font-medium">{month}</TableCell>
                      <TableCell>{count}</TableCell>
                      <TableCell>
                        <span className={`font-medium ${growthRate > 0 ? 'text-green-600' : growthRate < 0 ? 'text-red-600' : 'text-muted-foreground'}`}>
                          {growthRate > 0 ? '+' : ''}{growthRate.toFixed(1)}%
                        </span>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <UserPlus className="h-5 w-5" />
              <span>Recent User Registrations</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Join Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Investment Value</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {analyticsData.recentJoins.map((user) => {
                  const isInvestor = 'totalInvested' in user;
                  return (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">
                        {user.firstName} {user.lastName}
                      </TableCell>
                      <TableCell>
                        <Badge variant={isInvestor ? "default" : "secondary"}>
                          {isInvestor ? "Investor" : "Worker"}
                        </Badge>
                      </TableCell>
                      <TableCell>{formatDate(user.joinDate)}</TableCell>
                      <TableCell>
                        <Badge variant={user.status === "active" ? "default" : "secondary"}>
                          {user.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {isInvestor ? formatCurrency((user as any).totalInvested) : "-"}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}