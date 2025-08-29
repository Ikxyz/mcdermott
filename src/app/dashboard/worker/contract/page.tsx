"use client";

import { useState } from "react";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  FileText,
  Calendar,
  DollarSign,
  Clock,
  CheckCircle,
  AlertCircle,
  Download,
  Eye,
  TrendingUp,
  Briefcase,
  Award,
  Info
} from "lucide-react";
import { mockWorkers } from "@/lib/mock-data";

export default function WorkerContractPage() {
  const worker = mockWorkers[0]; // Using first worker for demonstration
  const [activeTab, setActiveTab] = useState("overview");

  // Mock contract data
  const contractData = {
    id: "CTR-2024-001",
    type: "Full-time Employment",
    startDate: "2024-01-15",
    endDate: "2025-01-14",
    status: "Active",
    position: "Senior Offshore Technician",
    department: "Offshore Operations",
    baseSalary: 75000,
    currency: "USD",
    paymentFrequency: "Monthly",
    remainingDays: 45,
    completionPercentage: 88,
    benefits: [
      "Health Insurance",
      "Life Insurance",
      "Accommodation Allowance",
      "Transportation Allowance",
      "Annual Leave (21 days)",
      "Sick Leave (14 days)"
    ],
    performanceMetrics: {
      tasksCompleted: 156,
      onTimeDelivery: 98,
      qualityScore: 4.8,
      safetyCompliance: 100
    }
  };

  const paymentHistory = [
    { month: "November 2024", amount: 6250, status: "Paid", date: "2024-11-30" },
    { month: "October 2024", amount: 6250, status: "Paid", date: "2024-10-31" },
    { month: "September 2024", amount: 6250, status: "Paid", date: "2024-09-30" },
    { month: "August 2024", amount: 6250, status: "Paid", date: "2024-08-31" },
    { month: "July 2024", amount: 6250, status: "Paid", date: "2024-07-31" },
    { month: "June 2024", amount: 6250, status: "Paid", date: "2024-06-30" }
  ];

  const contractDocuments = [
    { name: "Employment Contract", type: "PDF", size: "2.4 MB", date: "2024-01-10" },
    { name: "Contract Amendment #1", type: "PDF", size: "1.1 MB", date: "2024-06-15" },
    { name: "Benefits Package", type: "PDF", size: "890 KB", date: "2024-01-10" },
    { name: "Code of Conduct", type: "PDF", size: "1.5 MB", date: "2024-01-10" },
    { name: "Safety Guidelines", type: "PDF", size: "3.2 MB", date: "2024-01-10" }
  ];

  return (
    <DashboardLayout userRole="worker">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Contract Status</h1>
            <p className="text-muted-foreground">View your employment contract details and status</p>
          </div>
          <Button className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            Download Contract
          </Button>
        </div>

        {/* Contract Status Alert */}
        <Alert className="border-blue-200 bg-blue-50">
          <Info className="h-4 w-4 text-blue-600" />
          <AlertTitle className="text-blue-900">Contract Active</AlertTitle>
          <AlertDescription className="text-blue-700">
            Your contract is currently active and will expire in {contractData.remainingDays} days. 
            Contact HR for renewal discussions if needed.
          </AlertDescription>
        </Alert>

        {/* Contract Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Contract Status</CardTitle>
              <CheckCircle className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{contractData.status}</div>
              <p className="text-xs text-muted-foreground">
                Valid until {new Date(contractData.endDate).toLocaleDateString()}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Monthly Salary</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${(contractData.baseSalary / 12).toLocaleString()}
              </div>
              <p className="text-xs text-muted-foreground">
                {contractData.paymentFrequency} payments
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Contract Duration</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12 Months</div>
              <Progress value={contractData.completionPercentage} className="mt-2" />
              <p className="text-xs text-muted-foreground mt-1">
                {contractData.completionPercentage}% completed
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Days Remaining</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{contractData.remainingDays}</div>
              <p className="text-xs text-muted-foreground">
                Expires {new Date(contractData.endDate).toLocaleDateString()}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Contract Information */}
        <Card>
          <CardHeader>
            <CardTitle>Contract Details</CardTitle>
            <CardDescription>Comprehensive information about your employment contract</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="compensation">Compensation</TabsTrigger>
                <TabsTrigger value="benefits">Benefits</TabsTrigger>
                <TabsTrigger value="performance">Performance</TabsTrigger>
                <TabsTrigger value="documents">Documents</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-4 mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">Contract Information</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between py-2 border-b">
                        <span className="text-muted-foreground">Contract ID</span>
                        <span className="font-medium">{contractData.id}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b">
                        <span className="text-muted-foreground">Contract Type</span>
                        <span className="font-medium">{contractData.type}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b">
                        <span className="text-muted-foreground">Start Date</span>
                        <span className="font-medium">{new Date(contractData.startDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b">
                        <span className="text-muted-foreground">End Date</span>
                        <span className="font-medium">{new Date(contractData.endDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">Position Details</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between py-2 border-b">
                        <span className="text-muted-foreground">Position</span>
                        <span className="font-medium">{contractData.position}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b">
                        <span className="text-muted-foreground">Department</span>
                        <span className="font-medium">{contractData.department}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b">
                        <span className="text-muted-foreground">Employee ID</span>
                        <span className="font-medium">{worker.id.slice(0, 8)}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b">
                        <span className="text-muted-foreground">Reporting Manager</span>
                        <span className="font-medium">John Anderson</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contract Terms */}
                <div className="mt-6 p-4 bg-slate-50 rounded-lg">
                  <h4 className="font-semibold mb-3">Key Contract Terms</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                      <span>Standard working hours: 40 hours per week</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                      <span>Probation period: 3 months (Completed)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                      <span>Notice period: 30 days</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                      <span>Overtime compensation: 1.5x regular rate</span>
                    </li>
                  </ul>
                </div>
              </TabsContent>

              <TabsContent value="compensation" className="space-y-4 mt-6">
                <div className="space-y-6">
                  {/* Salary Breakdown */}
                  <div>
                    <h3 className="font-semibold text-lg mb-4">Salary Breakdown</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between py-3 border-b">
                        <span className="text-muted-foreground">Base Salary (Annual)</span>
                        <span className="font-semibold text-lg">${contractData.baseSalary.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between py-3 border-b">
                        <span className="text-muted-foreground">Monthly Gross</span>
                        <span className="font-medium">${(contractData.baseSalary / 12).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between py-3 border-b">
                        <span className="text-muted-foreground">Housing Allowance</span>
                        <span className="font-medium">$1,500/month</span>
                      </div>
                      <div className="flex justify-between py-3 border-b">
                        <span className="text-muted-foreground">Transportation Allowance</span>
                        <span className="font-medium">$500/month</span>
                      </div>
                      <div className="flex justify-between py-3 border-b bg-green-50 px-3 rounded">
                        <span className="font-semibold">Total Monthly Package</span>
                        <span className="font-semibold text-lg text-green-600">
                          ${((contractData.baseSalary / 12) + 1500 + 500).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Payment History */}
                  <div>
                    <h3 className="font-semibold text-lg mb-4">Recent Payments</h3>
                    <div className="space-y-2">
                      {paymentHistory.map((payment, index) => (
                        <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                          <div>
                            <p className="font-medium">{payment.month}</p>
                            <p className="text-sm text-muted-foreground">Paid on {payment.date}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">${payment.amount.toLocaleString()}</p>
                            <Badge variant="default" className="text-xs">
                              {payment.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="benefits" className="space-y-4 mt-6">
                <div className="space-y-6">
                  <h3 className="font-semibold text-lg">Employee Benefits Package</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {contractData.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-start gap-3 p-4 border rounded-lg">
                        <Award className="h-5 w-5 text-blue-600 mt-0.5" />
                        <div>
                          <p className="font-medium">{benefit}</p>
                          <p className="text-sm text-muted-foreground mt-1">
                            {benefit.includes("Leave") ? "Available from day one" : "Fully covered by company"}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Leave Balance */}
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <h4 className="font-semibold mb-3">Leave Balance</h4>
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">Annual Leave</span>
                          <span className="text-sm font-medium">15 of 21 days remaining</span>
                        </div>
                        <Progress value={71} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">Sick Leave</span>
                          <span className="text-sm font-medium">12 of 14 days remaining</span>
                        </div>
                        <Progress value={86} className="h-2" />
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm">Personal Leave</span>
                          <span className="text-sm font-medium">3 of 3 days remaining</span>
                        </div>
                        <Progress value={100} className="h-2" />
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="performance" className="space-y-4 mt-6">
                <div className="space-y-6">
                  <h3 className="font-semibold text-lg">Performance Metrics</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Card>
                      <CardContent className="pt-6">
                        <div className="text-center">
                          <Briefcase className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                          <p className="text-3xl font-bold">{contractData.performanceMetrics.tasksCompleted}</p>
                          <p className="text-sm text-muted-foreground">Tasks Completed</p>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="pt-6">
                        <div className="text-center">
                          <Clock className="h-8 w-8 text-green-600 mx-auto mb-2" />
                          <p className="text-3xl font-bold">{contractData.performanceMetrics.onTimeDelivery}%</p>
                          <p className="text-sm text-muted-foreground">On-Time Delivery</p>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="pt-6">
                        <div className="text-center">
                          <TrendingUp className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                          <p className="text-3xl font-bold">{contractData.performanceMetrics.qualityScore}</p>
                          <p className="text-sm text-muted-foreground">Quality Score</p>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="pt-6">
                        <div className="text-center">
                          <CheckCircle className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                          <p className="text-3xl font-bold">{contractData.performanceMetrics.safetyCompliance}%</p>
                          <p className="text-sm text-muted-foreground">Safety Compliance</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Performance Review History */}
                  <div>
                    <h4 className="font-semibold mb-3">Recent Performance Reviews</h4>
                    <div className="space-y-3">
                      {[
                        { period: "Q3 2024", rating: 4.8, status: "Exceeds Expectations", date: "2024-10-15" },
                        { period: "Q2 2024", rating: 4.5, status: "Meets Expectations", date: "2024-07-15" },
                        { period: "Q1 2024", rating: 4.7, status: "Exceeds Expectations", date: "2024-04-15" }
                      ].map((review, index) => (
                        <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                          <div>
                            <p className="font-medium">{review.period} Review</p>
                            <p className="text-sm text-muted-foreground">Reviewed on {review.date}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-2xl font-bold">{review.rating}/5.0</p>
                            <Badge variant={review.status.includes("Exceeds") ? "default" : "secondary"}>
                              {review.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="documents" className="space-y-4 mt-6">
                <div className="space-y-6">
                  <h3 className="font-semibold text-lg">Contract Documents</h3>
                  
                  <div className="space-y-3">
                    {contractDocuments.map((doc, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition-colors">
                        <div className="flex items-center gap-3">
                          <FileText className="h-8 w-8 text-red-600" />
                          <div>
                            <p className="font-medium">{doc.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {doc.type} • {doc.size} • Added {doc.date}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Important Notice</AlertTitle>
                    <AlertDescription>
                      All contract documents are confidential. Please do not share these documents with unauthorized persons.
                      For any questions regarding your contract, please contact the HR department.
                    </AlertDescription>
                  </Alert>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}