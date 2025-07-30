"use client";

import React, { useState } from "react";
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
     PieChart,
     BarChart3,
     TrendingUp,
     DollarSign,
     Eye,
     Printer,
     Share2,
     Clock,
     CheckCircle,
     AlertCircle
} from "lucide-react";
import { mockInvestments, mockTransactions, mockWithdrawals, currentInvestor, investmentTiers } from "@/lib/mock-data";

export default function StatementsReportsPage() {
     const [selectedYear, setSelectedYear] = useState("2024");
     const [selectedQuarter, setSelectedQuarter] = useState("Q4");
     const [reportType, setReportType] = useState("annual");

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

     const handleGenerateReport = (type: string, period: string) => {
          // Mock PDF generation
          alert(`Generating ${type} report for ${period}. This would normally trigger a PDF download.`);
     };

     // Available reports
     const availableReports = [
          {
               id: 'annual-2024',
               type: 'Annual Statement',
               period: '2024',
               status: 'available',
               generatedDate: '2024-12-01',
               size: '2.3 MB',
               description: 'Complete annual investment statement with all transactions and performance metrics'
          },
          {
               id: 'q4-2024',
               type: 'Quarterly Report',
               period: 'Q4 2024',
               status: 'available',
               generatedDate: '2024-12-15',
               size: '1.8 MB',
               description: 'Quarterly performance report with ROI analysis and investment breakdown'
          },
          {
               id: 'q3-2024',
               type: 'Quarterly Report',
               period: 'Q3 2024',
               status: 'available',
               generatedDate: '2024-09-30',
               size: '1.6 MB',
               description: 'Q3 investment performance and transaction summary'
          },
          {
               id: 'tax-2024',
               type: 'Tax Statement',
               period: '2024',
               status: 'pending',
               generatedDate: null,
               size: null,
               description: 'Annual tax statement for investment gains and withholdings'
          }
     ];

     // Report templates
     const reportTemplates = [
          {
               name: 'Investment Summary',
               description: 'Overview of all investments and current portfolio value',
               icon: PieChart,
               type: 'summary'
          },
          {
               name: 'Performance Analysis',
               description: 'Detailed ROI analysis and performance metrics',
               icon: TrendingUp,
               type: 'performance'
          },
          {
               name: 'Transaction History',
               description: 'Complete transaction log with all activities',
               icon: BarChart3,
               type: 'transactions'
          },
          {
               name: 'Tax Documentation',
               description: 'Tax-ready statements for investment income',
               icon: FileText,
               type: 'tax'
          }
     ];

     return (
          <DashboardLayout userRole="investor">
               <div className="space-y-8">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                         <div>
                              <h1 className="text-3xl font-bold text-slate-900">Statements & Reports</h1>
                              <p className="text-slate-600 mt-1">Generate and download your investment reports and statements</p>
                         </div>
                         <Button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 mt-4 sm:mt-0">
                              <Download className="h-4 w-4" />
                              <span>Generate New Report</span>
                         </Button>
                    </div>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                         <Card className="border-green-200 bg-gradient-to-br from-green-50 to-green-100">
                              <CardContent className="p-6">
                                   <div className="flex items-center justify-between">
                                        <div>
                                             <p className="text-sm font-medium text-green-700">Available Reports</p>
                                             <p className="text-2xl font-bold text-green-900">{availableReports.filter(r => r.status === 'available').length}</p>
                                        </div>
                                        <FileText className="h-8 w-8 text-green-600" />
                                   </div>
                              </CardContent>
                         </Card>

                         <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-blue-100">
                              <CardContent className="p-6">
                                   <div className="flex items-center justify-between">
                                        <div>
                                             <p className="text-sm font-medium text-blue-700">Total Downloads</p>
                                             <p className="text-2xl font-bold text-blue-900">12</p>
                                        </div>
                                        <Download className="h-8 w-8 text-blue-600" />
                                   </div>
                              </CardContent>
                         </Card>

                         <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-purple-100">
                              <CardContent className="p-6">
                                   <div className="flex items-center justify-between">
                                        <div>
                                             <p className="text-sm font-medium text-purple-700">Last Generated</p>
                                             <p className="text-2xl font-bold text-purple-900">Dec 15</p>
                                        </div>
                                        <Calendar className="h-8 w-8 text-purple-600" />
                                   </div>
                              </CardContent>
                         </Card>

                         <Card className="border-orange-200 bg-gradient-to-br from-orange-50 to-orange-100">
                              <CardContent className="p-6">
                                   <div className="flex items-center justify-between">
                                        <div>
                                             <p className="text-sm font-medium text-orange-700">YTD Performance</p>
                                             <p className="text-2xl font-bold text-orange-900">+20.3%</p>
                                        </div>
                                        <TrendingUp className="h-8 w-8 text-orange-600" />
                                   </div>
                              </CardContent>
                         </Card>
                    </div>

                    {/* Reports Tabs */}
                    <Tabs defaultValue="available" className="space-y-6">
                         <TabsList className="grid w-full grid-cols-3 lg:w-96">
                              <TabsTrigger value="available">Available Reports</TabsTrigger>
                              <TabsTrigger value="generate">Generate New</TabsTrigger>
                              <TabsTrigger value="templates">Templates</TabsTrigger>
                         </TabsList>

                         {/* Available Reports Tab */}
                         <TabsContent value="available" className="space-y-6">
                              <div className="grid gap-6">
                                   {availableReports.map((report) => (
                                        <Card key={report.id} className="border-slate-200 hover:shadow-lg transition-shadow">
                                             <CardContent className="p-6">
                                                  <div className="flex items-center justify-between mb-4">
                                                       <div className="flex items-center space-x-4">
                                                            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${report.status === 'available' ? 'bg-green-100' : 'bg-yellow-100'
                                                                 }`}>
                                                                 {report.status === 'available' ? (
                                                                      <FileText className="h-6 w-6 text-green-600" />
                                                                 ) : (
                                                                      <Clock className="h-6 w-6 text-yellow-600" />
                                                                 )}
                                                            </div>
                                                            <div>
                                                                 <h3 className="font-semibold text-lg">{report.type}</h3>
                                                                 <p className="text-sm text-slate-600">{report.period}</p>
                                                            </div>
                                                       </div>
                                                       <Badge className={report.status === 'available' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                                                            {report.status === 'available' ? 'Available' : 'Pending'}
                                                       </Badge>
                                                  </div>

                                                  <p className="text-slate-600 mb-4">{report.description}</p>

                                                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                                       <div>
                                                            <p className="text-sm text-slate-600">Generated Date</p>
                                                            <p className="font-medium">{report.generatedDate ? formatDate(report.generatedDate) : 'Pending'}</p>
                                                       </div>
                                                       <div>
                                                            <p className="text-sm text-slate-600">File Size</p>
                                                            <p className="font-medium">{report.size || 'N/A'}</p>
                                                       </div>
                                                       <div>
                                                            <p className="text-sm text-slate-600">Format</p>
                                                            <p className="font-medium">PDF</p>
                                                       </div>
                                                  </div>

                                                  <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                                                       <div className="flex space-x-2">
                                                            {report.status === 'available' && (
                                                                 <>
                                                                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                                                                           <Download className="h-4 w-4 mr-1" />
                                                                           Download
                                                                      </Button>
                                                                      <Button variant="outline" size="sm">
                                                                           <Eye className="h-4 w-4 mr-1" />
                                                                           Preview
                                                                      </Button>
                                                                      <Button variant="outline" size="sm">
                                                                           <Share2 className="h-4 w-4 mr-1" />
                                                                           Share
                                                                      </Button>
                                                                 </>
                                                            )}
                                                            {report.status === 'pending' && (
                                                                 <Button variant="outline" size="sm" disabled>
                                                                      <Clock className="h-4 w-4 mr-1" />
                                                                      Generating...
                                                                 </Button>
                                                            )}
                                                       </div>
                                                       <Button variant="ghost" size="sm">
                                                            <Printer className="h-4 w-4 mr-1" />
                                                            Print
                                                       </Button>
                                                  </div>
                                             </CardContent>
                                        </Card>
                                   ))}
                              </div>
                         </TabsContent>

                         {/* Generate New Tab */}
                         <TabsContent value="generate" className="space-y-6">
                              <Card>
                                   <CardHeader>
                                        <CardTitle>Generate Custom Report</CardTitle>
                                   </CardHeader>
                                   <CardContent className="space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                             <div className="space-y-2">
                                                  <label className="text-sm font-medium">Report Type</label>
                                                  <Select value={reportType} onValueChange={setReportType}>
                                                       <SelectTrigger>
                                                            <SelectValue placeholder="Select report type" />
                                                       </SelectTrigger>
                                                       <SelectContent>
                                                            <SelectItem value="annual">Annual Statement</SelectItem>
                                                            <SelectItem value="quarterly">Quarterly Report</SelectItem>
                                                            <SelectItem value="monthly">Monthly Summary</SelectItem>
                                                            <SelectItem value="tax">Tax Statement</SelectItem>
                                                            <SelectItem value="performance">Performance Analysis</SelectItem>
                                                       </SelectContent>
                                                  </Select>
                                             </div>

                                             <div className="space-y-2">
                                                  <label className="text-sm font-medium">Year</label>
                                                  <Select value={selectedYear} onValueChange={setSelectedYear}>
                                                       <SelectTrigger>
                                                            <SelectValue placeholder="Select year" />
                                                       </SelectTrigger>
                                                       <SelectContent>
                                                            <SelectItem value="2024">2024</SelectItem>
                                                            <SelectItem value="2023">2023</SelectItem>
                                                            <SelectItem value="2022">2022</SelectItem>
                                                       </SelectContent>
                                                  </Select>
                                             </div>

                                             {reportType === 'quarterly' && (
                                                  <div className="space-y-2">
                                                       <label className="text-sm font-medium">Quarter</label>
                                                       <Select value={selectedQuarter} onValueChange={setSelectedQuarter}>
                                                            <SelectTrigger>
                                                                 <SelectValue placeholder="Select quarter" />
                                                            </SelectTrigger>
                                                            <SelectContent>
                                                                 <SelectItem value="Q1">Q1 (Jan-Mar)</SelectItem>
                                                                 <SelectItem value="Q2">Q2 (Apr-Jun)</SelectItem>
                                                                 <SelectItem value="Q3">Q3 (Jul-Sep)</SelectItem>
                                                                 <SelectItem value="Q4">Q4 (Oct-Dec)</SelectItem>
                                                            </SelectContent>
                                                       </Select>
                                                  </div>
                                             )}
                                        </div>

                                        <Alert>
                                             <AlertCircle className="h-4 w-4" />
                                             <AlertDescription>
                                                  Report generation may take 1-2 minutes depending on the data range. You&apos;ll receive an email notification when ready.
                                             </AlertDescription>
                                        </Alert>

                                        <Button
                                             onClick={() => handleGenerateReport(reportType, `${selectedQuarter} ${selectedYear}`)}
                                             className="w-full bg-blue-600 hover:bg-blue-700"
                                        >
                                             <Download className="h-4 w-4 mr-2" />
                                             Generate Report
                                        </Button>
                                   </CardContent>
                              </Card>

                              {/* Report Preview */}
                              <Card>
                                   <CardHeader>
                                        <CardTitle>What&apos;s Included in Your Report</CardTitle>
                                   </CardHeader>
                                   <CardContent>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                             <div className="space-y-4">
                                                  <div className="flex items-center space-x-3">
                                                       <CheckCircle className="h-5 w-5 text-green-600" />
                                                       <span>Investment Portfolio Summary</span>
                                                  </div>
                                                  <div className="flex items-center space-x-3">
                                                       <CheckCircle className="h-5 w-5 text-green-600" />
                                                       <span>ROI Performance Analysis</span>
                                                  </div>
                                                  <div className="flex items-center space-x-3">
                                                       <CheckCircle className="h-5 w-5 text-green-600" />
                                                       <span>Transaction History</span>
                                                  </div>
                                                  <div className="flex items-center space-x-3">
                                                       <CheckCircle className="h-5 w-5 text-green-600" />
                                                       <span>Withdrawal Records</span>
                                                  </div>
                                             </div>
                                             <div className="space-y-4">
                                                  <div className="flex items-center space-x-3">
                                                       <CheckCircle className="h-5 w-5 text-green-600" />
                                                       <span>Tier-wise Performance</span>
                                                  </div>
                                                  <div className="flex items-center space-x-3">
                                                       <CheckCircle className="h-5 w-5 text-green-600" />
                                                       <span>Financial Metrics</span>
                                                  </div>
                                                  <div className="flex items-center space-x-3">
                                                       <CheckCircle className="h-5 w-5 text-green-600" />
                                                       <span>Visual Charts & Graphs</span>
                                                  </div>
                                                  <div className="flex items-center space-x-3">
                                                       <CheckCircle className="h-5 w-5 text-green-600" />
                                                       <span>Compliance Documentation</span>
                                                  </div>
                                             </div>
                                        </div>
                                   </CardContent>
                              </Card>
                         </TabsContent>

                         {/* Templates Tab */}
                         <TabsContent value="templates" className="space-y-6">
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                   {reportTemplates.map((template) => (
                                        <Card key={template.type} className="border-slate-200 hover:shadow-lg transition-shadow cursor-pointer">
                                             <CardContent className="p-6">
                                                  <div className="flex items-center space-x-4 mb-4">
                                                       <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                                            <template.icon className="h-6 w-6 text-blue-600" />
                                                       </div>
                                                       <div>
                                                            <h3 className="font-semibold text-lg">{template.name}</h3>
                                                            <p className="text-sm text-slate-600">{template.description}</p>
                                                       </div>
                                                  </div>

                                                  <div className="space-y-3 mb-4">
                                                       <div className="flex justify-between text-sm">
                                                            <span className="text-slate-600">Format:</span>
                                                            <span>PDF</span>
                                                       </div>
                                                       <div className="flex justify-between text-sm">
                                                            <span className="text-slate-600">Estimated Size:</span>
                                                            <span>1.5 - 3.0 MB</span>
                                                       </div>
                                                       <div className="flex justify-between text-sm">
                                                            <span className="text-slate-600">Generation Time:</span>
                                                            <span>1-2 minutes</span>
                                                       </div>
                                                  </div>

                                                  <Button
                                                       variant="outline"
                                                       className="w-full"
                                                       onClick={() => handleGenerateReport(template.name, selectedYear)}
                                                  >
                                                       <Download className="h-4 w-4 mr-2" />
                                                       Generate {template.name}
                                                  </Button>
                                             </CardContent>
                                        </Card>
                                   ))}
                              </div>
                         </TabsContent>
                    </Tabs>
               </div>
          </DashboardLayout>
     );
}