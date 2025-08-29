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
  BarChart3,
  DollarSign,
  TrendingUp,
  Users,
  PieChart,
  Activity
} from "lucide-react";
import { 
  mockInvestments, 
  investmentTiers, 
  mockInvestors,
  formatCurrency, 
  formatDate,
  getInvestmentStatus,
  calculateROI,
  Investment 
} from "@/lib/mock-data";

export default function InvestmentReportsPage() {
  const reportData = useMemo(() => {
    const totalInvestmentVolume = mockInvestments.reduce((sum, inv) => sum + inv.amount, 0);
    const totalROIGenerated = mockInvestments.reduce((sum, inv) => {
      if (inv.status === "completed" && inv.actualReturn) {
        return sum + (inv.actualReturn - inv.amount);
      }
      if (inv.status === "active") {
        return sum + calculateROI(inv);
      }
      return sum;
    }, 0);
    
    const activeInvestments = mockInvestments.filter(inv => inv.status === "active").length;
    const completedInvestments = mockInvestments.filter(inv => inv.status === "completed").length;
    const averageInvestment = totalInvestmentVolume / mockInvestments.length;
    
    const uniqueInvestors = new Set(mockInvestments.map(inv => inv.investorId)).size;

    const tierBreakdown = investmentTiers.map(tier => {
      const tierInvestments = mockInvestments.filter(inv => inv.tier === tier.tier);
      const tierVolume = tierInvestments.reduce((sum, inv) => sum + inv.amount, 0);
      return {
        tier: tier.tier,
        range: tier.range,
        roi: tier.roi,
        investmentCount: tierInvestments.length,
        totalVolume: tierVolume,
        isActive: tier.isActive
      };
    });

    return {
      totalInvestmentVolume,
      totalROIGenerated,
      activeInvestments,
      completedInvestments,
      averageInvestment,
      uniqueInvestors,
      tierBreakdown
    };
  }, []);

  return (
    <DashboardLayout userRole="admin">
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Investment Reports</h1>
            <p className="text-muted-foreground">Financial performance and investment volume analytics.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
                <DollarSign className="h-4 w-4 mr-2" />
                Total Investment Volume
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(reportData.totalInvestmentVolume)}</div>
              <p className="text-xs text-muted-foreground">Across all tiers</p>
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
              <div className="text-2xl font-bold text-green-600">{formatCurrency(reportData.totalROIGenerated)}</div>
              <p className="text-xs text-muted-foreground">Returns generated</p>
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
              <div className="text-2xl font-bold text-blue-600">{reportData.activeInvestments}</div>
              <p className="text-xs text-muted-foreground">{reportData.completedInvestments} completed</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
                <PieChart className="h-4 w-4 mr-2" />
                Average Investment
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(reportData.averageInvestment)}</div>
              <p className="text-xs text-muted-foreground">Per investment</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
                <Users className="h-4 w-4 mr-2" />
                Active Investors
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{reportData.uniqueInvestors}</div>
              <p className="text-xs text-muted-foreground">With investments</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center">
                <BarChart3 className="h-4 w-4 mr-2" />
                Total Investments
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockInvestments.length}</div>
              <p className="text-xs text-muted-foreground">All time</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <BarChart3 className="h-5 w-5" />
              <span>Investment Tier Performance</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tier</TableHead>
                  <TableHead>Range</TableHead>
                  <TableHead>ROI Rate</TableHead>
                  <TableHead>Investments</TableHead>
                  <TableHead>Total Volume</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {reportData.tierBreakdown.map((tier) => (
                  <TableRow key={tier.tier}>
                    <TableCell className="font-medium">Tier {tier.tier}</TableCell>
                    <TableCell>{tier.range}</TableCell>
                    <TableCell className="text-green-600 font-medium">{tier.roi}</TableCell>
                    <TableCell>{tier.investmentCount}</TableCell>
                    <TableCell className="font-medium">
                      {formatCurrency(tier.totalVolume)}
                    </TableCell>
                    <TableCell>
                      <Badge variant={tier.isActive ? "default" : "secondary"}>
                        {tier.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Activity className="h-5 w-5" />
              <span>Recent Investment Activity</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Investment ID</TableHead>
                  <TableHead>Tier</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Start Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Current ROI</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockInvestments.slice(0, 5).map((investment) => {
                  const status = getInvestmentStatus(investment);
                  const currentROI = investment.status === "completed" 
                    ? (investment.actualReturn ? investment.actualReturn - investment.amount : 0)
                    : calculateROI(investment);
                  
                  return (
                    <TableRow key={investment.id}>
                      <TableCell className="font-mono text-sm">{investment.id}</TableCell>
                      <TableCell>Tier {investment.tier}</TableCell>
                      <TableCell className="font-medium">{formatCurrency(investment.amount)}</TableCell>
                      <TableCell>{formatDate(investment.startDate)}</TableCell>
                      <TableCell>
                        <Badge className={status.color}>
                          {status.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium text-green-600">
                        {formatCurrency(currentROI)}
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