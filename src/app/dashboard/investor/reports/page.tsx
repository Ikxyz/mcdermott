"use client";

import { useState } from "react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  FileText,
  Download,
  Calendar,
  BarChart3,
  PieChart,
  TrendingUp,
  DollarSign,
  Clock,
  CheckCircle,
  Eye,
  Printer,
  Mail,
  Filter
} from "lucide-react";
import {
  investorInvestments,
  transactions,
  withdrawalRequests,
  performanceData,
  currentInvestor,
  formatCurrency,
  formatDate,
  getRecentTransactions
} from "@/lib/mock-data";

export default function StatementsReportsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("12months");
  const [selectedReportType, setSelectedReportType] = useState("comprehensive");
  const [isGenerating, setIsGenerating] = useState(false);

  const recentTransactions = getRecentTransactions(10);
  const completedInvestments = investorInvestments.filter(inv => inv.status === 'completed');
  const activeInvestments = investorInvestments.filter(inv => inv.status === 'active');

  const reportTypes = [
    {
      id: "comprehensive",
      name: "Comprehensive Portfolio Report",
      description: "Complete overview of all investments, transactions, and performance",
      icon: BarChart3,
      size: "15-25 pages"
    },
    {
      id: "investment",
      name: "Investment Summary",
      description: "Details of all active and completed investments",
      icon: PieChart,
      size: "8-12 pages"
    },
    {
      id: "performance",
      name: "Performance Report",
      description: "ROI analysis, growth charts, and performance metrics",
      icon: TrendingUp,
      size: "10-15 pages"
    },
    {
      id: "transactions",
      name: "Transaction History",
      description: "Complete record of all transactions and withdrawals",
      icon: FileText,
      size: "5-10 pages"
    },
    {
      id: "tax",
      name: "Tax Statement",
      description: "Tax-ready document with all necessary investment details",
      icon: DollarSign,
      size: "3-5 pages"
    }
  ];

  const availableStatements = [
    {
      id: "2024-q4",
      title: "Q4 2024 Investment Statement",
      period: "Oct - Dec 2024",
      type: "Quarterly",
      generated: "2024-12-01",
      status: "ready",
      fileSize: "2.3 MB"
    },
    {
      id: "2024-q3",
      title: "Q3 2024 Investment Statement",
      period: "Jul - Sep 2024",
      type: "Quarterly",
      generated: "2024-09-30",
      status: "ready",
      fileSize: "1.8 MB"
    },
    {
      id: "2024-annual",
      title: "2024 Annual Report",
      period: "Jan - Dec 2024",
      type: "Annual",
      generated: "2024-11-15",
      status: "ready",
      fileSize: "4.7 MB"
    },
    {
      id: "2024-tax",
      title: "2024 Tax Document",
      period: "Tax Year 2024",
      type: "Tax",
      generated: "2024-12-15",
      status: "ready",
      fileSize: "1.2 MB"
    }
  ];

  const handleGenerateReport = async () => {
    setIsGenerating(true);
    
    // Simulate PDF generation
    setTimeout(() => {
      setIsGenerating(false);
      alert(`${reportTypes.find(r => r.id === selectedReportType)?.name} has been generated successfully!`);
    }, 3000);
  };

  const handleDownloadStatement = (statementId: string) => {
    // Simulate download
    const statement = availableStatements.find(s => s.id === statementId);
    alert(`Downloading ${statement?.title}...`);
  };

  const getStatusColor = (status: string) => {
    return status === 'ready' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-amber-50 text-amber-700 border-amber-200';
  };

  return (
    <DashboardLayout userRole="investor">
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Statements & Reports</h1>
            <p className="text-slate-600 mt-1">Generate and download your investment reports and statements</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 sm:mt-0">
            <Button variant="outline" className="flex items-center space-x-2">
              <Mail className="h-4 w-4" />
              <span>Email Reports</span>
            </Button>
            <Button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700">
              <Printer className="h-4 w-4" />
              <span>Print Reports</span>
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-blue-50 rounded-lg">
                  <FileText className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">Available Reports</p>
                  <p className="text-2xl font-bold text-slate-900">{availableStatements.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-green-50 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">Total Transactions</p>
                  <p className="text-2xl font-bold text-slate-900">{transactions.length}</p>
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
                  <p className="text-sm font-medium text-slate-600">Portfolio Performance</p>
                  <p className="text-2xl font-bold text-slate-900">
                    +{((currentInvestor.totalROI / currentInvestor.totalInvested) * 100).toFixed(1)}%
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-amber-50 rounded-lg">
                  <Calendar className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-600">Investment Period</p>
                  <p className="text-2xl font-bold text-slate-900">12</p>
                  <p className="text-xs text-slate-600">months</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="generate" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-[600px]">
            <TabsTrigger value="generate">Generate New Report</TabsTrigger>
            <TabsTrigger value="statements">Available Statements</TabsTrigger>
            <TabsTrigger value="archive">Report Archive</TabsTrigger>
          </TabsList>

          <TabsContent value="generate">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Report Generator */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BarChart3 className="h-5 w-5" />
                    <span>Custom Report Generator</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-slate-700 mb-2 block">Report Type</label>
                      <Select value={selectedReportType} onValueChange={setSelectedReportType}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {reportTypes.map((type) => (
                            <SelectItem key={type.id} value={type.id}>
                              {type.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-slate-700 mb-2 block">Time Period</label>
                      <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1month">Last Month</SelectItem>
                          <SelectItem value="3months">Last 3 Months</SelectItem>
                          <SelectItem value="6months">Last 6 Months</SelectItem>
                          <SelectItem value="12months">Last 12 Months</SelectItem>
                          <SelectItem value="all">All Time</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {selectedReportType && (
                    <div className="p-4 bg-slate-50 rounded-lg">
                      <div className="flex items-start space-x-3">
                        {reportTypes.find(r => r.id === selectedReportType)?.icon && (
                          <div className="p-2 bg-blue-50 rounded-lg">
                            {(() => {
                              const IconComponent = reportTypes.find(r => r.id === selectedReportType)?.icon;
                              return IconComponent ? <IconComponent className="h-5 w-5 text-blue-600" /> : null;
                            })()}
                          </div>
                        )}
                        <div>
                          <h4 className="font-semibold text-slate-900">
                            {reportTypes.find(r => r.id === selectedReportType)?.name}
                          </h4>
                          <p className="text-sm text-slate-600 mt-1">
                            {reportTypes.find(r => r.id === selectedReportType)?.description}
                          </p>
                          <p className="text-xs text-slate-500 mt-2">
                            Estimated size: {reportTypes.find(r => r.id === selectedReportType)?.size}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  <Alert>
                    <FileText className="h-4 w-4" />
                    <AlertDescription>
                      Reports are generated in PDF format and include official McDermott Investment Platform branding.
                    </AlertDescription>
                  </Alert>

                  <Button 
                    onClick={handleGenerateReport}
                    className="w-full bg-blue-600 hover:bg-blue-700"
                    disabled={isGenerating}
                  >
                    {isGenerating ? (
                      <>
                        <Clock className="h-4 w-4 mr-2 animate-spin" />
                        Generating Report...
                      </>
                    ) : (
                      <>
                        <Download className="h-4 w-4 mr-2" />
                        Generate & Download Report
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>

              {/* Report Preview */}
              <Card>
                <CardHeader>
                  <CardTitle>Report Preview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="aspect-[3/4] bg-gradient-to-br from-slate-50 to-blue-50 rounded-lg border border-slate-200 flex items-center justify-center">
                      <div className="text-center">
                        <FileText className="h-16 w-16 text-slate-400 mx-auto mb-4" />
                        <h3 className="font-semibold text-slate-900 mb-2">Report Preview</h3>
                        <p className="text-sm text-slate-600">
                          Select a report type to see preview
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <p className="text-lg font-bold text-blue-600">{activeInvestments.length}</p>
                        <p className="text-xs text-slate-600">Active Investments</p>
                      </div>
                      <div className="p-3 bg-green-50 rounded-lg">
                        <p className="text-lg font-bold text-green-600">{formatCurrency(currentInvestor.totalROI)}</p>
                        <p className="text-xs text-slate-600">Total ROI</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="statements">
            <div className="space-y-4">
              {availableStatements.map((statement) => (
                <Card key={statement.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 bg-blue-50 rounded-lg">
                          <FileText className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-900">{statement.title}</h3>
                          <p className="text-slate-600 mt-1">{statement.period}</p>
                          <div className="flex items-center space-x-4 mt-2">
                            <Badge variant="outline" className={getStatusColor(statement.status)}>
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Ready
                            </Badge>
                            <span className="text-sm text-slate-600">
                              Generated: {formatDate(statement.generated)}
                            </span>
                            <span className="text-sm text-slate-600">
                              Size: {statement.fileSize}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-2" />
                          Preview
                        </Button>
                        <Button 
                          size="sm" 
                          className="bg-blue-600 hover:bg-blue-700"
                          onClick={() => handleDownloadStatement(statement.id)}
                        >
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="archive">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Filter className="h-5 w-5" />
                    <span>Report Archive</span>
                  </div>
                  <Button variant="outline" size="sm">
                    <Calendar className="h-4 w-4 mr-2" />
                    Filter by Date
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Summary Stats */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <p className="text-2xl font-bold text-blue-600">{transactions.length}</p>
                      <p className="text-sm text-slate-600">Total Transactions</p>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <p className="text-2xl font-bold text-green-600">{completedInvestments.length}</p>
                      <p className="text-sm text-slate-600">Completed Investments</p>
                    </div>
                    <div className="text-center p-4 bg-amber-50 rounded-lg">
                      <p className="text-2xl font-bold text-amber-600">{withdrawalRequests.length}</p>
                      <p className="text-sm text-slate-600">Withdrawal Requests</p>
                    </div>
                  </div>

                  {/* Recent Transactions Preview */}
                  <div>
                    <h4 className="font-semibold text-slate-900 mb-4">Recent Transaction History</h4>
                    <div className="space-y-3">
                      {recentTransactions.slice(0, 5).map((transaction) => (
                        <div key={transaction.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className={`p-2 rounded-lg ${
                              transaction.type === 'investment' ? 'bg-blue-50' :
                              transaction.type === 'withdrawal' ? 'bg-red-50' : 'bg-green-50'
                            }`}>
                              {transaction.type === 'investment' ? (
                                <TrendingUp className="h-4 w-4 text-blue-600" />
                              ) : transaction.type === 'withdrawal' ? (
                                <Download className="h-4 w-4 text-red-600" />
                              ) : (
                                <DollarSign className="h-4 w-4 text-green-600" />
                              )}
                            </div>
                            <div>
                              <p className="font-medium text-slate-900">{transaction.description}</p>
                              <p className="text-sm text-slate-600">{formatDate(transaction.date)}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className={`font-semibold ${
                              transaction.type === 'withdrawal' ? 'text-red-600' : 'text-green-600'
                            }`}>
                              {transaction.type === 'withdrawal' ? '-' : '+'}
                              {formatCurrency(transaction.amount)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="text-center">
                    <Button variant="outline" className="w-full">
                      <Eye className="h-4 w-4 mr-2" />
                      View Complete Archive
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
} 