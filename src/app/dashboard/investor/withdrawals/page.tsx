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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Wallet,
  CreditCard,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Plus,
  DollarSign,
  Calendar,
  Download,
  Eye,
  Banknote,
  Bitcoin
} from "lucide-react";
import {
  withdrawalRequests,
  getPendingWithdrawals,
  formatCurrency,
  formatDate,
  currentInvestor,
  getActiveInvestments
} from "@/lib/mock-data";

export default function WithdrawalRequestsPage() {
  const [withdrawalForm, setWithdrawalForm] = useState({
    amount: "",
    withdrawalType: "",
    bankDetails: "",
    walletAddress: "",
    token: "",
    reason: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const pendingWithdrawals = getPendingWithdrawals();
  const completedWithdrawals = withdrawalRequests.filter(wd => wd.status === 'completed');
  const failedWithdrawals = withdrawalRequests.filter(wd => wd.status === 'cant_withdraw');
  const activeInvestments = getActiveInvestments();
  const availableForWithdrawal = activeInvestments.reduce((sum, inv) => sum + inv.currentValue, 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      // Reset form
      setWithdrawalForm({
        amount: "",
        withdrawalType: "",
        bankDetails: "",
        walletAddress: "",
        token: "",
        reason: ""
      });
      // Show success message (in real app, this would trigger a state update)
      alert("Withdrawal request submitted successfully!");
    }, 2000);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'processing':
        return <Clock className="h-4 w-4 text-amber-600" />;
      case 'pending':
        return <AlertCircle className="h-4 w-4 text-blue-600" />;
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'cant_withdraw':
        return <XCircle className="h-4 w-4 text-red-600" />;
      default:
        return <Clock className="h-4 w-4 text-slate-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'processing':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'pending':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'completed':
        return 'bg-green-50 text-green-700 border-green-200';
      case 'cant_withdraw':
        return 'bg-red-50 text-red-700 border-red-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'processing':
        return 'Processing';
      case 'pending':
        return 'Pending';
      case 'completed':
        return 'Completed';
      case 'cant_withdraw':
        return "Can't Withdraw";
      default:
        return 'Unknown';
    }
  };

  return (
    <DashboardLayout userRole="investor">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Withdrawal Requests</h1>
            <p className="text-slate-600 mt-1">Request withdrawals and track their status</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 sm:mt-0">
            <Button variant="outline" className="flex items-center space-x-2">
              <Download className="h-4 w-4" />
              <span>Download History</span>
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-green-50 rounded-lg">
                  <DollarSign className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">Available for Withdrawal</p>
                  <p className="text-2xl font-bold text-slate-900">{formatCurrency(availableForWithdrawal)}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-amber-50 rounded-lg">
                  <Clock className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">Pending Requests</p>
                  <p className="text-2xl font-bold text-slate-900">{pendingWithdrawals.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-blue-50 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">Completed</p>
                  <p className="text-2xl font-bold text-slate-900">{completedWithdrawals.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-slate-50 rounded-lg">
                  <Wallet className="h-5 w-5 text-slate-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">Total Withdrawn</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {formatCurrency(completedWithdrawals.reduce((sum, wd) => sum + wd.amount, 0))}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="request" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-[600px]">
            <TabsTrigger value="request">New Request</TabsTrigger>
            <TabsTrigger value="pending">Pending Requests</TabsTrigger>
            <TabsTrigger value="history">Withdrawal History</TabsTrigger>
          </TabsList>

          <TabsContent value="request">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Plus className="h-5 w-5" />
                  <span>New Withdrawal Request</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Available Balance Alert */}
                  <Alert>
                    <Wallet className="h-4 w-4" />
                    <AlertDescription>
                      Available for withdrawal: <strong>{formatCurrency(availableForWithdrawal)}</strong> from your active investments.
                    </AlertDescription>
                  </Alert>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Amount */}
                    <div className="space-y-2">
                      <Label htmlFor="amount">Withdrawal Amount</Label>
                      <div className="relative">
                        <DollarSign className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                        <Input
                          id="amount"
                          type="number"
                          placeholder="Enter amount"
                          className="pl-9"
                          value={withdrawalForm.amount}
                          onChange={(e) => setWithdrawalForm({...withdrawalForm, amount: e.target.value})}
                          required
                        />
                      </div>
                    </div>

                    {/* Withdrawal Type */}
                    <div className="space-y-2">
                      <Label htmlFor="withdrawalType">Withdrawal Method</Label>
                      <Select 
                        value={withdrawalForm.withdrawalType} 
                        onValueChange={(value) => setWithdrawalForm({...withdrawalForm, withdrawalType: value})}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select withdrawal method" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="bank">Bank Transfer</SelectItem>
                          <SelectItem value="crypto">Cryptocurrency Wallet</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Bank Details (conditional) */}
                  {withdrawalForm.withdrawalType === 'bank' && (
                    <div className="space-y-2">
                      <Label htmlFor="bankDetails">Bank Account Details</Label>
                      <div className="relative">
                        <Banknote className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                        <Textarea
                          id="bankDetails"
                          placeholder="Bank Name, Account Number, Routing Number, etc."
                          className="pl-9"
                          value={withdrawalForm.bankDetails}
                          onChange={(e) => setWithdrawalForm({...withdrawalForm, bankDetails: e.target.value})}
                          required
                        />
                      </div>
                    </div>
                  )}

                  {/* Crypto Wallet (conditional) */}
                  {withdrawalForm.withdrawalType === 'crypto' && (
                    <div className="space-y-2">
                      <Label htmlFor="walletAddress">Cryptocurrency Wallet Address</Label>
                      <div className="relative">
                        <Bitcoin className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                        <Input
                          id="walletAddress"
                          placeholder="Enter your wallet address"
                          className="pl-9"
                          value={withdrawalForm.walletAddress}
                          onChange={(e) => setWithdrawalForm({...withdrawalForm, walletAddress: e.target.value})}
                          required
                        />
                      </div>
                    </div>
                  )}

                  {/* Admin Token */}
                  <div className="space-y-2">
                    <Label htmlFor="token">Admin Token (Required)</Label>
                    <Input
                      id="token"
                      placeholder="Enter the token provided by admin"
                      value={withdrawalForm.token}
                      onChange={(e) => setWithdrawalForm({...withdrawalForm, token: e.target.value})}
                      required
                    />
                    <p className="text-sm text-slate-600">Contact admin to obtain the withdrawal token.</p>
                  </div>

                  {/* Reason (optional) */}
                  <div className="space-y-2">
                    <Label htmlFor="reason">Reason for Withdrawal (Optional)</Label>
                    <Textarea
                      id="reason"
                      placeholder="Explain why you're making this withdrawal..."
                      value={withdrawalForm.reason}
                      onChange={(e) => setWithdrawalForm({...withdrawalForm, reason: e.target.value})}
                    />
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-blue-600 hover:bg-blue-700"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting Request..." : "Submit Withdrawal Request"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pending">
            <div className="space-y-4">
              {pendingWithdrawals.length === 0 ? (
                <Card>
                  <CardContent className="p-12 text-center">
                    <Clock className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">No Pending Requests</h3>
                    <p className="text-slate-600">Your pending withdrawal requests will appear here</p>
                  </CardContent>
                </Card>
              ) : (
                pendingWithdrawals.map((withdrawal) => (
                  <Card key={withdrawal.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <Badge variant="outline" className={getStatusColor(withdrawal.status)}>
                            {getStatusIcon(withdrawal.status)}
                            <span className="ml-1">{getStatusText(withdrawal.status)}</span>
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4 mr-2" />
                            View Details
                          </Button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <p className="text-sm text-slate-600">Amount</p>
                          <p className="text-xl font-bold text-slate-900">{formatCurrency(withdrawal.amount)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-600">Request Date</p>
                          <p className="font-medium text-slate-900">{formatDate(withdrawal.requestDate)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-600">Method</p>
                          <p className="font-medium text-slate-900">
                            {withdrawal.bankDetails ? "Bank Transfer" : withdrawal.walletAddress ? "Crypto Wallet" : "N/A"}
                          </p>
                        </div>
                      </div>

                      {(withdrawal.bankDetails || withdrawal.walletAddress) && (
                        <div className="mt-4 pt-4 border-t border-slate-200">
                          <p className="text-sm text-slate-600">Destination</p>
                          <p className="font-medium text-slate-900">
                            {withdrawal.bankDetails || withdrawal.walletAddress}
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="history">
            <div className="space-y-4">
              {withdrawalRequests.length === 0 ? (
                <Card>
                  <CardContent className="p-12 text-center">
                    <Wallet className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">No Withdrawal History</h3>
                    <p className="text-slate-600">Your withdrawal history will appear here</p>
                  </CardContent>
                </Card>
              ) : (
                withdrawalRequests.map((withdrawal) => (
                  <Card key={withdrawal.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <Badge variant="outline" className={getStatusColor(withdrawal.status)}>
                            {getStatusIcon(withdrawal.status)}
                            <span className="ml-1">{getStatusText(withdrawal.status)}</span>
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-2" />
                            Download Receipt
                          </Button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div>
                          <p className="text-sm text-slate-600">Amount</p>
                          <p className="text-xl font-bold text-slate-900">{formatCurrency(withdrawal.amount)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-600">Request Date</p>
                          <p className="font-medium text-slate-900">{formatDate(withdrawal.requestDate)}</p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-600">Method</p>
                          <p className="font-medium text-slate-900">
                            {withdrawal.bankDetails ? "Bank Transfer" : withdrawal.walletAddress ? "Crypto Wallet" : "N/A"}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-slate-600">Status</p>
                          <div className="flex items-center space-x-2">
                            {getStatusIcon(withdrawal.status)}
                            <span className="font-medium">{getStatusText(withdrawal.status)}</span>
                          </div>
                        </div>
                      </div>

                      {withdrawal.reason && (
                        <div className="mt-4 pt-4 border-t border-slate-200">
                          <p className="text-sm text-slate-600">Reason</p>
                          <p className="text-red-600 font-medium">{withdrawal.reason}</p>
                        </div>
                      )}

                      {(withdrawal.bankDetails || withdrawal.walletAddress) && (
                        <div className="mt-4 pt-4 border-t border-slate-200">
                          <p className="text-sm text-slate-600">Destination</p>
                          <p className="font-medium text-slate-900">
                            {withdrawal.bankDetails || withdrawal.walletAddress}
                          </p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
} 