"use client";

import { useState, useMemo } from "react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { 
  Activity,
  Eye,
  FileText,
  Search
} from "lucide-react";
import { mockInvestments, mockInvestors, formatCurrency, formatDate, calculateROI } from "@/lib/mock-data";

export default function AdminActiveInvestmentsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [tierFilter, setTierFilter] = useState("all");

  // Get all active and pending investments with investor details
  const allInvestments = mockInvestments.map(investment => {
    const investor = mockInvestors.find(inv => inv.id === investment.investorId);
    return {
      ...investment,
      investorName: investor ? `${investor.firstName} ${investor.lastName}` : 'Unknown',
      investorEmail: investor?.email || '',
      currentROI: calculateROI(investment)
    };
  });

  const filteredInvestments = useMemo(() => {
    return allInvestments.filter(investment => {
      const matchesSearch = `${investment.investorName} ${investment.investorEmail} ${investment.id}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === "all" || investment.status === statusFilter;
      const matchesTier = tierFilter === "all" || investment.tier.toString() === tierFilter;
      return matchesSearch && matchesStatus && matchesTier;
    });
  }, [allInvestments, searchTerm, statusFilter, tierFilter]);

  const totalInvestmentValue = filteredInvestments.reduce((sum, inv) => sum + inv.amount, 0);
  const totalCurrentROI = filteredInvestments.reduce((sum, inv) => sum + inv.currentROI, 0);
  const activeInvestments = filteredInvestments.filter(inv => inv.status === "active");

  return (
    <DashboardLayout userRole="admin">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Active Investments Oversight</h1>
            <p className="text-muted-foreground">Monitor and manage all active investments across the platform.</p>
          </div>
          <Button>
            <FileText className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center space-x-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search investments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
            </SelectContent>
          </Select>
          <Select value={tierFilter} onValueChange={setTierFilter}>
            <SelectTrigger className="w-[130px]">
              <SelectValue placeholder="Tier" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Tiers</SelectItem>
              <SelectItem value="1">Tier 1</SelectItem>
              <SelectItem value="2">Tier 2</SelectItem>
              <SelectItem value="3">Tier 3</SelectItem>
              <SelectItem value="4">Tier 4</SelectItem>
              <SelectItem value="5">Tier 5</SelectItem>
              <SelectItem value="6">Tier 6</SelectItem>
              <SelectItem value="7">Tier 7</SelectItem>
              <SelectItem value="8">Tier 8</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Investments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{filteredInvestments.length}</div>
              <p className="text-xs text-muted-foreground">
                {activeInvestments.length} active
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Investment Value</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(totalInvestmentValue)}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Current ROI Generated</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{formatCurrency(totalCurrentROI)}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Average ROI Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                {filteredInvestments.length > 0 
                  ? `${((totalCurrentROI / totalInvestmentValue) * 100).toFixed(1)}%`
                  : '0%'}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Investments Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Activity className="h-5 w-5" />
              <span>All Investments</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Investment ID</TableHead>
                  <TableHead>Investor</TableHead>
                  <TableHead>Tier</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Start Date</TableHead>
                  <TableHead>End Date</TableHead>
                  <TableHead>Current ROI</TableHead>
                  <TableHead>Projected Return</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInvestments.length > 0 ? (
                  filteredInvestments.map((investment) => (
                    <TableRow key={investment.id}>
                      <TableCell className="font-mono text-sm">
                        {investment.id}
                      </TableCell>
                      <TableCell>
                        <div>
                          <div className="font-medium">{investment.investorName}</div>
                          <div className="text-sm text-muted-foreground">{investment.investorEmail}</div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">Tier {investment.tier}</Badge>
                      </TableCell>
                      <TableCell className="font-medium">{formatCurrency(investment.amount)}</TableCell>
                      <TableCell>
                        <Badge variant={
                          investment.status === "active" ? "default" : 
                          investment.status === "completed" ? "secondary" : 
                          "outline"
                        }>
                          {investment.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{formatDate(investment.startDate)}</TableCell>
                      <TableCell>{formatDate(investment.endDate)}</TableCell>
                      <TableCell className="text-green-600 font-medium">
                        {formatCurrency(investment.currentROI)}
                      </TableCell>
                      <TableCell className="font-medium">
                        {formatCurrency(investment.projectedReturn)}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <FileText className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={10} className="text-center py-8 text-muted-foreground">
                      No investments found matching your search criteria.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}