import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  PieChart,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
  Download,
  Calendar,
  Activity
} from "lucide-react";
import {
  performanceData,
  investorInvestments,
  currentInvestor,
  getActiveInvestments,
  formatCurrency,
  formatDate,
  investmentPlans
} from "@/lib/mock-data";

export default function PortfolioPerformancePage() {
  const activeInvestments = getActiveInvestments();
  
  // Calculate portfolio metrics
  const totalPortfolioValue = currentInvestor.currentPortfolioValue;
  const totalInvested = currentInvestor.totalInvested;
  const totalROI = currentInvestor.totalROI;
  const roiPercentage = ((totalROI / totalInvested) * 100).toFixed(1);
  
  // Calculate tier distribution
  const tierDistribution = investmentPlans.map(plan => {
    const tierInvestments = investorInvestments.filter(inv => inv.tier === plan.tier);
    const totalTierAmount = tierInvestments.reduce((sum, inv) => sum + inv.amount, 0);
    const percentage = totalInvested > 0 ? (totalTierAmount / totalInvested) * 100 : 0;
    
    return {
      tier: plan.tier,
      amount: totalTierAmount,
      percentage: percentage.toFixed(1),
      count: tierInvestments.length,
      range: plan.range,
      roi: plan.roi
    };
  }).filter(tier => tier.amount > 0);

  // Recent performance data
  const recentPerformance = performanceData.slice(-6);
  const performanceChange = recentPerformance.length > 1 
    ? recentPerformance[recentPerformance.length - 1].portfolioValue - recentPerformance[recentPerformance.length - 2].portfolioValue
    : 0;
  const performanceChangePercent = recentPerformance.length > 1 
    ? ((performanceChange / recentPerformance[recentPerformance.length - 2].portfolioValue) * 100).toFixed(1)
    : 0;

  return (
    <DashboardLayout userRole="investor">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Portfolio Performance</h1>
            <p className="text-slate-600 mt-1">Track your investment performance and ROI analytics</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 sm:mt-0">
            <Button variant="outline" className="flex items-center space-x-2">
              <Download className="h-4 w-4" />
              <span>Export Report</span>
            </Button>
            <Button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700">
              <BarChart3 className="h-4 w-4" />
              <span>Analytics Dashboard</span>
            </Button>
          </div>
        </div>

        {/* Performance Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-blue-50 rounded-lg">
                  <DollarSign className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">Portfolio Value</p>
                  <p className="text-2xl font-bold text-slate-900">{formatCurrency(totalPortfolioValue)}</p>
                  <div className="flex items-center space-x-1 mt-1">
                    {performanceChange >= 0 ? (
                      <ArrowUpRight className="h-4 w-4 text-green-600" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4 text-red-600" />
                    )}
                    <span className={`text-sm font-medium ${performanceChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {performanceChangePercent}%
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-emerald-50 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">Total ROI</p>
                  <p className="text-2xl font-bold text-emerald-600">{formatCurrency(totalROI)}</p>
                  <p className="text-sm text-slate-500 mt-1">+{roiPercentage}% gain</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-amber-50 rounded-lg">
                  <Target className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">Active Investments</p>
                  <p className="text-2xl font-bold text-slate-900">{activeInvestments.length}</p>
                  <p className="text-sm text-slate-500 mt-1">Across {tierDistribution.length} tiers</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-purple-50 rounded-lg">
                  <Activity className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">Avg. ROI Rate</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {activeInvestments.length > 0 
                      ? (activeInvestments.reduce((sum, inv) => sum + inv.roi, 0) / activeInvestments.length).toFixed(1)
                      : 0}%
                  </p>
                  <p className="text-sm text-slate-500 mt-1">Expected return</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Performance Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-[600px]">
            <TabsTrigger value="overview">Performance Overview</TabsTrigger>
            <TabsTrigger value="analytics">Investment Analytics</TabsTrigger>
            <TabsTrigger value="distribution">Portfolio Distribution</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Performance Chart Placeholder */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="h-5 w-5" />
                  <span>Portfolio Growth Over Time</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80 bg-gradient-to-r from-blue-50 to-emerald-50 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <TrendingUp className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">Performance Chart</h3>
                    <p className="text-slate-600">Interactive chart showing portfolio growth over time</p>
                    <div className="mt-4 grid grid-cols-2 md:grid-cols-6 gap-4 text-center">
                      {recentPerformance.map((data, index) => (
                        <div key={index} className="p-3 bg-white rounded-lg border border-slate-200">
                          <p className="text-xs text-slate-600 mb-1">{data.month.split(' ')[0]}</p>
                          <p className="font-semibold text-slate-900">{formatCurrency(data.portfolioValue)}</p>
                          <p className="text-xs text-emerald-600">+{formatCurrency(data.roi)}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent Performance Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Monthly Performance</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recentPerformance.slice(-3).map((data, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                      <div>
                        <p className="font-medium text-slate-900">{data.month}</p>
                        <p className="text-sm text-slate-600">{data.newInvestments} new investments</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-slate-900">{formatCurrency(data.portfolioValue)}</p>
                        <p className="text-sm text-emerald-600">+{formatCurrency(data.roi)} ROI</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Investment Performance Metrics</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <p className="text-2xl font-bold text-blue-600">{currentInvestor.activeInvestments}</p>
                      <p className="text-sm text-slate-600">Active</p>
                    </div>
                    <div className="text-center p-4 bg-emerald-50 rounded-lg">
                      <p className="text-2xl font-bold text-emerald-600">{currentInvestor.completedInvestments}</p>
                      <p className="text-sm text-slate-600">Completed</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Success Rate</span>
                      <span className="font-medium">100%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Total Investments</span>
                      <span className="font-medium">{currentInvestor.activeInvestments + currentInvestor.completedInvestments}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Investment Period</span>
                      <span className="font-medium">12 months</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>ROI Analysis by Tier</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {tierDistribution.map((tier) => (
                    <div key={tier.tier} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Badge variant="secondary">Tier {tier.tier}</Badge>
                          <span className="text-sm text-slate-600">{tier.range}</span>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-slate-900">{formatCurrency(tier.amount)}</p>
                          <p className="text-sm text-slate-600">{tier.roi} ROI</p>
                        </div>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full transition-all" 
                          style={{ width: `${tier.percentage}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-slate-600">{tier.percentage}% of portfolio</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Investment Timeline</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {activeInvestments.map((investment) => (
                    <div key={investment.id} className="p-4 border border-slate-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="secondary">Tier {investment.tier}</Badge>
                        <span className="text-sm text-slate-600">{investment.daysRemaining} days left</span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-slate-600">Amount</span>
                          <span className="font-medium">{formatCurrency(investment.amount)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-600">Current Value</span>
                          <span className="font-medium text-green-600">{formatCurrency(investment.currentValue)}</span>
                        </div>
                        <div className="w-full bg-slate-200 rounded-full h-2">
                          <div 
                            className="bg-emerald-600 h-2 rounded-full transition-all" 
                            style={{ width: `${investment.progress}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="distribution" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <PieChart className="h-5 w-5" />
                    <span>Portfolio Distribution</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-gradient-to-br from-slate-50 to-blue-50 rounded-lg flex items-center justify-center mb-6">
                    <div className="text-center">
                      <PieChart className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                      <p className="text-slate-600">Portfolio Distribution Chart</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    {tierDistribution.map((tier) => (
                      <div key={tier.tier} className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`w-3 h-3 rounded-full bg-blue-${(tier.tier * 100) + 100}`}></div>
                          <span className="font-medium">Tier {tier.tier}</span>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{tier.percentage}%</p>
                          <p className="text-sm text-slate-600">{formatCurrency(tier.amount)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Investment Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="text-center p-6 bg-gradient-to-r from-blue-50 to-emerald-50 rounded-lg">
                    <p className="text-3xl font-bold text-slate-900 mb-2">{formatCurrency(totalPortfolioValue)}</p>
                    <p className="text-slate-600 mb-4">Total Portfolio Value</p>
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <p className="text-lg font-semibold text-blue-600">{formatCurrency(totalInvested)}</p>
                        <p className="text-xs text-slate-600">Invested</p>
                      </div>
                      <div>
                        <p className="text-lg font-semibold text-emerald-600">{formatCurrency(totalROI)}</p>
                        <p className="text-xs text-slate-600">Returns</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-slate-900">Quick Stats</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-slate-600">Average Investment</span>
                        <span className="font-medium">
                          {formatCurrency(totalInvested / (currentInvestor.activeInvestments + currentInvestor.completedInvestments))}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Best Performing Tier</span>
                        <span className="font-medium">
                          Tier {tierDistribution.reduce((best, current) => 
                            parseFloat(current.roi) > parseFloat(best.roi) ? current : best, tierDistribution[0] || {roi: '0%', tier: 'N/A'}
                          ).tier}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600">Investment Horizon</span>
                        <span className="font-medium">Long Term</span>
                      </div>
                    </div>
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