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
  CreditCard,
  Search,
  CheckCircle,
  XCircle,
  Clock
} from "lucide-react";
import { 
  mockWithdrawals, 
  mockInvestors, 
  formatCurrency, 
  formatDate, 
  getWithdrawalStatus, 
  WithdrawalRequest 
} from "@/lib/mock-data";

export default function AdminWithdrawalsPage() {
  const [withdrawals, setWithdrawals] = useState<WithdrawalRequest[]>(mockWithdrawals);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const getInvestorName = (investorId: string) => {
    const investor = mockInvestors.find(inv => inv.id === investorId);
    return investor ? `${investor.firstName} ${investor.lastName}` : "Unknown Investor";
  };

  const generateToken = (): string => {
    return Math.random().toString().substring(2, 8).toUpperCase();
  };

  const handleApprove = (withdrawalId: string) => {
    const token = `MCT-${generateToken()}`;
    setWithdrawals(prevWithdrawals =>
      prevWithdrawals.map(withdrawal =>
        withdrawal.id === withdrawalId 
          ? { 
              ...withdrawal, 
              status: "processing" as const, 
              token, 
              processedDate: new Date().toISOString().split('T')[0] 
            }
          : withdrawal
      )
    );
  };

  const handleReject = (withdrawalId: string) => {
    setWithdrawals(prevWithdrawals =>
      prevWithdrawals.map(withdrawal =>
        withdrawal.id === withdrawalId 
          ? { 
              ...withdrawal, 
              status: "cant_withdraw" as const,
              reason: "Request rejected by admin"
            }
          : withdrawal
      )
    );
  };

  const handleComplete = (withdrawalId: string) => {
    setWithdrawals(prevWithdrawals =>
      prevWithdrawals.map(withdrawal =>
        withdrawal.id === withdrawalId 
          ? { 
              ...withdrawal, 
              status: "completed" as const,
              processedDate: new Date().toISOString().split('T')[0]
            }
          : withdrawal
      )
    );
  };

  const filteredWithdrawals = useMemo(() => {
    return withdrawals.filter(withdrawal => {
      const investorName = getInvestorName(withdrawal.investorId);
      const matchesSearch = `${investorName} ${formatCurrency(withdrawal.amount)} ${withdrawal.paymentMethod}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === "all" || withdrawal.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [withdrawals, searchTerm, statusFilter]);

  const pendingCount = withdrawals.filter(w => w.status === "pending").length;
  const processingCount = withdrawals.filter(w => w.status === "processing").length;
  const totalAmount = withdrawals
    .filter(w => w.status === "pending" || w.status === "processing")
    .reduce((sum, w) => sum + w.amount, 0);

  return (
    <DashboardLayout userRole="admin">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Withdrawal Management</h1>
            <p className="text-muted-foreground">Process investor withdrawal requests and manage tokens.</p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center space-x-4">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search withdrawals..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="processing">Processing</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="cant_withdraw">Rejected</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {searchTerm || statusFilter !== "all" ? "Filtered" : "Total"} Requests
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{filteredWithdrawals.length}</div>
              {(searchTerm || statusFilter !== "all") && (
                <p className="text-xs text-muted-foreground">of {withdrawals.length} total</p>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Review</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-yellow-600">{pendingCount}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Processing</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{processingCount}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Pending Amount</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {formatCurrency(totalAmount)}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Withdrawal Requests Table */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <CreditCard className="h-5 w-5" />
              <span>Withdrawal Requests</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Investor</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Request Date</TableHead>
                  <TableHead>Payment Method</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Token</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredWithdrawals.length > 0 ? (
                  filteredWithdrawals.map((withdrawal) => {
                    const status = getWithdrawalStatus(withdrawal.status);
                    return (
                      <TableRow key={withdrawal.id}>
                        <TableCell className="font-medium">
                          {getInvestorName(withdrawal.investorId)}
                        </TableCell>
                        <TableCell className="font-medium">
                          {formatCurrency(withdrawal.amount)}
                        </TableCell>
                        <TableCell>{formatDate(withdrawal.requestDate)}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className="capitalize">
                            {withdrawal.paymentMethod}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={status.color}>
                            {status.label}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {withdrawal.token || "-"}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {withdrawal.status === "pending" && (
                              <>
                                <Button 
                                  variant="ghost" 
                                  size="sm"
                                  onClick={() => handleApprove(withdrawal.id)}
                                  className="text-green-600 hover:text-green-700"
                                >
                                  <CheckCircle className="h-4 w-4" />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="sm"
                                  onClick={() => handleReject(withdrawal.id)}
                                  className="text-red-600 hover:text-red-700"
                                >
                                  <XCircle className="h-4 w-4" />
                                </Button>
                              </>
                            )}
                            {withdrawal.status === "processing" && (
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => handleComplete(withdrawal.id)}
                                className="text-blue-600 hover:text-blue-700"
                              >
                                <Clock className="h-4 w-4" />
                              </Button>
                            )}
                            {withdrawal.status === "completed" && (
                              <span className="text-sm text-muted-foreground">Complete</span>
                            )}
                            {withdrawal.status === "cant_withdraw" && (
                              <span className="text-sm text-muted-foreground">Rejected</span>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                      No withdrawal requests found matching your search criteria.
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