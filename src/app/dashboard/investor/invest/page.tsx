"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import {
     DollarSign,
     Target,
     TrendingUp,
     Clock,
     CheckCircle,
     AlertCircle,
     ArrowRight,
     ArrowLeft,
     CreditCard,
     Shield,
     Wallet,
     Calendar,
     Info
} from "lucide-react";
import { investmentTiers, currentInvestor } from "@/lib/mock-data";

export default function NewInvestmentPage() {
     const router = useRouter();
     const searchParams = useSearchParams();
     const selectedTierParam = searchParams.get('tier');

     const [step, setStep] = useState(1);
     const [selectedTier, setSelectedTier] = useState(selectedTierParam ? parseInt(selectedTierParam) : null);
     const [investmentAmount, setInvestmentAmount] = useState("");
     const [paymentMethod, setPaymentMethod] = useState("");
     const [agreeToTerms, setAgreeToTerms] = useState(false);
     const [investmentPurpose, setInvestmentPurpose] = useState("");
     const [showReceipt, setShowReceipt] = useState(false);
     const [investmentReceipt, setInvestmentReceipt] = useState<any>(null);

     const formatCurrency = (amount: number) => {
          return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
     };

     const formatDate = (days: number) => {
          const date = new Date();
          date.setDate(date.getDate() + days);
          return date.toLocaleDateString('en-US', {
               year: 'numeric',
               month: 'long',
               day: 'numeric'
          });
     };

     const calculateProjectedReturn = (amount: number, tier: number) => {
          const tierData = investmentTiers.find(t => t.tier === tier);
          if (!tierData) return 0;
          const roiPercentage = parseFloat(tierData.roi.replace('%', '')) / 100;
          return amount + (amount * roiPercentage);
     };

     const handleTierSelect = (tier: number) => {
          setSelectedTier(tier);
          setStep(2);
     };

     const handleAmountNext = () => {
          const amount = parseFloat(investmentAmount);
          const tierData = investmentTiers.find(t => t.tier === selectedTier);

          if (!tierData) return;

          if (amount < tierData.minInvestment || amount > tierData.maxInvestment) {
               alert(`Investment amount must be between ${formatCurrency(tierData.minInvestment)} and ${formatCurrency(tierData.maxInvestment)}`);
               return;
          }

          setStep(3);
     };

     const handleConfirmInvestment = () => {
          if (!agreeToTerms) {
               alert("Please agree to the terms and conditions");
               return;
          }

          if (!paymentMethod) {
               alert("Please select a payment method");
               return;
          }

          // Generate investment receipt
          const investmentId = `INV-${Date.now().toString().slice(-8)}`;
          const receipt = {
               id: investmentId,
               tier: selectedTier,
               amount: parseFloat(investmentAmount),
               paymentMethod,
               projectedReturn,
               startDate: new Date(),
               maturityDate: new Date(Date.now() + (selectedTierData?.durationDays || 30) * 24 * 60 * 60 * 1000),
               status: paymentMethod === 'account_balance' ? 'Active' : 'Pending Payment',
               transactionDate: new Date(),
          };

          setInvestmentReceipt(receipt);
          setShowReceipt(true);
     };

     const selectedTierData = selectedTier ? investmentTiers.find(t => t.tier === selectedTier) : null;
     const projectedReturn = selectedTierData && investmentAmount ?
          calculateProjectedReturn(parseFloat(investmentAmount), selectedTier!) : 0;

     return (
          <DashboardLayout userRole="investor">
               <div className="max-w-4xl mx-auto space-y-8">
                    {/* Header */}
                    <div className="text-center">
                         <h1 className="text-3xl font-bold text-slate-900">Start New Investment</h1>
                         <p className="text-slate-600 mt-2">Choose your investment tier and amount to begin earning returns</p>
                    </div>

                    {/* Progress Indicator */}
                    {!showReceipt && (
                         <div className="relative">
                              <Progress value={(step / 3) * 100} className="h-2" />
                              <div className="flex justify-between mt-4">
                                   <div className={`flex items-center space-x-2 ${step >= 1 ? 'text-blue-600' : 'text-slate-400'}`}>
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 1 ? 'bg-blue-600 text-white' : 'bg-slate-200'}`}>
                                             1
                                        </div>
                                        <span className="text-sm font-medium">Choose Tier</span>
                                   </div>
                                   <div className={`flex items-center space-x-2 ${step >= 2 ? 'text-blue-600' : 'text-slate-400'}`}>
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 2 ? 'bg-blue-600 text-white' : 'bg-slate-200'}`}>
                                             2
                                        </div>
                                        <span className="text-sm font-medium">Set Amount</span>
                                   </div>
                                   <div className={`flex items-center space-x-2 ${step >= 3 ? 'text-blue-600' : 'text-slate-400'}`}>
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${step >= 3 ? 'bg-blue-600 text-white' : 'bg-slate-200'}`}>
                                             3
                                        </div>
                                        <span className="text-sm font-medium">Confirm</span>
                                   </div>
                              </div>
                         </div>
                    )}

                    {/* Step 1: Choose Investment Tier */}
                    {step === 1 && !showReceipt && (
                         <div className="space-y-6">
                              <div className="text-center">
                                   <h2 className="text-2xl font-bold text-slate-900">Select Investment Tier</h2>
                                   <p className="text-slate-600 mt-2">Choose the tier that matches your investment goal and risk tolerance</p>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                   {investmentTiers.map((tier) => {
                                        const riskLevel = tier.tier <= 2 ? 'Low Risk' : tier.tier <= 5 ? 'Medium Risk' : 'High Risk';
                                        const riskColor = tier.tier <= 2 ? 'text-green-600' : tier.tier <= 5 ? 'text-yellow-600' : 'text-red-600';

                                        return (
                                             <Card
                                                  key={tier.tier}
                                                  className={`cursor-pointer transition-all hover:shadow-lg border-2 ${selectedTier === tier.tier ? 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:border-blue-300'
                                                       }`}
                                                  onClick={() => handleTierSelect(tier.tier)}
                                             >
                                                  <CardHeader className="text-center">
                                                       <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                                            <span className="text-white font-bold text-xl">T{tier.tier}</span>
                                                       </div>
                                                       <CardTitle className="text-xl">Tier {tier.tier}</CardTitle>
                                                       <Badge className={`${tier.tier <= 2 ? 'bg-green-100 text-green-800' : tier.tier <= 5 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                                                            {riskLevel}
                                                       </Badge>
                                                  </CardHeader>

                                                  <CardContent className="space-y-4">
                                                       <div className="text-center">
                                                            <p className="text-3xl font-bold text-blue-600">{tier.roi}</p>
                                                            <p className="text-sm text-slate-600">Expected ROI</p>
                                                       </div>

                                                       <div className="space-y-2">
                                                            <div className="flex justify-between">
                                                                 <span className="text-slate-600">Investment Range:</span>
                                                                 <span className="font-medium">{tier.range}</span>
                                                            </div>
                                                            <div className="flex justify-between">
                                                                 <span className="text-slate-600">Duration:</span>
                                                                 <span className="font-medium">{tier.duration}</span>
                                                            </div>
                                                            <div className="flex justify-between">
                                                                 <span className="text-slate-600">Min Investment:</span>
                                                                 <span className="font-medium">{formatCurrency(tier.minInvestment)}</span>
                                                            </div>
                                                       </div>

                                                       <div className="pt-4 border-t">
                                                            <p className="text-sm text-slate-600 text-center">
                                                                 Expected return: {formatCurrency(tier.minInvestment * (1 + parseFloat(tier.roi.replace('%', '')) / 100))}
                                                            </p>
                                                       </div>
                                                  </CardContent>
                                             </Card>
                                        );
                                   })}
                              </div>
                         </div>
                    )}

                    {/* Step 2: Set Investment Amount */}
                    {step === 2 && selectedTierData && !showReceipt && (
                         <div className="space-y-6">
                              <div className="text-center">
                                   <h2 className="text-2xl font-bold text-slate-900">Set Investment Amount</h2>
                                   <p className="text-slate-600 mt-2">Enter your investment amount for Tier {selectedTier}</p>
                              </div>

                              {/* Selected Tier Summary */}
                              <Card className="border-blue-200 bg-blue-50">
                                   <CardContent className="p-6">
                                        <div className="flex items-center justify-between">
                                             <div className="flex items-center space-x-4">
                                                  <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                                                       <span className="text-white font-bold">T{selectedTier}</span>
                                                  </div>
                                                  <div>
                                                       <h3 className="font-semibold text-lg">Tier {selectedTier} Investment</h3>
                                                       <p className="text-slate-600">{selectedTierData.roi} ROI • {selectedTierData.duration}</p>
                                                  </div>
                                             </div>
                                             <div className="text-right">
                                                  <p className="text-sm text-slate-600">Investment Range</p>
                                                  <p className="font-semibold">{selectedTierData.range}</p>
                                             </div>
                                        </div>
                                   </CardContent>
                              </Card>

                              {/* Amount Input */}
                              <Card>
                                   <CardContent className="p-6 space-y-6">
                                        <div className="space-y-2">
                                             <Label htmlFor="amount">Investment Amount</Label>
                                             <div className="relative">
                                                  <DollarSign className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
                                                  <Input
                                                       id="amount"
                                                       type="number"
                                                       placeholder="Enter investment amount"
                                                       value={investmentAmount}
                                                       onChange={(e) => setInvestmentAmount(e.target.value)}
                                                       className="pl-10 text-lg h-12"
                                                       min={selectedTierData.minInvestment}
                                                       max={selectedTierData.maxInvestment}
                                                  />
                                             </div>
                                             <div className="flex justify-between text-sm text-slate-600">
                                                  <span>Minimum: {formatCurrency(selectedTierData.minInvestment)}</span>
                                                  <span>Maximum: {formatCurrency(selectedTierData.maxInvestment)}</span>
                                             </div>
                                        </div>

                                        {/* Quick Amount Buttons */}
                                        <div className="grid grid-cols-3 gap-3">
                                             <Button
                                                  variant="outline"
                                                  onClick={() => setInvestmentAmount(selectedTierData.minInvestment.toString())}
                                             >
                                                  Min: {formatCurrency(selectedTierData.minInvestment)}
                                             </Button>
                                             <Button
                                                  variant="outline"
                                                  onClick={() => setInvestmentAmount(((selectedTierData.minInvestment + selectedTierData.maxInvestment) / 2).toString())}
                                             >
                                                  Mid: {formatCurrency((selectedTierData.minInvestment + selectedTierData.maxInvestment) / 2)}
                                             </Button>
                                             <Button
                                                  variant="outline"
                                                  onClick={() => setInvestmentAmount(selectedTierData.maxInvestment.toString())}
                                             >
                                                  Max: {formatCurrency(selectedTierData.maxInvestment)}
                                             </Button>
                                        </div>

                                        {/* Investment Calculation */}
                                        {investmentAmount && parseFloat(investmentAmount) > 0 && (
                                             <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                                                  <h4 className="font-medium text-green-800 mb-3">Investment Projection</h4>
                                                  <div className="grid grid-cols-2 gap-4">
                                                       <div>
                                                            <p className="text-sm text-green-700">Initial Investment</p>
                                                            <p className="text-xl font-bold text-green-800">{formatCurrency(parseFloat(investmentAmount))}</p>
                                                       </div>
                                                       <div>
                                                            <p className="text-sm text-green-700">Projected Return</p>
                                                            <p className="text-xl font-bold text-green-800">{formatCurrency(projectedReturn)}</p>
                                                       </div>
                                                       <div>
                                                            <p className="text-sm text-green-700">Expected ROI</p>
                                                            <p className="text-lg font-semibold text-green-800">{formatCurrency(projectedReturn - parseFloat(investmentAmount))}</p>
                                                       </div>
                                                       <div>
                                                            <p className="text-sm text-green-700">Maturity Date</p>
                                                            <p className="text-lg font-semibold text-green-800">{formatDate(selectedTierData.durationDays)}</p>
                                                       </div>
                                                  </div>
                                             </div>
                                        )}

                                        <div className="space-y-2">
                                             <Label htmlFor="purpose">Investment Purpose (Optional)</Label>
                                             <Textarea
                                                  id="purpose"
                                                  placeholder="What's your goal for this investment?"
                                                  value={investmentPurpose}
                                                  onChange={(e) => setInvestmentPurpose(e.target.value)}
                                                  rows={3}
                                             />
                                        </div>
                                   </CardContent>
                              </Card>

                              {/* Navigation */}
                              <div className="flex justify-between">
                                   <Button variant="outline" onClick={() => setStep(1)}>
                                        <ArrowLeft className="h-4 w-4 mr-2" />
                                        Back to Tiers
                                   </Button>
                                   <Button onClick={handleAmountNext} disabled={!investmentAmount || parseFloat(investmentAmount) <= 0}>
                                        Continue
                                        <ArrowRight className="h-4 w-4 ml-2" />
                                   </Button>
                              </div>
                         </div>
                    )}

                    {/* Step 3: Confirm Investment */}
                    {step === 3 && selectedTierData && !showReceipt && (
                         <div className="space-y-6">
                              <div className="text-center">
                                   <h2 className="text-2xl font-bold text-slate-900">Confirm Your Investment</h2>
                                   <p className="text-slate-600 mt-2">Review your investment details before proceeding</p>
                              </div>

                              {/* Investment Summary */}
                              <Card className="border-green-200 bg-green-50">
                                   <CardContent className="p-6">
                                        <h3 className="font-semibold text-lg mb-4 text-green-800">Investment Summary</h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                             <div className="space-y-3">
                                                  <div className="flex justify-between">
                                                       <span className="text-green-700">Tier:</span>
                                                       <span className="font-medium">Tier {selectedTier}</span>
                                                  </div>
                                                  <div className="flex justify-between">
                                                       <span className="text-green-700">Investment Amount:</span>
                                                       <span className="font-medium">{formatCurrency(parseFloat(investmentAmount))}</span>
                                                  </div>
                                                  <div className="flex justify-between">
                                                       <span className="text-green-700">ROI Rate:</span>
                                                       <span className="font-medium">{selectedTierData.roi}</span>
                                                  </div>
                                                  <div className="flex justify-between">
                                                       <span className="text-green-700">Duration:</span>
                                                       <span className="font-medium">{selectedTierData.duration}</span>
                                                  </div>
                                             </div>
                                             <div className="space-y-3">
                                                  <div className="flex justify-between">
                                                       <span className="text-green-700">Start Date:</span>
                                                       <span className="font-medium">{formatDate(0)}</span>
                                                  </div>
                                                  <div className="flex justify-between">
                                                       <span className="text-green-700">Maturity Date:</span>
                                                       <span className="font-medium">{formatDate(selectedTierData.durationDays)}</span>
                                                  </div>
                                                  <div className="flex justify-between">
                                                       <span className="text-green-700">Expected ROI:</span>
                                                       <span className="font-medium">{formatCurrency(projectedReturn - parseFloat(investmentAmount))}</span>
                                                  </div>
                                                  <div className="flex justify-between">
                                                       <span className="text-green-700">Total Return:</span>
                                                       <span className="font-bold text-lg">{formatCurrency(projectedReturn)}</span>
                                                  </div>
                                             </div>
                                        </div>
                                   </CardContent>
                              </Card>

                              {/* Payment Information */}
                              <Card>
                                   <CardHeader>
                                        <CardTitle className="flex items-center space-x-2">
                                             <CreditCard className="h-5 w-5" />
                                             <span>Payment Method</span>
                                        </CardTitle>
                                   </CardHeader>
                                   <CardContent className="space-y-4">
                                        <div className="space-y-3">
                                             <Label>Select Payment Method</Label>
                                             <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                  <div 
                                                       className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                                                            paymentMethod === 'account_balance' ? 'border-blue-500 bg-blue-50' : 'border-slate-200 hover:border-blue-300'
                                                       }`}
                                                       onClick={() => setPaymentMethod('account_balance')}
                                                  >
                                                       <div className="flex items-center space-x-3">
                                                            <Wallet className="h-5 w-5 text-blue-600" />
                                                            <div>
                                                                 <p className="font-medium text-sm">Account Balance</p>
                                                                 <p className="text-xs text-slate-600">Available: {formatCurrency(currentInvestor.currentBalance)}</p>
                                                            </div>
                                                       </div>
                                                       {paymentMethod === 'account_balance' && (
                                                            <CheckCircle className="h-4 w-4 text-blue-600 ml-auto mt-2" />
                                                       )}
                                                  </div>

                                                  <div 
                                                       className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                                                            paymentMethod === 'bank_transfer' ? 'border-green-500 bg-green-50' : 'border-slate-200 hover:border-green-300'
                                                       }`}
                                                       onClick={() => setPaymentMethod('bank_transfer')}
                                                  >
                                                       <div className="flex items-center space-x-3">
                                                            <CreditCard className="h-5 w-5 text-green-600" />
                                                            <div>
                                                                 <p className="font-medium text-sm">Bank Transfer</p>
                                                                 <p className="text-xs text-slate-600">Direct bank payment</p>
                                                            </div>
                                                       </div>
                                                       {paymentMethod === 'bank_transfer' && (
                                                            <CheckCircle className="h-4 w-4 text-green-600 ml-auto mt-2" />
                                                       )}
                                                  </div>
                                             </div>
                                        </div>

                                        {paymentMethod === 'account_balance' && parseFloat(investmentAmount) > currentInvestor.currentBalance && (
                                             <Alert>
                                                  <AlertCircle className="h-4 w-4" />
                                                  <AlertDescription className="text-red-600">
                                                       Insufficient balance. Please choose Bank Transfer or reduce the investment amount.
                                                  </AlertDescription>
                                             </Alert>
                                        )}

                                        {paymentMethod === 'bank_transfer' && (
                                             <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                                                  <h4 className="font-medium text-green-800 mb-2">Bank Transfer Instructions</h4>
                                                  <div className="text-sm text-green-700 space-y-1">
                                                       <p><strong>Account Name:</strong> McDermott International Investment Fund</p>
                                                       <p><strong>Account Number:</strong> 4532-8901-2345-6789</p>
                                                       <p><strong>Routing Number:</strong> 021000021</p>
                                                       <p><strong>Reference:</strong> INV-{Date.now().toString().slice(-8)}</p>
                                                  </div>
                                             </div>
                                        )}

                                        {!paymentMethod && (
                                             <Alert>
                                                  <Info className="h-4 w-4" />
                                                  <AlertDescription>
                                                       Please select a payment method to continue.
                                                  </AlertDescription>
                                             </Alert>
                                        )}
                                   </CardContent>
                              </Card>

                              {/* Terms and Conditions */}
                              <Card>
                                   <CardHeader>
                                        <CardTitle className="flex items-center space-x-2">
                                             <Shield className="h-5 w-5" />
                                             <span>Terms & Agreements</span>
                                        </CardTitle>
                                   </CardHeader>
                                   <CardContent className="space-y-4">
                                        <div className="bg-slate-50 p-4 rounded-lg">
                                             <h4 className="font-medium mb-2">Key Terms:</h4>
                                             <ul className="text-sm text-slate-600 space-y-1">
                                                  <li>• Investment is locked for the entire duration period</li>
                                                  <li>• ROI is calculated and paid at maturity</li>
                                                  <li>• Early withdrawal may incur penalties</li>
                                                  <li>• All investments are subject to market conditions</li>
                                                  <li>• McDermott International reserves the right to review large investments</li>
                                             </ul>
                                        </div>

                                        <div className="flex items-start space-x-3">
                                             <input
                                                  type="checkbox"
                                                  id="terms"
                                                  checked={agreeToTerms}
                                                  onChange={(e) => setAgreeToTerms(e.target.checked)}
                                                  className="mt-1"
                                             />
                                             <Label htmlFor="terms" className="text-sm">
                                                  I agree to the <a href="#" className="text-blue-600 hover:underline">Terms of Service</a> and
                                                  <a href="#" className="text-blue-600 hover:underline ml-1">Investment Policy</a>.
                                                  I understand the risks involved and confirm this investment decision.
                                             </Label>
                                        </div>
                                   </CardContent>
                              </Card>

                              {/* Navigation */}
                              <div className="flex justify-between">
                                   <Button variant="outline" onClick={() => setStep(2)}>
                                        <ArrowLeft className="h-4 w-4 mr-2" />
                                        Back to Amount
                                   </Button>
                                   <Button
                                        onClick={handleConfirmInvestment}
                                        disabled={
                                             !agreeToTerms || 
                                             !paymentMethod || 
                                             (paymentMethod === 'account_balance' && parseFloat(investmentAmount) > currentInvestor.currentBalance)
                                        }
                                        className="bg-green-600 hover:bg-green-700"
                                   >
                                        <CheckCircle className="h-4 w-4 mr-2" />
                                        Confirm Investment
                                   </Button>
                              </div>
                         </div>
                    )}

                    {/* Investment Receipt */}
                    {showReceipt && investmentReceipt && (
                         <div className="space-y-6">
                              <div className="text-center">
                                   <CheckCircle className="h-16 w-16 text-green-600 mx-auto mb-4" />
                                   <h2 className="text-2xl font-bold text-slate-900">Investment Confirmed!</h2>
                                   <p className="text-slate-600 mt-2">Your investment has been successfully processed</p>
                              </div>

                              {/* Receipt Card */}
                              <Card className="border-green-200 bg-green-50">
                                   <CardHeader className="text-center pb-4">
                                        <CardTitle className="text-green-800">Investment Receipt</CardTitle>
                                        <p className="text-sm text-green-600">Transaction ID: {investmentReceipt.id}</p>
                                   </CardHeader>
                                   <CardContent className="space-y-4">
                                        <div className="bg-white p-4 rounded-lg">
                                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                  <div>
                                                       <p className="text-sm text-slate-600">Investment Tier</p>
                                                       <p className="font-semibold">Tier {investmentReceipt.tier}</p>
                                                  </div>
                                                  <div>
                                                       <p className="text-sm text-slate-600">Investment Amount</p>
                                                       <p className="font-semibold">{formatCurrency(investmentReceipt.amount)}</p>
                                                  </div>
                                                  <div>
                                                       <p className="text-sm text-slate-600">Payment Method</p>
                                                       <p className="font-semibold">{
                                                            investmentReceipt.paymentMethod === 'account_balance' ? 'Account Balance' : 'Bank Transfer'
                                                       }</p>
                                                  </div>
                                                  <div>
                                                       <p className="text-sm text-slate-600">Status</p>
                                                       <Badge className={investmentReceipt.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                                                            {investmentReceipt.status}
                                                       </Badge>
                                                  </div>
                                                  <div>
                                                       <p className="text-sm text-slate-600">Start Date</p>
                                                       <p className="font-semibold">{investmentReceipt.startDate.toLocaleDateString()}</p>
                                                  </div>
                                                  <div>
                                                       <p className="text-sm text-slate-600">Maturity Date</p>
                                                       <p className="font-semibold">{investmentReceipt.maturityDate.toLocaleDateString()}</p>
                                                  </div>
                                             </div>
                                        </div>

                                        <div className="bg-green-100 p-4 rounded-lg border border-green-200">
                                             <h4 className="font-medium text-green-800 mb-2">Projected Returns</h4>
                                             <div className="flex justify-between">
                                                  <span className="text-green-700">Expected Total Return:</span>
                                                  <span className="font-bold text-green-800">{formatCurrency(investmentReceipt.projectedReturn)}</span>
                                             </div>
                                             <div className="flex justify-between">
                                                  <span className="text-green-700">Expected ROI:</span>
                                                  <span className="font-bold text-green-800">{formatCurrency(investmentReceipt.projectedReturn - investmentReceipt.amount)}</span>
                                             </div>
                                        </div>

                                        {investmentReceipt.paymentMethod === 'bank_transfer' && (
                                             <Alert>
                                                  <Info className="h-4 w-4" />
                                                  <AlertDescription>
                                                       Your investment will be activated once we receive your bank transfer. Please use transaction ID {investmentReceipt.id} as reference.
                                                  </AlertDescription>
                                             </Alert>
                                        )}

                                        <div className="flex space-x-3">
                                             <Button 
                                                  variant="outline" 
                                                  className="flex-1"
                                                  onClick={() => window.print()}
                                             >
                                                  Print Receipt
                                             </Button>
                                             <Button 
                                                  className="flex-1 bg-blue-600 hover:bg-blue-700"
                                                  onClick={() => router.push('/dashboard/investor/investments')}
                                             >
                                                  View My Investments
                                             </Button>
                                        </div>
                                   </CardContent>
                              </Card>
                         </div>
                    )}
               </div>
          </DashboardLayout>
     );
}