import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp, 
  DollarSign, 
  PieChart, 
  Target,
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  Clock,
  Activity,
  AlertCircle,
  CheckCircle,
  Download,
  Plus
} from "lucide-react";

const investmentTiers = [
  { tier: 1, range: "$5K - $10K", duration: "30 Days", roi: "10%", minInvestment: 5000 },
  { tier: 2, range: "$10K - $25K", duration: "60 Days", roi: "15%", minInvestment: 10000 },
  { tier: 3, range: "$25K - $50K", duration: "90 Days", roi: "20%", minInvestment: 25000 },
  { tier: 4, range: "$50K - $100K", duration: "150 Days", roi: "25%", minInvestment: 50000 },
  { tier: 5, range: "$100K - $500K", duration: "210 Days", roi: "30%", minInvestment: 100000 },
  { tier: 6, range: "$500K - $1M", duration: "300 Days", roi: "35%", minInvestment: 500000 },
  { tier: 7, range: "$1M - $5M", duration: "365 Days", roi: "40%", minInvestment: 1000000 },
  { tier: 8, range: "$5M - $10M", duration: "510 Days", roi: "45%", minInvestment: 5000000 },
];

export default function InvestorDashboard() {
  return (
    <DashboardLayout userRole="investor">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Investment Portfolio</h1>
            <p className="text-slate-600 mt-1">Track your investments and manage your portfolio</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 sm:mt-0">
            <Button variant="outline" className="flex items-center space-x-2">
              <Download className="h-4 w-4" />
              <span>Export Statement</span>
            </Button>
            <Button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700">
              <Plus className="h-4 w-4" />
              <span>New Investment</span>
            </Button>
          </div>
        </div>

        {/* Investment Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-l-4 border-l-blue-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Total Investment</CardTitle>
              <DollarSign className="h-5 w-5 text-blue-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">$2,450,000</div>
              <p className="text-xs text-slate-500 flex items-center mt-1">
                <ArrowUpRight className="h-3 w-3 text-green-600 mr-1" />
                +12.5% from last period
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-green-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Current Value</CardTitle>
              <TrendingUp className="h-5 w-5 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">$2,695,000</div>
              <p className="text-xs text-slate-500 flex items-center mt-1">
                <ArrowUpRight className="h-3 w-3 text-green-600 mr-1" />
                +10.0% portfolio growth
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-purple-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Total ROI</CardTitle>
              <Target className="h-5 w-5 text-purple-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">$245,000</div>
              <p className="text-xs text-slate-500 flex items-center mt-1">
                <ArrowUpRight className="h-3 w-3 text-green-600 mr-1" />
                15.2% average return
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-orange-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">Active Investments</CardTitle>
              <PieChart className="h-5 w-5 text-orange-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">12</div>
              <p className="text-xs text-slate-500 mt-1">
                Across 5 different tiers
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Investment Tiers Overview */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Target className="h-5 w-5 text-blue-600" />
              <span>Investment Tiers Overview</span>
            </CardTitle>
            <p className="text-sm text-slate-600">Available investment plans with ROI potential</p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {investmentTiers.slice(0, 4).map((tier) => (
                <div key={tier.tier} className="p-4 border border-slate-200 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline" className="text-xs font-medium">
                      Tier {tier.tier}
                    </Badge>
                    <span className="text-lg font-bold text-green-600">{tier.roi}</span>
                  </div>
                  <p className="text-sm font-medium text-slate-900">{tier.range}</p>
                  <p className="text-xs text-slate-500">{tier.duration}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 text-center">
              <Button variant="outline" size="sm">
                View All 8 Tiers
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Investments & Portfolio Performance */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Activity className="h-5 w-5 text-blue-600" />
                <span>Recent Investments</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { 
                    tier: "Tier 5", 
                    amount: "$500,000", 
                    status: "Active", 
                    roi: "+30%", 
                    progress: 65,
                    daysLeft: 85
                  },
                  { 
                    tier: "Tier 3", 
                    amount: "$75,000", 
                    status: "Active", 
                    roi: "+20%", 
                    progress: 80,
                    daysLeft: 18
                  },
                  { 
                    tier: "Tier 2", 
                    amount: "$25,000", 
                    status: "Maturing", 
                    roi: "+15%", 
                    progress: 95,
                    daysLeft: 5
                  },
                ].map((investment, index) => (
                  <div key={index} className="p-4 border border-slate-200 rounded-lg space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-slate-900">{investment.tier} Investment</p>
                        <p className="text-sm text-slate-500">{investment.amount}</p>
                      </div>
                      <div className="text-right">
                        <Badge 
                          variant={investment.status === 'Maturing' ? 'default' : 'secondary'}
                          className={investment.status === 'Maturing' ? 'bg-orange-100 text-orange-700' : ''}
                        >
                          {investment.status}
                        </Badge>
                        <p className="text-sm font-medium text-green-600 mt-1">{investment.roi} ROI</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-500">Progress</span>
                        <span className="text-slate-700">{investment.daysLeft} days left</span>
                      </div>
                      <Progress value={investment.progress} className="h-2" />
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4">
                View All Investments
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <PieChart className="h-5 w-5 text-blue-600" />
                <span>Portfolio Allocation</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                    <span className="text-sm font-medium">Tier 5-8 (High Value)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-slate-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                    </div>
                    <span className="text-sm font-medium text-slate-900">65%</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-sm font-medium">Tier 3-4 (Medium)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-slate-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '25%' }}></div>
                    </div>
                    <span className="text-sm font-medium text-slate-900">25%</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                    <span className="text-sm font-medium">Tier 1-2 (Entry)</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-24 bg-slate-200 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '10%' }}></div>
                    </div>
                    <span className="text-sm font-medium text-slate-900">10%</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-slate-50 rounded-lg">
                <div className="flex items-center space-x-2 mb-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span className="text-sm font-medium text-slate-900">Portfolio Health</span>
                </div>
                <p className="text-xs text-slate-600">
                  Well-diversified across multiple tiers with strong ROI potential
                </p>
              </div>
              
              <Button variant="outline" className="w-full mt-4">
                View Detailed Analysis
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Withdrawal Status & Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Wallet className="h-5 w-5 text-blue-600" />
                <span>Withdrawal Requests</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { amount: "$50,000", status: "Processing", date: "2 days ago", color: "yellow" },
                  { amount: "$25,000", status: "Completed", date: "1 week ago", color: "green" },
                  { amount: "$15,000", status: "Pending", date: "3 days ago", color: "blue" },
                ].map((withdrawal, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border border-slate-200 rounded-lg">
                    <div>
                      <p className="font-medium text-slate-900">{withdrawal.amount}</p>
                      <p className="text-xs text-slate-500">{withdrawal.date}</p>
                    </div>
                    <Badge 
                      variant="outline"
                      className={
                        withdrawal.color === 'green' ? 'border-green-200 text-green-700 bg-green-50' :
                        withdrawal.color === 'yellow' ? 'border-yellow-200 text-yellow-700 bg-yellow-50' :
                        'border-blue-200 text-blue-700 bg-blue-50'
                      }
                    >
                      {withdrawal.status}
                    </Badge>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700">
                Request Withdrawal
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2 hover:bg-blue-50">
                  <DollarSign className="h-6 w-6 text-blue-600" />
                  <span className="text-sm font-medium">New Investment</span>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2 hover:bg-green-50">
                  <TrendingUp className="h-6 w-6 text-green-600" />
                  <span className="text-sm font-medium">Performance</span>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2 hover:bg-purple-50">
                  <Download className="h-6 w-6 text-purple-600" />
                  <span className="text-sm font-medium">Statements</span>
                </Button>
                <Button variant="outline" className="h-20 flex flex-col items-center justify-center space-y-2 hover:bg-orange-50">
                  <Wallet className="h-6 w-6 text-orange-600" />
                  <span className="text-sm font-medium">Withdraw</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
} 