import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  TrendingUp,
  DollarSign,
  Calendar,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  CheckCircle,
  Plus,
  Eye,
  Download
} from "lucide-react";
import Link from "next/link";
import {
  investorInvestments,
  getActiveInvestments,
  getCompletedInvestments,
  getInvestmentPlan,
  formatCurrency,
  formatDate,
  currentInvestor
} from "@/lib/mock-data";

export default function MyInvestmentsPage() {
  const activeInvestments = getActiveInvestments();
  const completedInvestments = getCompletedInvestments();
  const totalActiveValue = activeInvestments.reduce((sum, inv) => sum + inv.currentValue, 0);
  const totalActiveROI = activeInvestments.reduce((sum, inv) => sum + inv.roiAmount, 0);

  return (
    <DashboardLayout userRole="investor">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">My Investments</h1>
            <p className="text-slate-600 mt-1">Manage and track your active and completed investments</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 sm:mt-0">
            <Button variant="outline" className="flex items-center space-x-2">
              <Download className="h-4 w-4" />
              <span>Export Report</span>
            </Button>
            <Link href="/dashboard/investor/tiers">
              <Button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4" />
                <span>New Investment</span>
              </Button>
            </Link>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-blue-50 rounded-lg">
                  <Target className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">Active Investments</p>
                  <p className="text-2xl font-bold text-slate-900">{activeInvestments.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-green-50 rounded-lg">
                  <DollarSign className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">Active Value</p>
                  <p className="text-2xl font-bold text-slate-900">{formatCurrency(totalActiveValue)}</p>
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
                  <p className="text-sm font-medium text-slate-600">Projected ROI</p>
                  <p className="text-2xl font-bold text-slate-900">{formatCurrency(totalActiveROI)}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-amber-50 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">Completed</p>
                  <p className="text-2xl font-bold text-slate-900">{completedInvestments.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Investment Tabs */}
        <Tabs defaultValue="active" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 lg:w-[400px]">
            <TabsTrigger value="active">Active Investments</TabsTrigger>
            <TabsTrigger value="completed">Investment History</TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-4">
            {activeInvestments.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <Target className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">No Active Investments</h3>
                  <p className="text-slate-600 mb-4">Start investing to build your portfolio</p>
                  <Link href="/dashboard/investor/tiers">
                    <Button className="bg-blue-600 hover:bg-blue-700">
                      <Plus className="h-4 w-4 mr-2" />
                      Start Investing
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-6">
                {activeInvestments.map((investment) => {
                  const plan = getInvestmentPlan(investment.tier);
                  return (
                    <Card key={investment.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader className="pb-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <Badge variant="secondary" className="bg-blue-50 text-blue-700 border-blue-200">
                              Tier {investment.tier}
                            </Badge>
                            <Badge variant="outline" className="text-green-700 border-green-200 bg-green-50">
                              Active
                            </Badge>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </Button>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        {/* Investment Overview */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <p className="text-sm text-slate-600">Investment Amount</p>
                            <p className="text-lg font-semibold text-slate-900">{formatCurrency(investment.amount)}</p>
                          </div>
                          <div>
                            <p className="text-sm text-slate-600">Current Value</p>
                            <div className="flex items-center space-x-2">
                              <p className="text-lg font-semibold text-green-600">{formatCurrency(investment.currentValue)}</p>
                              <ArrowUpRight className="h-4 w-4 text-green-600" />
                            </div>
                          </div>
                          <div>
                            <p className="text-sm text-slate-600">Expected ROI</p>
                            <p className="text-lg font-semibold text-emerald-600">
                              {formatCurrency(investment.roiAmount)} ({investment.roi}%)
                            </p>
                          </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-slate-600">Investment Progress</span>
                            <span className="font-medium text-slate-900">{investment.progress}%</span>
                          </div>
                          <Progress value={investment.progress} className="h-2" />
                        </div>

                        {/* Timeline Info */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-200">
                          <div className="flex items-center space-x-3">
                            <Calendar className="h-4 w-4 text-slate-500" />
                            <div>
                              <p className="text-xs text-slate-600">Start Date</p>
                              <p className="text-sm font-medium text-slate-900">{formatDate(investment.startDate)}</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-3">
                            <Clock className="h-4 w-4 text-slate-500" />
                            <div>
                              <p className="text-xs text-slate-600">Days Remaining</p>
                              <p className="text-sm font-medium text-slate-900">{investment.daysRemaining} days</p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-3">
                            <Target className="h-4 w-4 text-slate-500" />
                            <div>
                              <p className="text-xs text-slate-600">Maturity Date</p>
                              <p className="text-sm font-medium text-slate-900">{formatDate(investment.endDate)}</p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </TabsContent>

          <TabsContent value="completed" className="space-y-4">
            {completedInvestments.length === 0 ? (
              <Card>
                <CardContent className="p-12 text-center">
                  <CheckCircle className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">No Completed Investments</h3>
                  <p className="text-slate-600">Your completed investments will appear here</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-6">
                {completedInvestments.map((investment) => {
                  const plan = getInvestmentPlan(investment.tier);
                  return (
                    <Card key={investment.id} className="hover:shadow-lg transition-shadow">
                      <CardHeader className="pb-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <Badge variant="secondary" className="bg-slate-50 text-slate-700 border-slate-200">
                              Tier {investment.tier}
                            </Badge>
                            <Badge variant="outline" className="text-emerald-700 border-emerald-200 bg-emerald-50">
                              Completed
                            </Badge>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button variant="outline" size="sm">
                              <Download className="h-4 w-4 mr-2" />
                              Download Certificate
                            </Button>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                          <div>
                            <p className="text-sm text-slate-600">Investment Amount</p>
                            <p className="text-lg font-semibold text-slate-900">{formatCurrency(investment.amount)}</p>
                          </div>
                          <div>
                            <p className="text-sm text-slate-600">Final Value</p>
                            <p className="text-lg font-semibold text-slate-900">{formatCurrency(investment.currentValue)}</p>
                          </div>
                          <div>
                            <p className="text-sm text-slate-600">ROI Earned</p>
                            <p className="text-lg font-semibold text-emerald-600">+{formatCurrency(investment.roiAmount)}</p>
                          </div>
                          <div>
                            <p className="text-sm text-slate-600">Duration</p>
                            <p className="text-lg font-semibold text-slate-900">{plan?.duration}</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                          <div className="flex items-center space-x-3">
                            <Calendar className="h-4 w-4 text-slate-500" />
                            <span className="text-sm text-slate-600">
                              {formatDate(investment.startDate)} - {formatDate(investment.endDate)}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2 text-emerald-600">
                            <CheckCircle className="h-4 w-4" />
                            <span className="text-sm font-medium">ROI Paid Out</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
} 