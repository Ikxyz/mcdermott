import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
     TrendingUp,
     TrendingDown,
     DollarSign,
     PieChart,
     BarChart3,
     Target,
     ArrowUpRight,
     ArrowDownRight,
     Calendar,
     Download,
     Activity,
     Percent,
     Clock
} from "lucide-react";
import { mockInvestments, investmentTiers, currentInvestor, calculateROI, mockTransactions } from "@/lib/mock-data";

export default function PortfolioPerformancePage() {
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

     // Performance calculations
     const totalInvested = currentInvestor.totalInvested;
     const currentBalance = currentInvestor.currentBalance;
     const totalROI = currentBalance - totalInvested;
     const roiPercentage = ((totalROI / totalInvested) * 100);

     const activeInvestments = mockInvestments.filter(inv => inv.status === 'active');
     const completedInvestments = mockInvestments.filter(inv => inv.status === 'completed');

     // Tier distribution
     const tierDistribution = investmentTiers.map(tier => {
          const tierInvestments = mockInvestments.filter(inv => inv.tier === tier.tier);
          const totalAmount = tierInvestments.reduce((sum, inv) => sum + inv.amount, 0);
          const percentage = totalInvested > 0 ? (totalAmount / totalInvested) * 100 : 0;

          return {
               tier: tier.tier,
               amount: totalAmount,
               percentage,
               count: tierInvestments.length,
               roi: tier.roi
          };
     }).filter(tier => tier.amount > 0);

     // Monthly performance (mock data for chart simulation)
     const monthlyPerformance = [
          { month: 'Jan', invested: 35000, returns: 7000 },
          { month: 'Feb', invested: 35000, returns: 7000 },
          { month: 'Mar', invested: 35000, returns: 7000 },
          { month: 'Apr', invested: 35000, returns: 7000 },
          { month: 'May', invested: 35000, returns: 7000 },
          { month: 'Jun', invested: 185000, returns: 7000 },
          { month: 'Jul', invested: 185000, returns: 15000 },
          { month: 'Aug', invested: 185000, returns: 22000 },
          { month: 'Sep', invested: 260000, returns: 30000 },
          { month: 'Oct', invested: 260000, returns: 40000 },
          { month: 'Nov', invested: 285000, returns: 50000 },
          { month: 'Dec', invested: 285000, returns: 57750 }
     ];

     return (
          <DashboardLayout userRole="investor">
               <div className="space-y-8">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                         <div>
                              <h1 className="text-3xl font-bold text-slate-900">Portfolio Performance</h1>
                              <p className="text-slate-600 mt-1">Track your investment returns and analytics</p>
                         </div>
                         <Button variant="outline" className="flex items-center space-x-2 mt-4 sm:mt-0">
                              <Download className="h-4 w-4" />
                              <span>Export Report</span>
                         </Button>
                    </div>

                    {/* Performance Overview Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                         <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-blue-100">
                              <CardContent className="p-6">
                                   <div className="flex items-center justify-between">
                                        <div>
                                             <p className="text-sm font-medium text-blue-700">Total ROI</p>
                                             <p className="text-2xl font-bold text-blue-900">{formatCurrency(totalROI)}</p>
                                             <p className="text-xs text-blue-600 mt-1">+{roiPercentage.toFixed(1)}% overall</p>
                                        </div>
                                        <ArrowUpRight className="h-8 w-8 text-blue-600" />
                                   </div>
                              </CardContent>
                         </Card>

                         <Card className="border-green-200 bg-gradient-to-br from-green-50 to-green-100">
                              <CardContent className="p-6">
                                   <div className="flex items-center justify-between">
                                        <div>
                                             <p className="text-sm font-medium text-green-700">Portfolio Value</p>
                                             <p className="text-2xl font-bold text-green-900">{formatCurrency(currentBalance)}</p>
                                             <p className="text-xs text-green-600 mt-1">Current worth</p>
                                        </div>
                                        <TrendingUp className="h-8 w-8 text-green-600" />
                                   </div>
                              </CardContent>
                         </Card>

                         <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-purple-100">
                              <CardContent className="p-6">
                                   <div className="flex items-center justify-between">
                                        <div>
                                             <p className="text-sm font-medium text-purple-700">Active Investments</p>
                                             <p className="text-2xl font-bold text-purple-900">{activeInvestments.length}</p>
                                             <p className="text-xs text-purple-600 mt-1">Currently earning</p>
                                        </div>
                                        <Activity className="h-8 w-8 text-purple-600" />
                                   </div>
                              </CardContent>
                         </Card>

                         <Card className="border-orange-200 bg-gradient-to-br from-orange-50 to-orange-100">
                              <CardContent className="p-6">
                                   <div className="flex items-center justify-between">
                                        <div>
                                             <p className="text-sm font-medium text-orange-700">Avg ROI Rate</p>
                                             <p className="text-2xl font-bold text-orange-900">{(roiPercentage).toFixed(1)}%</p>
                                             <p className="text-xs text-orange-600 mt-1">Weighted average</p>
                                        </div>
                                        <Percent className="h-8 w-8 text-orange-600" />
                                   </div>
                              </CardContent>
                         </Card>
                    </div>

                    {/* Performance Tabs */}
                    <Tabs defaultValue="overview" className="space-y-6">
                         <TabsList className="grid w-full grid-cols-4">
                              <TabsTrigger value="overview">Overview</TabsTrigger>
                              <TabsTrigger value="distribution">Distribution</TabsTrigger>
                              <TabsTrigger value="timeline">Timeline</TabsTrigger>
                              <TabsTrigger value="analytics">Analytics</TabsTrigger>
                         </TabsList>

                         {/* Overview Tab */}
                         <TabsContent value="overview" className="space-y-6">
                              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                   {/* Performance Chart Placeholder */}
                                   <Card>
                                        <CardHeader>
                                             <CardTitle className="flex items-center space-x-2">
                                                  <BarChart3 className="h-5 w-5" />
                                                  <span>Monthly Performance</span>
                                             </CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                             <div className="h-64 bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg flex items-center justify-center">
                                                  <div className="text-center">
                                                       <BarChart3 className="h-12 w-12 text-slate-400 mx-auto mb-2" />
                                                       <p className="text-slate-600">Performance chart visualization</p>
                                                       <p className="text-sm text-slate-500">Shows monthly investment returns</p>
                                                  </div>
                                             </div>
                                        </CardContent>
                                   </Card>

                                   {/* ROI Breakdown */}
                                   <Card>
                                        <CardHeader>
                                             <CardTitle className="flex items-center space-x-2">
                                                  <PieChart className="h-5 w-5" />
                                                  <span>ROI Breakdown by Tier</span>
                                             </CardTitle>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                             {tierDistribution.map((tier) => (
                                                  <div key={tier.tier} className="space-y-2">
                                                       <div className="flex justify-between items-center">
                                                            <div className="flex items-center space-x-3">
                                                                 <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                                                                      <span className="text-white text-sm font-bold">T{tier.tier}</span>
                                                                 </div>
                                                                 <div>
                                                                      <p className="font-medium">Tier {tier.tier}</p>
                                                                      <p className="text-sm text-slate-600">{tier.roi} ROI • {tier.count} investments</p>
                                                                 </div>
                                                            </div>
                                                            <div className="text-right">
                                                                 <p className="font-semibold">{formatCurrency(tier.amount)}</p>
                                                                 <p className="text-sm text-slate-600">{tier.percentage.toFixed(1)}%</p>
                                                            </div>
                                                       </div>
                                                       <Progress value={tier.percentage} className="h-2" />
                                                  </div>
                                             ))}
                                        </CardContent>
                                   </Card>
                              </div>

                              {/* Recent Performance */}
                              <Card>
                                   <CardHeader>
                                        <CardTitle>Recent Investment Performance</CardTitle>
                                   </CardHeader>
                                   <CardContent>
                                        <div className="space-y-4">
                                             {activeInvestments.slice(0, 3).map((investment) => {
                                                  const tier = investmentTiers.find(t => t.tier === investment.tier)!;
                                                  const currentROI = calculateROI(investment);
                                                  const roiPercentage = (currentROI / investment.amount) * 100;

                                                  return (
                                                       <div key={investment.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                                                            <div className="flex items-center space-x-4">
                                                                 <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                                                                      <span className="text-white font-bold text-sm">T{tier.tier}</span>
                                                                 </div>
                                                                 <div>
                                                                      <p className="font-medium">Tier {tier.tier} Investment</p>
                                                                      <p className="text-sm text-slate-600">Started {formatDate(investment.startDate)}</p>
                                                                 </div>
                                                            </div>
                                                            <div className="text-right">
                                                                 <p className="font-semibold text-green-600">{formatCurrency(currentROI)}</p>
                                                                 <p className="text-sm text-slate-600">+{roiPercentage.toFixed(1)}%</p>
                                                            </div>
                                                       </div>
                                                  );
                                             })}
                                        </div>
                                   </CardContent>
                              </Card>
                         </TabsContent>

                         {/* Distribution Tab */}
                         <TabsContent value="distribution" className="space-y-6">
                              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                                   {/* Portfolio Allocation */}
                                   <Card>
                                        <CardHeader>
                                             <CardTitle>Portfolio Allocation</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                             <div className="space-y-4">
                                                  {tierDistribution.map((tier) => (
                                                       <div key={tier.tier} className="space-y-3">
                                                            <div className="flex justify-between items-center">
                                                                 <div className="flex items-center space-x-3">
                                                                      <div className="w-6 h-6 bg-blue-600 rounded"></div>
                                                                      <span className="font-medium">Tier {tier.tier}</span>
                                                                 </div>
                                                                 <span className="text-sm text-slate-600">{tier.percentage.toFixed(1)}%</span>
                                                            </div>
                                                            <Progress value={tier.percentage} className="h-3" />
                                                            <div className="flex justify-between text-sm text-slate-600">
                                                                 <span>{formatCurrency(tier.amount)}</span>
                                                                 <span>{tier.count} investment{tier.count !== 1 ? 's' : ''}</span>
                                                            </div>
                                                       </div>
                                                  ))}
                                             </div>
                                        </CardContent>
                                   </Card>

                                   {/* Risk Distribution */}
                                   <Card>
                                        <CardHeader>
                                             <CardTitle>Risk & Return Distribution</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                             <div className="space-y-4">
                                                  {tierDistribution.map((tier) => {
                                                       const riskLevel = tier.tier <= 2 ? 'Low' : tier.tier <= 5 ? 'Medium' : 'High';
                                                       const riskColor = tier.tier <= 2 ? 'text-green-600' : tier.tier <= 5 ? 'text-yellow-600' : 'text-red-600';

                                                       return (
                                                            <div key={tier.tier} className="p-4 bg-slate-50 rounded-lg">
                                                                 <div className="flex justify-between items-start mb-2">
                                                                      <div>
                                                                           <p className="font-medium">Tier {tier.tier}</p>
                                                                           <p className={`text-sm ${riskColor}`}>{riskLevel} Risk</p>
                                                                      </div>
                                                                      <div className="text-right">
                                                                           <p className="font-semibold">{tier.roi}</p>
                                                                           <p className="text-sm text-slate-600">Expected ROI</p>
                                                                      </div>
                                                                 </div>
                                                                 <div className="flex justify-between text-sm text-slate-600">
                                                                      <span>{formatCurrency(tier.amount)} invested</span>
                                                                      <span>{tier.percentage.toFixed(1)}% of portfolio</span>
                                                                 </div>
                                                            </div>
                                                       );
                                                  })}
                                             </div>
                                        </CardContent>
                                   </Card>
                              </div>
                         </TabsContent>

                         {/* Timeline Tab */}
                         <TabsContent value="timeline" className="space-y-6">
                              <Card>
                                   <CardHeader>
                                        <CardTitle className="flex items-center space-x-2">
                                             <Calendar className="h-5 w-5" />
                                             <span>Investment Timeline</span>
                                        </CardTitle>
                                   </CardHeader>
                                   <CardContent>
                                        <div className="space-y-6">
                                             {mockInvestments.sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime()).map((investment, index) => {
                                                  const tier = investmentTiers.find(t => t.tier === investment.tier)!;
                                                  const isLast = index === mockInvestments.length - 1;
                                                  const currentROI = investment.status === 'completed' ? (investment.actualReturn! - investment.amount) : calculateROI(investment);

                                                  return (
                                                       <div key={investment.id} className="flex items-start space-x-4">
                                                            <div className="flex flex-col items-center">
                                                                 <div className={`w-4 h-4 rounded-full ${investment.status === 'completed' ? 'bg-green-600' : 'bg-blue-600'}`}></div>
                                                                 {!isLast && <div className="w-px h-12 bg-slate-200 mt-2"></div>}
                                                            </div>
                                                            <div className="flex-1 pb-6">
                                                                 <div className="flex items-center justify-between">
                                                                      <div>
                                                                           <p className="font-medium">Tier {tier.tier} Investment</p>
                                                                           <p className="text-sm text-slate-600">{formatDate(investment.startDate)}</p>
                                                                      </div>
                                                                      <div className="text-right">
                                                                           <p className="font-semibold">{formatCurrency(investment.amount)}</p>
                                                                           <p className="text-sm text-green-600">+{formatCurrency(currentROI)} ROI</p>
                                                                      </div>
                                                                 </div>
                                                                 <Badge className={`mt-2 ${investment.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                                                                      {investment.status === 'completed' ? 'Completed' : 'Active'}
                                                                 </Badge>
                                                            </div>
                                                       </div>
                                                  );
                                             })}
                                        </div>
                                   </CardContent>
                              </Card>
                         </TabsContent>

                         {/* Analytics Tab */}
                         <TabsContent value="analytics" className="space-y-6">
                              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                                   {/* Performance Metrics */}
                                   <Card>
                                        <CardHeader>
                                             <CardTitle>Performance Metrics</CardTitle>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                             <div className="flex justify-between">
                                                  <span className="text-slate-600">Best Performing Tier</span>
                                                  <span className="font-semibold">Tier 3 (20%)</span>
                                             </div>
                                             <div className="flex justify-between">
                                                  <span className="text-slate-600">Average Investment</span>
                                                  <span className="font-semibold">{formatCurrency(totalInvested / mockInvestments.length)}</span>
                                             </div>
                                             <div className="flex justify-between">
                                                  <span className="text-slate-600">Total Transactions</span>
                                                  <span className="font-semibold">{mockTransactions.length}</span>
                                             </div>
                                             <div className="flex justify-between">
                                                  <span className="text-slate-600">Portfolio Diversity</span>
                                                  <span className="font-semibold">{tierDistribution.length} Tiers</span>
                                             </div>
                                        </CardContent>
                                   </Card>

                                   {/* Growth Metrics */}
                                   <Card>
                                        <CardHeader>
                                             <CardTitle>Growth Analysis</CardTitle>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                             <div className="flex justify-between">
                                                  <span className="text-slate-600">Monthly Growth Rate</span>
                                                  <span className="font-semibold text-green-600">+12.4%</span>
                                             </div>
                                             <div className="flex justify-between">
                                                  <span className="text-slate-600">YTD Performance</span>
                                                  <span className="font-semibold text-green-600">+{roiPercentage.toFixed(1)}%</span>
                                             </div>
                                             <div className="flex justify-between">
                                                  <span className="text-slate-600">Best Month</span>
                                                  <span className="font-semibold">November 2024</span>
                                             </div>
                                             <div className="flex justify-between">
                                                  <span className="text-slate-600">Compound Growth</span>
                                                  <span className="font-semibold text-green-600">Positive</span>
                                             </div>
                                        </CardContent>
                                   </Card>

                                   {/* Risk Analysis */}
                                   <Card>
                                        <CardHeader>
                                             <CardTitle>Risk Analysis</CardTitle>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                             <div className="flex justify-between">
                                                  <span className="text-slate-600">Risk Level</span>
                                                  <span className="font-semibold text-yellow-600">Medium</span>
                                             </div>
                                             <div className="flex justify-between">
                                                  <span className="text-slate-600">Diversification Score</span>
                                                  <span className="font-semibold">8.5/10</span>
                                             </div>
                                             <div className="flex justify-between">
                                                  <span className="text-slate-600">High-Risk Allocation</span>
                                                  <span className="font-semibold">{tierDistribution.filter(t => t.tier > 5).reduce((sum, t) => sum + t.percentage, 0).toFixed(1)}%</span>
                                             </div>
                                             <div className="flex justify-between">
                                                  <span className="text-slate-600">Stability Rating</span>
                                                  <span className="font-semibold text-green-600">Excellent</span>
                                             </div>
                                        </CardContent>
                                   </Card>
                              </div>
                         </TabsContent>
                    </Tabs>
               </div>
          </DashboardLayout>
     );
}