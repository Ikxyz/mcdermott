import Link from "next/link";
import { useState } from "react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
     TrendingUp,
     DollarSign,
     PieChart,
     Target,
     ArrowUpRight,
     ArrowDownRight,
     Clock,
     Activity,
     CheckCircle,
     Calendar,
     Plus,
     Eye,
     Download,
     AlertTriangle,
     X
} from "lucide-react";
import { mockInvestments, investmentTiers, getInvestmentStatus, calculateROI, currentInvestor, Investment } from "@/lib/mock-data";

export default function MyInvestmentsPage() {
     const activeInvestments = mockInvestments.filter(inv => inv.status === 'active');
     const completedInvestments = mockInvestments.filter(inv => inv.status === 'completed');
     
     const [selectedInvestment, setSelectedInvestment] = useState<Investment | null>(null);
     const [showDetailModal, setShowDetailModal] = useState(false);
     const [showWithdrawalModal, setShowWithdrawalModal] = useState(false);

     const totalActive = activeInvestments.reduce((sum, inv) => sum + inv.amount, 0);
     const totalCompleted = completedInvestments.reduce((sum, inv) => sum + (inv.actualReturn || inv.amount), 0);
     const totalROIEarned = mockInvestments.reduce((sum, inv) =>
          inv.status === 'completed' ? sum + (inv.actualReturn! - inv.amount) : sum + calculateROI(inv), 0
     );

     const formatCurrency = (amount: number) => {
          return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
     };

     const formatDate = (dateString: string) => {
          return new Date(dateString).toLocaleDateString('en-US', {
               year: 'numeric',
               month: 'short',
               day: 'numeric'
          });
     };

     const getDaysRemaining = (endDate: string) => {
          const end = new Date(endDate);
          const now = new Date();
          const diffTime = end.getTime() - now.getTime();
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
          return Math.max(0, diffDays);
     };

     const getProgressPercentage = (startDate: string, endDate: string) => {
          const start = new Date(startDate);
          const end = new Date(endDate);
          const now = new Date();

          const totalDuration = end.getTime() - start.getTime();
          const elapsed = now.getTime() - start.getTime();

          return Math.min(Math.max((elapsed / totalDuration) * 100, 0), 100);
     };

     const handleViewDetails = (investment: Investment) => {
          setSelectedInvestment(investment);
          setShowDetailModal(true);
     };

     const handleEarlyWithdrawal = (investment: Investment) => {
          setSelectedInvestment(investment);
          setShowWithdrawalModal(true);
     };

     const calculateEarlyWithdrawalPenalty = (investment: Investment) => {
          const progress = getProgressPercentage(investment.startDate, investment.endDate);
          if (progress >= 50) return 0.05; // 5% penalty if over 50% complete
          return 0.15; // 15% penalty if under 50% complete
     };

     return (
          <DashboardLayout userRole="investor">
               <div className="space-y-8">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                         <div>
                              <h1 className="text-3xl font-bold text-slate-900">My Investments</h1>
                              <p className="text-slate-600 mt-1">Track and manage your investment portfolio</p>
                         </div>
                         <Link href="/dashboard/investor/invest">
                              <Button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 mt-4 sm:mt-0">
                                   <Plus className="h-4 w-4" />
                                   <span>New Investment</span>
                              </Button>
                         </Link>
                    </div>

                    {/* Summary Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                         <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-blue-100">
                              <CardContent className="p-6">
                                   <div className="flex items-center justify-between">
                                        <div>
                                             <p className="text-sm font-medium text-blue-700">Total Invested</p>
                                             <p className="text-2xl font-bold text-blue-900">{formatCurrency(currentInvestor.totalInvested)}</p>
                                        </div>
                                        <DollarSign className="h-8 w-8 text-blue-600" />
                                   </div>
                              </CardContent>
                         </Card>

                         <Card className="border-green-200 bg-gradient-to-br from-green-50 to-green-100">
                              <CardContent className="p-6">
                                   <div className="flex items-center justify-between">
                                        <div>
                                             <p className="text-sm font-medium text-green-700">Current Balance</p>
                                             <p className="text-2xl font-bold text-green-900">{formatCurrency(currentInvestor.currentBalance)}</p>
                                        </div>
                                        <TrendingUp className="h-8 w-8 text-green-600" />
                                   </div>
                              </CardContent>
                         </Card>

                         <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-purple-100">
                              <CardContent className="p-6">
                                   <div className="flex items-center justify-between">
                                        <div>
                                             <p className="text-sm font-medium text-purple-700">Total ROI Earned</p>
                                             <p className="text-2xl font-bold text-purple-900">{formatCurrency(totalROIEarned)}</p>
                                        </div>
                                        <ArrowUpRight className="h-8 w-8 text-purple-600" />
                                   </div>
                              </CardContent>
                         </Card>

                         <Card className="border-orange-200 bg-gradient-to-br from-orange-50 to-orange-100">
                              <CardContent className="p-6">
                                   <div className="flex items-center justify-between">
                                        <div>
                                             <p className="text-sm font-medium text-orange-700">Active Investments</p>
                                             <p className="text-2xl font-bold text-orange-900">{activeInvestments.length}</p>
                                        </div>
                                        <Activity className="h-8 w-8 text-orange-600" />
                                   </div>
                              </CardContent>
                         </Card>
                    </div>

                    {/* Investment Tabs */}
                    <Tabs defaultValue="active" className="space-y-6">
                         <TabsList className="grid w-full grid-cols-3 lg:w-96">
                              <TabsTrigger value="active">Active ({activeInvestments.length})</TabsTrigger>
                              <TabsTrigger value="completed">Completed ({completedInvestments.length})</TabsTrigger>
                              <TabsTrigger value="all">All Investments</TabsTrigger>
                         </TabsList>

                         {/* Active Investments */}
                         <TabsContent value="active" className="space-y-6">
                              <div className="grid gap-6">
                                   {activeInvestments.map((investment) => {
                                        const tier = investmentTiers.find(t => t.tier === investment.tier)!;
                                        const progress = getProgressPercentage(investment.startDate, investment.endDate);
                                        const daysLeft = getDaysRemaining(investment.endDate);
                                        const currentROI = calculateROI(investment);
                                        const status = getInvestmentStatus(investment);

                                        return (
                                             <Card key={investment.id} className="border-slate-200 hover:shadow-lg transition-shadow">
                                                  <CardHeader className="pb-4">
                                                       <div className="flex items-center justify-between">
                                                            <div className="flex items-center space-x-4">
                                                                 <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center">
                                                                      <span className="text-white font-bold">T{tier.tier}</span>
                                                                 </div>
                                                                 <div>
                                                                      <CardTitle className="text-lg">Tier {tier.tier} Investment</CardTitle>
                                                                      <p className="text-sm text-slate-600">{tier.range} • {tier.roi} ROI</p>
                                                                 </div>
                                                            </div>
                                                            <Badge className={status.color}>{status.label}</Badge>
                                                       </div>
                                                  </CardHeader>

                                                  <CardContent className="space-y-4">
                                                       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                                            <div>
                                                                 <p className="text-sm text-slate-600">Investment Amount</p>
                                                                 <p className="font-semibold">{formatCurrency(investment.amount)}</p>
                                                            </div>
                                                            <div>
                                                                 <p className="text-sm text-slate-600">Current ROI</p>
                                                                 <p className="font-semibold text-green-600">{formatCurrency(currentROI)}</p>
                                                            </div>
                                                            <div>
                                                                 <p className="text-sm text-slate-600">Projected Return</p>
                                                                 <p className="font-semibold">{formatCurrency(investment.projectedReturn)}</p>
                                                            </div>
                                                            <div>
                                                                 <p className="text-sm text-slate-600">Days Remaining</p>
                                                                 <p className="font-semibold">{daysLeft} days</p>
                                                            </div>
                                                       </div>

                                                       <div className="space-y-2">
                                                            <div className="flex justify-between text-sm">
                                                                 <span>Progress</span>
                                                                 <span>{Math.round(progress)}%</span>
                                                            </div>
                                                            <Progress value={progress} className="h-2" />
                                                       </div>

                                                       <div className="flex items-center justify-between pt-2">
                                                            <div className="flex items-center text-sm text-slate-600">
                                                                 <Calendar className="h-4 w-4 mr-1" />
                                                                 {formatDate(investment.startDate)} - {formatDate(investment.endDate)}
                                                            </div>
                                                            <Button 
                                                                 variant="outline" 
                                                                 size="sm" 
                                                                 className="flex items-center space-x-1"
                                                                 onClick={() => handleViewDetails(investment)}
                                                            >
                                                                 <Eye className="h-4 w-4" />
                                                                 <span>View Details</span>
                                                            </Button>
                                                       </div>
                                                  </CardContent>
                                             </Card>
                                        );
                                   })}
                              </div>
                         </TabsContent>

                         {/* Completed Investments */}
                         <TabsContent value="completed" className="space-y-6">
                              <div className="grid gap-6">
                                   {completedInvestments.map((investment) => {
                                        const tier = investmentTiers.find(t => t.tier === investment.tier)!;
                                        const status = getInvestmentStatus(investment);
                                        const roi = investment.actualReturn! - investment.amount;

                                        return (
                                             <Card key={investment.id} className="border-slate-200 hover:shadow-lg transition-shadow">
                                                  <CardHeader className="pb-4">
                                                       <div className="flex items-center justify-between">
                                                            <div className="flex items-center space-x-4">
                                                                 <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                                                                      <CheckCircle className="h-6 w-6 text-white" />
                                                                 </div>
                                                                 <div>
                                                                      <CardTitle className="text-lg">Tier {tier.tier} Investment</CardTitle>
                                                                      <p className="text-sm text-slate-600">Completed on {formatDate(investment.endDate)}</p>
                                                                 </div>
                                                            </div>
                                                            <Badge className={status.color}>{status.label}</Badge>
                                                       </div>
                                                  </CardHeader>

                                                  <CardContent className="space-y-4">
                                                       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                                            <div>
                                                                 <p className="text-sm text-slate-600">Initial Investment</p>
                                                                 <p className="font-semibold">{formatCurrency(investment.amount)}</p>
                                                            </div>
                                                            <div>
                                                                 <p className="text-sm text-slate-600">ROI Earned</p>
                                                                 <p className="font-semibold text-green-600">{formatCurrency(roi)}</p>
                                                            </div>
                                                            <div>
                                                                 <p className="text-sm text-slate-600">Final Return</p>
                                                                 <p className="font-semibold">{formatCurrency(investment.actualReturn!)}</p>
                                                            </div>
                                                            <div>
                                                                 <p className="text-sm text-slate-600">ROI Percentage</p>
                                                                 <p className="font-semibold text-green-600">{tier.roi}</p>
                                                            </div>
                                                       </div>

                                                       <div className="flex items-center justify-between pt-2">
                                                            <div className="flex items-center text-sm text-slate-600">
                                                                 <Calendar className="h-4 w-4 mr-1" />
                                                                 Duration: {tier.duration}
                                                            </div>
                                                            <Button 
                                                                 variant="outline" 
                                                                 size="sm" 
                                                                 className="flex items-center space-x-1"
                                                                 onClick={() => handleViewDetails(investment)}
                                                            >
                                                                 <Eye className="h-4 w-4" />
                                                                 <span>View Certificate</span>
                                                            </Button>
                                                       </div>
                                                  </CardContent>
                                             </Card>
                                        );
                                   })}
                              </div>
                         </TabsContent>

                         {/* All Investments */}
                         <TabsContent value="all" className="space-y-6">
                              <div className="grid gap-6">
                                   {mockInvestments.map((investment) => {
                                        const tier = investmentTiers.find(t => t.tier === investment.tier)!;
                                        const status = getInvestmentStatus(investment);
                                        const isActive = investment.status === 'active';
                                        const progress = isActive ? getProgressPercentage(investment.startDate, investment.endDate) : 100;
                                        const currentROI = isActive ? calculateROI(investment) : (investment.actualReturn! - investment.amount);

                                        return (
                                             <Card key={investment.id} className="border-slate-200 hover:shadow-lg transition-shadow">
                                                  <CardHeader className="pb-4">
                                                       <div className="flex items-center justify-between">
                                                            <div className="flex items-center space-x-4">
                                                                 <div className={`w-12 h-12 ${isActive ? 'bg-blue-600' : 'bg-green-600'} rounded-lg flex items-center justify-center`}>
                                                                      {isActive ? (
                                                                           <span className="text-white font-bold">T{tier.tier}</span>
                                                                      ) : (
                                                                           <CheckCircle className="h-6 w-6 text-white" />
                                                                      )}
                                                                 </div>
                                                                 <div>
                                                                      <CardTitle className="text-lg">Tier {tier.tier} Investment</CardTitle>
                                                                      <p className="text-sm text-slate-600">
                                                                           {isActive ? `${getDaysRemaining(investment.endDate)} days remaining` : `Completed ${formatDate(investment.endDate)}`}
                                                                      </p>
                                                                 </div>
                                                            </div>
                                                            <Badge className={status.color}>{status.label}</Badge>
                                                       </div>
                                                  </CardHeader>

                                                  <CardContent className="space-y-4">
                                                       <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                                            <div>
                                                                 <p className="text-sm text-slate-600">Investment Amount</p>
                                                                 <p className="font-semibold">{formatCurrency(investment.amount)}</p>
                                                            </div>
                                                            <div>
                                                                 <p className="text-sm text-slate-600">{isActive ? 'Current ROI' : 'ROI Earned'}</p>
                                                                 <p className="font-semibold text-green-600">{formatCurrency(currentROI)}</p>
                                                            </div>
                                                            <div>
                                                                 <p className="text-sm text-slate-600">{isActive ? 'Projected Return' : 'Final Return'}</p>
                                                                 <p className="font-semibold">{formatCurrency(isActive ? investment.projectedReturn : investment.actualReturn!)}</p>
                                                            </div>
                                                            <div>
                                                                 <p className="text-sm text-slate-600">ROI Rate</p>
                                                                 <p className="font-semibold">{tier.roi}</p>
                                                            </div>
                                                       </div>

                                                       {isActive && (
                                                            <div className="space-y-2">
                                                                 <div className="flex justify-between text-sm">
                                                                      <span>Progress</span>
                                                                      <span>{Math.round(progress)}%</span>
                                                                 </div>
                                                                 <Progress value={progress} className="h-2" />
                                                            </div>
                                                       )}

                                                       <div className="flex items-center justify-between pt-2">
                                                            <div className="flex items-center text-sm text-slate-600">
                                                                 <Calendar className="h-4 w-4 mr-1" />
                                                                 {formatDate(investment.startDate)} - {formatDate(investment.endDate)}
                                                            </div>
                                                            <Button 
                                                                 variant="outline" 
                                                                 size="sm" 
                                                                 className="flex items-center space-x-1"
                                                                 onClick={() => handleViewDetails(investment)}
                                                            >
                                                                 <Eye className="h-4 w-4" />
                                                                 <span>{isActive ? 'View Details' : 'View Certificate'}</span>
                                                            </Button>
                                                       </div>
                                                  </CardContent>
                                             </Card>
                                        );
                                   })}
                              </div>
                         </TabsContent>
                    </Tabs>

                    {/* Investment Detail Modal */}
                    {selectedInvestment && (
                         <Dialog open={showDetailModal} onOpenChange={setShowDetailModal}>
                              <DialogContent className="max-w-2xl">
                                   <DialogHeader>
                                        <DialogTitle className="flex items-center space-x-2">
                                             <div className={`w-8 h-8 ${selectedInvestment.status === 'active' ? 'bg-blue-600' : 'bg-green-600'} rounded-lg flex items-center justify-center`}>
                                                  {selectedInvestment.status === 'active' ? (
                                                       <span className="text-white font-bold text-sm">T{selectedInvestment.tier}</span>
                                                  ) : (
                                                       <CheckCircle className="h-5 w-5 text-white" />
                                                  )}
                                             </div>
                                             <span>Tier {selectedInvestment.tier} Investment Details</span>
                                        </DialogTitle>
                                   </DialogHeader>

                                   <div className="space-y-6">
                                        {/* Investment Summary */}
                                        <div className="grid grid-cols-2 gap-4">
                                             <div className="space-y-4">
                                                  <div>
                                                       <p className="text-sm font-medium text-slate-600">Investment ID</p>
                                                       <p className="font-mono text-sm">{selectedInvestment.id}</p>
                                                  </div>
                                                  <div>
                                                       <p className="text-sm font-medium text-slate-600">Investment Amount</p>
                                                       <p className="text-lg font-bold">{formatCurrency(selectedInvestment.amount)}</p>
                                                  </div>
                                                  <div>
                                                       <p className="text-sm font-medium text-slate-600">Start Date</p>
                                                       <p className="font-medium">{formatDate(selectedInvestment.startDate)}</p>
                                                  </div>
                                             </div>
                                             <div className="space-y-4">
                                                  <div>
                                                       <p className="text-sm font-medium text-slate-600">Status</p>
                                                       <Badge className={getInvestmentStatus(selectedInvestment).color}>
                                                            {getInvestmentStatus(selectedInvestment).label}
                                                       </Badge>
                                                  </div>
                                                  <div>
                                                       <p className="text-sm font-medium text-slate-600">
                                                            {selectedInvestment.status === 'active' ? 'Current ROI' : 'ROI Earned'}
                                                       </p>
                                                       <p className="text-lg font-bold text-green-600">
                                                            {formatCurrency(selectedInvestment.status === 'active' ? 
                                                                 calculateROI(selectedInvestment) : 
                                                                 (selectedInvestment.actualReturn! - selectedInvestment.amount)
                                                            )}
                                                       </p>
                                                  </div>
                                                  <div>
                                                       <p className="text-sm font-medium text-slate-600">
                                                            {selectedInvestment.status === 'active' ? 'Maturity Date' : 'Completion Date'}
                                                       </p>
                                                       <p className="font-medium">{formatDate(selectedInvestment.endDate)}</p>
                                                  </div>
                                             </div>
                                        </div>

                                        {/* Progress for Active Investments */}
                                        {selectedInvestment.status === 'active' && (
                                             <div className="space-y-3">
                                                  <div className="flex justify-between items-center">
                                                       <p className="font-medium">Investment Progress</p>
                                                       <p className="text-sm text-slate-600">
                                                            {getDaysRemaining(selectedInvestment.endDate)} days remaining
                                                       </p>
                                                  </div>
                                                  <Progress 
                                                       value={getProgressPercentage(selectedInvestment.startDate, selectedInvestment.endDate)} 
                                                       className="h-3"
                                                  />
                                                  <div className="flex justify-between text-sm text-slate-600">
                                                       <span>{Math.round(getProgressPercentage(selectedInvestment.startDate, selectedInvestment.endDate))}% Complete</span>
                                                       <span>Expected: {formatCurrency(selectedInvestment.projectedReturn)}</span>
                                                  </div>
                                             </div>
                                        )}

                                        {/* Investment Actions */}
                                        <div className="flex justify-between items-center pt-4 border-t">
                                             <div className="space-x-2">
                                                  <Button variant="outline" size="sm">
                                                       <Download className="h-4 w-4 mr-2" />
                                                       Download Statement
                                                  </Button>
                                                  {selectedInvestment.status === 'active' && (
                                                       <Button 
                                                            variant="outline" 
                                                            size="sm"
                                                            className="text-orange-600 border-orange-200 hover:bg-orange-50"
                                                            onClick={() => handleEarlyWithdrawal(selectedInvestment)}
                                                       >
                                                            <AlertTriangle className="h-4 w-4 mr-2" />
                                                            Early Withdrawal
                                                       </Button>
                                                  )}
                                             </div>
                                             <Button variant="outline" onClick={() => setShowDetailModal(false)}>
                                                  Close
                                             </Button>
                                        </div>
                                   </div>
                              </DialogContent>
                         </Dialog>
                    )}

                    {/* Early Withdrawal Modal */}
                    {selectedInvestment && (
                         <Dialog open={showWithdrawalModal} onOpenChange={setShowWithdrawalModal}>
                              <DialogContent className="max-w-md">
                                   <DialogHeader>
                                        <DialogTitle className="flex items-center space-x-2">
                                             <AlertTriangle className="h-5 w-5 text-orange-600" />
                                             <span>Early Withdrawal Request</span>
                                        </DialogTitle>
                                   </DialogHeader>

                                   <div className="space-y-4">
                                        <Alert className="border-orange-200 bg-orange-50">
                                             <AlertTriangle className="h-4 w-4 text-orange-600" />
                                             <AlertDescription className="text-orange-800">
                                                  Early withdrawal will incur penalties and may reduce your returns.
                                             </AlertDescription>
                                        </Alert>

                                        <div className="space-y-3">
                                             <div className="flex justify-between">
                                                  <span className="font-medium">Original Investment:</span>
                                                  <span>{formatCurrency(selectedInvestment.amount)}</span>
                                             </div>
                                             <div className="flex justify-between">
                                                  <span className="font-medium">Current ROI:</span>
                                                  <span className="text-green-600">
                                                       {formatCurrency(calculateROI(selectedInvestment))}
                                                  </span>
                                             </div>
                                             <div className="flex justify-between">
                                                  <span className="font-medium">Penalty Rate:</span>
                                                  <span className="text-red-600">
                                                       {(calculateEarlyWithdrawalPenalty(selectedInvestment) * 100).toFixed(0)}%
                                                  </span>
                                             </div>
                                             <div className="flex justify-between border-t pt-2">
                                                  <span className="font-bold">Net Withdrawal Amount:</span>
                                                  <span className="font-bold">
                                                       {formatCurrency(
                                                            selectedInvestment.amount + calculateROI(selectedInvestment) - 
                                                            (selectedInvestment.amount * calculateEarlyWithdrawalPenalty(selectedInvestment))
                                                       )}
                                                  </span>
                                             </div>
                                        </div>

                                        <div className="flex justify-between space-x-3">
                                             <Button 
                                                  variant="outline" 
                                                  onClick={() => setShowWithdrawalModal(false)}
                                                  className="flex-1"
                                             >
                                                  Cancel
                                             </Button>
                                             <Button 
                                                  className="flex-1 bg-red-600 hover:bg-red-700"
                                                  onClick={() => {
                                                       alert('Early withdrawal request submitted. You will be contacted within 2 business days.');
                                                       setShowWithdrawalModal(false);
                                                  }}
                                             >
                                                  Confirm Withdrawal
                                             </Button>
                                        </div>
                                   </div>
                              </DialogContent>
                         </Dialog>
                    )}
               </div>
          </DashboardLayout>
     );
}