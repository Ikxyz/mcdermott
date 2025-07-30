import Link from "next/link";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
     Eye
} from "lucide-react";
import { mockInvestments, investmentTiers, getInvestmentStatus, calculateROI, currentInvestor } from "@/lib/mock-data";

export default function MyInvestmentsPage() {
     const activeInvestments = mockInvestments.filter(inv => inv.status === 'active');
     const completedInvestments = mockInvestments.filter(inv => inv.status === 'completed');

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
                                                            <Button variant="outline" size="sm" className="flex items-center space-x-1">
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
                                                            <Button variant="outline" size="sm" className="flex items-center space-x-1">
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
                                                            <Button variant="outline" size="sm" className="flex items-center space-x-1">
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
               </div>
          </DashboardLayout>
     );
}