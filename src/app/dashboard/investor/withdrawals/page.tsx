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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
     Wallet,
     DollarSign,
     Clock,
     CheckCircle,
     XCircle,
     AlertCircle,
     CreditCard,
     Bitcoin,
     Plus,
     Send,
     History,
     Eye,
     Download
} from "lucide-react";
import { mockWithdrawals, currentInvestor, getWithdrawalStatus } from "@/lib/mock-data";

export default function WithdrawalRequestsPage() {
     const [withdrawalAmount, setWithdrawalAmount] = useState("");
     const [paymentMethod, setPaymentMethod] = useState("");
     const [bankName, setBankName] = useState("");
     const [accountNumber, setAccountNumber] = useState("");
     const [accountName, setAccountName] = useState("");
     const [routingNumber, setRoutingNumber] = useState("");
     const [cryptoAddress, setCryptoAddress] = useState("");
     const [cryptoCurrency, setCryptoCurrency] = useState("");
     const [withdrawalToken, setWithdrawalToken] = useState("");
     const [withdrawalReason, setWithdrawalReason] = useState("");

     const formatCurrency = (amount: number) => {
          return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
     };

     const formatDate = (dateString: string) => {
          return new Date(dateString).toLocaleDateString('en-US', {
               year: 'numeric',
               month: 'short',
               day: 'numeric',
               hour: '2-digit',
               minute: '2-digit'
          });
     };

     const handleSubmitWithdrawal = (e: React.FormEvent) => {
          e.preventDefault();
          // Mock submission - would integrate with backend
          alert("Withdrawal request submitted successfully! You will receive a confirmation email shortly.");

          // Reset form
          setWithdrawalAmount("");
          setPaymentMethod("");
          setBankName("");
          setAccountNumber("");
          setAccountName("");
          setRoutingNumber("");
          setCryptoAddress("");
          setCryptoCurrency("");
          setWithdrawalToken("");
          setWithdrawalReason("");
     };

     const totalWithdrawn = mockWithdrawals
          .filter(w => w.status === 'completed')
          .reduce((sum, w) => sum + w.amount, 0);

     const pendingWithdrawals = mockWithdrawals.filter(w => w.status === 'pending' || w.status === 'processing');
     const completedWithdrawals = mockWithdrawals.filter(w => w.status === 'completed');
     const pendingAmount = pendingWithdrawals.reduce((sum, w) => sum + w.amount, 0);

     return (
          <DashboardLayout userRole="investor">
               <div className="space-y-8">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                         <div>
                              <h1 className="text-3xl font-bold text-slate-900">Withdrawal Requests</h1>
                              <p className="text-slate-600 mt-1">Manage your withdrawal requests and payment methods</p>
                         </div>
                         <Button variant="outline" className="flex items-center space-x-2 mt-4 sm:mt-0">
                              <Download className="h-4 w-4" />
                              <span>Download History</span>
                         </Button>
                    </div>

                    {/* Summary Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                         <Card className="border-green-200 bg-gradient-to-br from-green-50 to-green-100">
                              <CardContent className="p-6">
                                   <div className="flex items-center justify-between">
                                        <div>
                                             <p className="text-sm font-medium text-green-700">Available Balance</p>
                                             <p className="text-2xl font-bold text-green-900">{formatCurrency(currentInvestor.currentBalance)}</p>
                                        </div>
                                        <Wallet className="h-8 w-8 text-green-600" />
                                   </div>
                              </CardContent>
                         </Card>

                         <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-blue-100">
                              <CardContent className="p-6">
                                   <div className="flex items-center justify-between">
                                        <div>
                                             <p className="text-sm font-medium text-blue-700">Total Withdrawn</p>
                                             <p className="text-2xl font-bold text-blue-900">{formatCurrency(totalWithdrawn)}</p>
                                        </div>
                                        <DollarSign className="h-8 w-8 text-blue-600" />
                                   </div>
                              </CardContent>
                         </Card>

                         <Card className="border-yellow-200 bg-gradient-to-br from-yellow-50 to-yellow-100">
                              <CardContent className="p-6">
                                   <div className="flex items-center justify-between">
                                        <div>
                                             <p className="text-sm font-medium text-yellow-700">Pending Requests</p>
                                             <p className="text-2xl font-bold text-yellow-900">{pendingWithdrawals.length}</p>
                                        </div>
                                        <Clock className="h-8 w-8 text-yellow-600" />
                                   </div>
                              </CardContent>
                         </Card>

                         <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-purple-100">
                              <CardContent className="p-6">
                                   <div className="flex items-center justify-between">
                                        <div>
                                             <p className="text-sm font-medium text-purple-700">Pending Amount</p>
                                             <p className="text-2xl font-bold text-purple-900">{formatCurrency(pendingAmount)}</p>
                                        </div>
                                        <AlertCircle className="h-8 w-8 text-purple-600" />
                                   </div>
                              </CardContent>
                         </Card>
                    </div>

                    {/* Withdrawal Tabs */}
                    <Tabs defaultValue="request" className="space-y-6">
                         <TabsList className="grid w-full grid-cols-3 lg:w-96">
                              <TabsTrigger value="request">New Request</TabsTrigger>
                              <TabsTrigger value="pending">Pending ({pendingWithdrawals.length})</TabsTrigger>
                              <TabsTrigger value="history">History</TabsTrigger>
                         </TabsList>

                         {/* New Request Tab */}
                         <TabsContent value="request" className="space-y-6">
                              <Card>
                                   <CardHeader>
                                        <CardTitle className="flex items-center space-x-2">
                                             <Plus className="h-5 w-5" />
                                             <span>Submit Withdrawal Request</span>
                                        </CardTitle>
                                   </CardHeader>
                                   <CardContent>
                                        <form onSubmit={handleSubmitWithdrawal} className="space-y-6">
                                             {/* Amount */}
                                             <div className="space-y-2">
                                                  <Label htmlFor="amount">Withdrawal Amount</Label>
                                                  <div className="relative">
                                                       <DollarSign className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                                       <Input
                                                            id="amount"
                                                            type="number"
                                                            placeholder="Enter amount"
                                                            value={withdrawalAmount}
                                                            onChange={(e) => setWithdrawalAmount(e.target.value)}
                                                            className="pl-10"
                                                            required
                                                       />
                                                  </div>
                                                  <p className="text-sm text-slate-600">
                                                       Available balance: {formatCurrency(currentInvestor.currentBalance)}
                                                  </p>
                                             </div>

                                             {/* Payment Method */}
                                             <div className="space-y-2">
                                                  <Label htmlFor="payment-method">Payment Method</Label>
                                                  <Select value={paymentMethod} onValueChange={setPaymentMethod} required>
                                                       <SelectTrigger>
                                                            <SelectValue placeholder="Select payment method" />
                                                       </SelectTrigger>
                                                       <SelectContent>
                                                            <SelectItem value="bank">Bank Transfer</SelectItem>
                                                            <SelectItem value="crypto">Cryptocurrency</SelectItem>
                                                       </SelectContent>
                                                  </Select>
                                             </div>

                                             {/* Bank Details */}
                                             {paymentMethod === "bank" && (
                                                  <div className="space-y-4 p-4 bg-slate-50 rounded-lg">
                                                       <div className="flex items-center space-x-2 mb-4">
                                                            <CreditCard className="h-5 w-5 text-slate-600" />
                                                            <h3 className="font-medium">Bank Account Details</h3>
                                                       </div>

                                                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                            <div className="space-y-2">
                                                                 <Label htmlFor="account-name">Account Holder Name</Label>
                                                                 <Input
                                                                      id="account-name"
                                                                      placeholder="Full name as on account"
                                                                      value={accountName}
                                                                      onChange={(e) => setAccountName(e.target.value)}
                                                                      required
                                                                 />
                                                            </div>

                                                            <div className="space-y-2">
                                                                 <Label htmlFor="bank-name">Bank Name</Label>
                                                                 <Input
                                                                      id="bank-name"
                                                                      placeholder="Bank name"
                                                                      value={bankName}
                                                                      onChange={(e) => setBankName(e.target.value)}
                                                                      required
                                                                 />
                                                            </div>

                                                            <div className="space-y-2">
                                                                 <Label htmlFor="account-number">Account Number</Label>
                                                                 <Input
                                                                      id="account-number"
                                                                      placeholder="Account number"
                                                                      value={accountNumber}
                                                                      onChange={(e) => setAccountNumber(e.target.value)}
                                                                      required
                                                                 />
                                                            </div>

                                                            <div className="space-y-2">
                                                                 <Label htmlFor="routing-number">Routing Number</Label>
                                                                 <Input
                                                                      id="routing-number"
                                                                      placeholder="Routing number"
                                                                      value={routingNumber}
                                                                      onChange={(e) => setRoutingNumber(e.target.value)}
                                                                      required
                                                                 />
                                                            </div>
                                                       </div>
                                                  </div>
                                             )}

                                             {/* Crypto Details */}
                                             {paymentMethod === "crypto" && (
                                                  <div className="space-y-4 p-4 bg-slate-50 rounded-lg">
                                                       <div className="flex items-center space-x-2 mb-4">
                                                            <Bitcoin className="h-5 w-5 text-slate-600" />
                                                            <h3 className="font-medium">Cryptocurrency Details</h3>
                                                       </div>

                                                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                            <div className="space-y-2">
                                                                 <Label htmlFor="crypto-currency">Currency</Label>
                                                                 <Select value={cryptoCurrency} onValueChange={setCryptoCurrency} required>
                                                                      <SelectTrigger>
                                                                           <SelectValue placeholder="Select cryptocurrency" />
                                                                      </SelectTrigger>
                                                                      <SelectContent>
                                                                           <SelectItem value="BTC">Bitcoin (BTC)</SelectItem>
                                                                           <SelectItem value="ETH">Ethereum (ETH)</SelectItem>
                                                                           <SelectItem value="USDT">Tether (USDT)</SelectItem>
                                                                           <SelectItem value="USDC">USD Coin (USDC)</SelectItem>
                                                                      </SelectContent>
                                                                 </Select>
                                                            </div>

                                                            <div className="space-y-2">
                                                                 <Label htmlFor="crypto-address">Wallet Address</Label>
                                                                 <Input
                                                                      id="crypto-address"
                                                                      placeholder="Cryptocurrency wallet address"
                                                                      value={cryptoAddress}
                                                                      onChange={(e) => setCryptoAddress(e.target.value)}
                                                                      required
                                                                 />
                                                            </div>
                                                       </div>
                                                  </div>
                                             )}

                                             {/* Withdrawal Token */}
                                             <div className="space-y-2">
                                                  <Label htmlFor="token">Withdrawal Token (Optional)</Label>
                                                  <Input
                                                       id="token"
                                                       placeholder="Enter token if provided by admin"
                                                       value={withdrawalToken}
                                                       onChange={(e) => setWithdrawalToken(e.target.value)}
                                                  />
                                                  <p className="text-sm text-slate-600">
                                                       If you have a withdrawal token from admin, enter it here
                                                  </p>
                                             </div>

                                             {/* Reason */}
                                             <div className="space-y-2">
                                                  <Label htmlFor="reason">Reason for Withdrawal (Optional)</Label>
                                                  <Textarea
                                                       id="reason"
                                                       placeholder="Briefly explain the reason for this withdrawal"
                                                       value={withdrawalReason}
                                                       onChange={(e) => setWithdrawalReason(e.target.value)}
                                                       rows={3}
                                                  />
                                             </div>

                                             {/* Terms Alert */}
                                             <Alert>
                                                  <AlertCircle className="h-4 w-4" />
                                                  <AlertDescription>
                                                       Withdrawal requests are processed within 3-5 business days. A withdrawal token may be required for larger amounts. Please ensure all details are accurate.
                                                  </AlertDescription>
                                             </Alert>

                                             <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                                                  <Send className="h-4 w-4 mr-2" />
                                                  Submit Withdrawal Request
                                             </Button>
                                        </form>
                                   </CardContent>
                              </Card>
                         </TabsContent>

                         {/* Pending Requests Tab */}
                         <TabsContent value="pending" className="space-y-6">
                              <div className="space-y-4">
                                   {pendingWithdrawals.length === 0 ? (
                                        <Card>
                                             <CardContent className="p-8 text-center">
                                                  <Clock className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                                                  <h3 className="text-lg font-medium text-slate-900 mb-2">No Pending Requests</h3>
                                                  <p className="text-slate-600">You don&apos;t have any pending withdrawal requests at the moment.</p>
                                             </CardContent>
                                        </Card>
                                   ) : (
                                        pendingWithdrawals.map((withdrawal) => {
                                             const status = getWithdrawalStatus(withdrawal.status);

                                             return (
                                                  <Card key={withdrawal.id} className="border-slate-200">
                                                       <CardContent className="p-6">
                                                            <div className="flex items-center justify-between mb-4">
                                                                 <div className="flex items-center space-x-4">
                                                                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${withdrawal.status === 'processing' ? 'bg-blue-100' : 'bg-yellow-100'
                                                                           }`}>
                                                                           {withdrawal.status === 'processing' ? (
                                                                                <Clock className="h-6 w-6 text-blue-600" />
                                                                           ) : (
                                                                                <AlertCircle className="h-6 w-6 text-yellow-600" />
                                                                           )}
                                                                      </div>
                                                                      <div>
                                                                           <h3 className="font-semibold text-lg">{formatCurrency(withdrawal.amount)}</h3>
                                                                           <p className="text-sm text-slate-600">
                                                                                Requested on {formatDate(withdrawal.requestDate)}
                                                                           </p>
                                                                      </div>
                                                                 </div>
                                                                 <Badge className={status.color}>{status.label}</Badge>
                                                            </div>

                                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                                                 <div>
                                                                      <p className="text-sm text-slate-600">Payment Method</p>
                                                                      <p className="font-medium capitalize">{withdrawal.paymentMethod}</p>
                                                                 </div>
                                                                 <div>
                                                                      <p className="text-sm text-slate-600">Request ID</p>
                                                                      <p className="font-medium">{withdrawal.id}</p>
                                                                 </div>
                                                                 <div>
                                                                      <p className="text-sm text-slate-600">Status</p>
                                                                      <p className="font-medium">{status.label}</p>
                                                                 </div>
                                                            </div>

                                                            {withdrawal.paymentMethod === 'bank' && withdrawal.bankDetails && (
                                                                 <div className="bg-slate-50 rounded-lg p-4 mb-4">
                                                                      <h4 className="font-medium mb-2">Bank Details</h4>
                                                                      <div className="grid grid-cols-2 gap-4 text-sm">
                                                                           <div>
                                                                                <span className="text-slate-600">Account: </span>
                                                                                <span>{withdrawal.bankDetails.accountNumber}</span>
                                                                           </div>
                                                                           <div>
                                                                                <span className="text-slate-600">Bank: </span>
                                                                                <span>{withdrawal.bankDetails.bankName}</span>
                                                                           </div>
                                                                      </div>
                                                                 </div>
                                                            )}

                                                            {withdrawal.paymentMethod === 'crypto' && withdrawal.cryptoDetails && (
                                                                 <div className="bg-slate-50 rounded-lg p-4 mb-4">
                                                                      <h4 className="font-medium mb-2">Crypto Details</h4>
                                                                      <div className="text-sm">
                                                                           <div className="mb-2">
                                                                                <span className="text-slate-600">Currency: </span>
                                                                                <span>{withdrawal.cryptoDetails.currency}</span>
                                                                           </div>
                                                                           <div>
                                                                                <span className="text-slate-600">Address: </span>
                                                                                <span className="break-all">{withdrawal.cryptoDetails.walletAddress}</span>
                                                                           </div>
                                                                      </div>
                                                                 </div>
                                                            )}

                                                            <div className="flex items-center justify-between pt-2">
                                                                 <div className="text-sm text-slate-600">
                                                                      {withdrawal.status === 'processing' ?
                                                                           'Processing - Please wait for admin approval' :
                                                                           'Pending - Waiting for admin review'
                                                                      }
                                                                 </div>
                                                                 <Button variant="outline" size="sm">
                                                                      <Eye className="h-4 w-4 mr-1" />
                                                                      View Details
                                                                 </Button>
                                                            </div>
                                                       </CardContent>
                                                  </Card>
                                             );
                                        })
                                   )}
                              </div>
                         </TabsContent>

                         {/* History Tab */}
                         <TabsContent value="history" className="space-y-6">
                              <div className="space-y-4">
                                   {mockWithdrawals.map((withdrawal) => {
                                        const status = getWithdrawalStatus(withdrawal.status);

                                        return (
                                             <Card key={withdrawal.id} className="border-slate-200">
                                                  <CardContent className="p-6">
                                                       <div className="flex items-center justify-between mb-4">
                                                            <div className="flex items-center space-x-4">
                                                                 <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${withdrawal.status === 'completed' ? 'bg-green-100' :
                                                                           withdrawal.status === 'processing' ? 'bg-blue-100' :
                                                                                withdrawal.status === 'cant_withdraw' ? 'bg-red-100' : 'bg-yellow-100'
                                                                      }`}>
                                                                      {withdrawal.status === 'completed' ? (
                                                                           <CheckCircle className="h-6 w-6 text-green-600" />
                                                                      ) : withdrawal.status === 'cant_withdraw' ? (
                                                                           <XCircle className="h-6 w-6 text-red-600" />
                                                                      ) : withdrawal.status === 'processing' ? (
                                                                           <Clock className="h-6 w-6 text-blue-600" />
                                                                      ) : (
                                                                           <AlertCircle className="h-6 w-6 text-yellow-600" />
                                                                      )}
                                                                 </div>
                                                                 <div>
                                                                      <h3 className="font-semibold text-lg">{formatCurrency(withdrawal.amount)}</h3>
                                                                      <p className="text-sm text-slate-600">
                                                                           {formatDate(withdrawal.requestDate)}
                                                                           {withdrawal.processedDate && withdrawal.status === 'completed' &&
                                                                                ` • Completed ${formatDate(withdrawal.processedDate)}`
                                                                           }
                                                                      </p>
                                                                 </div>
                                                            </div>
                                                            <Badge className={status.color}>{status.label}</Badge>
                                                       </div>

                                                       <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                                            <div>
                                                                 <p className="text-sm text-slate-600">Payment Method</p>
                                                                 <p className="font-medium capitalize">{withdrawal.paymentMethod}</p>
                                                            </div>
                                                            <div>
                                                                 <p className="text-sm text-slate-600">Request ID</p>
                                                                 <p className="font-medium">{withdrawal.id}</p>
                                                            </div>
                                                            <div>
                                                                 <p className="text-sm text-slate-600">Token</p>
                                                                 <p className="font-medium">{withdrawal.token || 'N/A'}</p>
                                                            </div>
                                                            <div className="flex justify-end">
                                                                 <Button variant="outline" size="sm">
                                                                      <Eye className="h-4 w-4 mr-1" />
                                                                      Details
                                                                 </Button>
                                                            </div>
                                                       </div>
                                                  </CardContent>
                                             </Card>
                                        );
                                   })}
                              </div>
                         </TabsContent>
                    </Tabs>
               </div>
          </DashboardLayout>
     );
}