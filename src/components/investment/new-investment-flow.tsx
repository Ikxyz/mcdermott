"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Checkbox } from "@/components/ui/checkbox";
import {
     DollarSign,
     Target,
     Clock,
     TrendingUp,
     CheckCircle,
     AlertCircle,
     ArrowRight,
     Calculator,
     Shield,
     FileText,
     CreditCard
} from "lucide-react";
import { investmentTiers, formatCurrency, InvestmentTier } from "@/lib/mock-data";

interface NewInvestmentFlowProps {
     isOpen: boolean;
     onClose: () => void;
     preselectedTier?: number;
}

export function NewInvestmentFlow({ isOpen, onClose, preselectedTier }: NewInvestmentFlowProps) {
     const [currentStep, setCurrentStep] = useState(1);
     const [selectedTier, setSelectedTier] = useState<number>(preselectedTier || 1);
     const [investmentAmount, setInvestmentAmount] = useState("");
     const [investmentSource, setInvestmentSource] = useState("");
     const [paymentMethod, setPaymentMethod] = useState("");
     const [agreeToTerms, setAgreeToTerms] = useState(false);
     const [isProcessing, setIsProcessing] = useState(false);

     const selectedPlan = investmentTiers.find((plan: InvestmentTier) => plan.tier === selectedTier);
     const amount = parseFloat(investmentAmount) || 0;
     const roiPercentage = selectedPlan ? parseFloat(selectedPlan.roi.replace('%', '')) : 0;
     const projectedROI = (amount * roiPercentage) / 100;
     const totalReturn = amount + projectedROI;

     const isAmountValid = amount >= (selectedPlan?.minInvestment || 0) && amount <= (selectedPlan?.maxInvestment || 0);

     const steps = [
          { number: 1, title: "Select Tier", description: "Choose your investment tier" },
          { number: 2, title: "Investment Details", description: "Enter amount and details" },
          { number: 3, title: "Payment Method", description: "Choose payment option" },
          { number: 4, title: "Review & Confirm", description: "Confirm your investment" }
     ];

     const handleNext = () => {
          if (currentStep < 4) {
               setCurrentStep(currentStep + 1);
          }
     };

     const handlePrevious = () => {
          if (currentStep > 1) {
               setCurrentStep(currentStep - 1);
          }
     };

     const handleInvestmentSubmit = async () => {
          setIsProcessing(true);

          // Simulate investment processing
          setTimeout(() => {
               setIsProcessing(false);
               alert(`Successfully invested ${formatCurrency(amount)} in Tier ${selectedTier}!`);
               onClose();
               resetForm();
          }, 3000);
     };

     const resetForm = () => {
          setCurrentStep(1);
          setSelectedTier(preselectedTier || 1);
          setInvestmentAmount("");
          setInvestmentSource("");
          setPaymentMethod("");
          setAgreeToTerms(false);
     };

     const canProceedFromStep = (step: number) => {
          switch (step) {
               case 1:
                    return selectedTier > 0;
               case 2:
                    return isAmountValid && investmentSource;
               case 3:
                    return paymentMethod;
               case 4:
                    return agreeToTerms;
               default:
                    return false;
          }
     };

     return (
          <Dialog open={isOpen} onOpenChange={onClose}>
               <DialogContent className="sm:max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                         <DialogTitle className="flex items-center space-x-2">
                              <Target className="h-6 w-6 text-blue-600" />
                              <span>Start New Investment</span>
                         </DialogTitle>
                    </DialogHeader>

                    <div className="space-y-6">
                         {/* Progress Steps */}
                         <div className="flex items-center justify-between relative">
                              <div className="absolute top-5 left-0 right-0 h-0.5 bg-slate-200"></div>
                              <div
                                   className="absolute top-5 left-0 h-0.5 bg-blue-600 transition-all duration-300"
                                   style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
                              ></div>

                              {steps.map((step) => (
                                   <div key={step.number} className="flex flex-col items-center relative z-10">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-medium text-sm transition-colors ${currentStep >= step.number
                                             ? 'bg-blue-600 text-white'
                                             : 'bg-slate-200 text-slate-600'
                                             }`}>
                                             {currentStep > step.number ? (
                                                  <CheckCircle className="h-5 w-5" />
                                             ) : (
                                                  step.number
                                             )}
                                        </div>
                                        <div className="mt-2 text-center">
                                             <p className="text-sm font-medium text-slate-900">{step.title}</p>
                                             <p className="text-xs text-slate-600">{step.description}</p>
                                        </div>
                                   </div>
                              ))}
                         </div>

                         {/* Step Content */}
                         <div className="min-h-[400px]">
                              {currentStep === 1 && (
                                   <div className="space-y-6">
                                        <div className="text-center">
                                             <h3 className="text-xl font-bold text-slate-900">Choose Your Investment Tier</h3>
                                             <p className="text-slate-600">Select the tier that matches your investment goals</p>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                             {investmentTiers.map((plan: InvestmentTier) => (
                                                  <Card
                                                       key={plan.tier}
                                                       className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${selectedTier === plan.tier
                                                            ? 'ring-2 ring-blue-500 shadow-lg'
                                                            : 'hover:ring-1 hover:ring-slate-300'
                                                            }`}
                                                       onClick={() => setSelectedTier(plan.tier)}
                                                  >
                                                       <CardHeader className="pb-3">
                                                            <div className="flex items-center justify-between">
                                                                 <Badge variant="outline">Tier {plan.tier}</Badge>
                                                                 <div className="text-right">
                                                                      <p className="text-lg font-bold text-green-600">{plan.roi}</p>
                                                                      <p className="text-xs text-slate-600">ROI</p>
                                                                 </div>
                                                            </div>
                                                       </CardHeader>
                                                       <CardContent className="space-y-2">
                                                            <div className="text-sm">
                                                                 <p className="font-medium">{plan.range}</p>
                                                                 <p className="text-slate-600 flex items-center">
                                                                      <Clock className="h-3 w-3 mr-1" />
                                                                      {plan.duration}
                                                                 </p>
                                                            </div>
                                                            <div className="text-center pt-2 border-t">
                                                                 <p className="text-xs text-slate-600">Min: {formatCurrency(plan.minInvestment)}</p>
                                                            </div>
                                                       </CardContent>
                                                  </Card>
                                             ))}
                                        </div>

                                        {selectedPlan && (
                                             <Alert>
                                                  <Target className="h-4 w-4" />
                                                  <AlertDescription>
                                                       Selected: Tier {selectedPlan.tier} - {selectedPlan.range} with {selectedPlan.roi} ROI over {selectedPlan.duration}
                                                  </AlertDescription>
                                             </Alert>
                                        )}
                                   </div>
                              )}

                              {currentStep === 2 && selectedPlan && (
                                   <div className="space-y-6">
                                        <div className="text-center">
                                             <h3 className="text-xl font-bold text-slate-900">Investment Details</h3>
                                             <p className="text-slate-600">Enter your investment amount and source</p>
                                        </div>

                                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                             <div className="space-y-6">
                                                  <div>
                                                       <Label htmlFor="amount">Investment Amount</Label>
                                                       <div className="relative">
                                                            <DollarSign className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                                            <Input
                                                                 id="amount"
                                                                 type="number"
                                                                 placeholder={`Min: ${formatCurrency(selectedPlan.minInvestment)}`}
                                                                 value={investmentAmount}
                                                                 onChange={(e) => setInvestmentAmount(e.target.value)}
                                                                 className="pl-9"
                                                                 min={selectedPlan.minInvestment}
                                                                 max={selectedPlan.maxInvestment}
                                                            />
                                                       </div>
                                                       <div className="flex justify-between text-xs text-slate-600 mt-1">
                                                            <span>Min: {formatCurrency(selectedPlan.minInvestment)}</span>
                                                            <span>Max: {formatCurrency(selectedPlan.maxInvestment)}</span>
                                                       </div>
                                                       {investmentAmount && !isAmountValid && (
                                                            <p className="text-sm text-red-600 mt-1">
                                                                 Amount must be between {formatCurrency(selectedPlan.minInvestment)} and {formatCurrency(selectedPlan.maxInvestment)}
                                                            </p>
                                                       )}
                                                  </div>

                                                  <div>
                                                       <Label htmlFor="source">Investment Source</Label>
                                                       <Select value={investmentSource} onValueChange={setInvestmentSource}>
                                                            <SelectTrigger>
                                                                 <SelectValue placeholder="Select investment source" />
                                                            </SelectTrigger>
                                                            <SelectContent>
                                                                 <SelectItem value="savings">Personal Savings</SelectItem>
                                                                 <SelectItem value="checking">Checking Account</SelectItem>
                                                                 <SelectItem value="investment">Investment Portfolio</SelectItem>
                                                                 <SelectItem value="retirement">Retirement Fund</SelectItem>
                                                                 <SelectItem value="business">Business Account</SelectItem>
                                                                 <SelectItem value="other">Other</SelectItem>
                                                            </SelectContent>
                                                       </Select>
                                                  </div>

                                                  <Alert>
                                                       <Shield className="h-4 w-4" />
                                                       <AlertDescription>
                                                            All investments are secured and insured. Your funds will be locked for the investment duration.
                                                       </AlertDescription>
                                                  </Alert>
                                             </div>

                                             <div className="space-y-6">
                                                  <Card>
                                                       <CardHeader>
                                                            <CardTitle className="flex items-center space-x-2">
                                                                 <Calculator className="h-5 w-5" />
                                                                 <span>Investment Calculator</span>
                                                            </CardTitle>
                                                       </CardHeader>
                                                       <CardContent className="space-y-4">
                                                            <div className="space-y-3">
                                                                 <div className="flex justify-between">
                                                                      <span className="text-slate-600">Investment Amount:</span>
                                                                      <span className="font-medium">{formatCurrency(amount)}</span>
                                                                 </div>
                                                                 <div className="flex justify-between">
                                                                      <span className="text-slate-600">Investment Period:</span>
                                                                      <span className="font-medium">{selectedPlan.duration}</span>
                                                                 </div>
                                                                 <div className="flex justify-between">
                                                                      <span className="text-slate-600">ROI Rate:</span>
                                                                      <span className="font-medium text-green-600">{selectedPlan.roi}</span>
                                                                 </div>
                                                                 <div className="border-t pt-3">
                                                                      <div className="flex justify-between">
                                                                           <span className="text-slate-600">Expected ROI:</span>
                                                                           <span className="font-medium text-green-600">+{formatCurrency(projectedROI)}</span>
                                                                      </div>
                                                                      <div className="flex justify-between font-bold text-lg mt-2">
                                                                           <span>Total Return:</span>
                                                                           <span className="text-green-600">{formatCurrency(totalReturn)}</span>
                                                                      </div>
                                                                 </div>
                                                            </div>

                                                                                                                   {amount > 0 && (
                                                            <div className="p-3 bg-blue-50 rounded-lg">
                                                                 <p className="text-sm text-blue-700 text-center">
                                                                      You&apos;ll earn <strong>{formatCurrency(projectedROI || 0)}</strong> in returns
                                                                 </p>
                                                            </div>
                                                       )}
                                                       </CardContent>
                                                  </Card>
                                             </div>
                                        </div>
                                   </div>
                              )}

                              {currentStep === 3 && (
                                   <div className="space-y-6">
                                        <div className="text-center">
                                             <h3 className="text-xl font-bold text-slate-900">Payment Method</h3>
                                             <p className="text-slate-600">Choose how you&apos;d like to fund your investment</p>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                             {[
                                                  {
                                                       id: "bank_transfer",
                                                       title: "Bank Transfer",
                                                       description: "Direct transfer from your bank account",
                                                       icon: CreditCard,
                                                       recommended: true
                                                  },
                                                  {
                                                       id: "wire_transfer",
                                                       title: "Wire Transfer",
                                                       description: "International wire transfer",
                                                       icon: DollarSign,
                                                       recommended: false
                                                  },
                                                  {
                                                       id: "crypto",
                                                       title: "Cryptocurrency",
                                                       description: "Bitcoin, Ethereum, or other crypto",
                                                       icon: TrendingUp,
                                                       recommended: false
                                                  },
                                                  {
                                                       id: "check",
                                                       title: "Certified Check",
                                                       description: "Mail a certified check",
                                                       icon: FileText,
                                                       recommended: false
                                                  }
                                             ].map((method) => {
                                                  const IconComponent = method.icon;
                                                  return (
                                                       <Card
                                                            key={method.id}
                                                            className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${paymentMethod === method.id
                                                                 ? 'ring-2 ring-blue-500 shadow-lg'
                                                                 : 'hover:ring-1 hover:ring-slate-300'
                                                                 }`}
                                                            onClick={() => setPaymentMethod(method.id)}
                                                       >
                                                            <CardContent className="p-6">
                                                                 <div className="flex items-start space-x-4">
                                                                      <div className="p-3 bg-blue-50 rounded-lg">
                                                                           <IconComponent className="h-6 w-6 text-blue-600" />
                                                                      </div>
                                                                      <div className="flex-1">
                                                                           <div className="flex items-center space-x-2">
                                                                                <h4 className="font-medium text-slate-900">{method.title}</h4>
                                                                                {method.recommended && (
                                                                                     <Badge variant="secondary" className="bg-green-50 text-green-700">
                                                                                          Recommended
                                                                                     </Badge>
                                                                                )}
                                                                           </div>
                                                                           <p className="text-sm text-slate-600 mt-1">{method.description}</p>
                                                                      </div>
                                                                      <div className={`w-5 h-5 rounded-full border-2 ${paymentMethod === method.id
                                                                           ? 'bg-blue-600 border-blue-600'
                                                                           : 'border-slate-300'
                                                                           }`}>
                                                                           {paymentMethod === method.id && (
                                                                                <CheckCircle className="h-3 w-3 text-white m-0.5" />
                                                                           )}
                                                                      </div>
                                                                 </div>
                                                            </CardContent>
                                                       </Card>
                                                  );
                                             })}
                                        </div>

                                        {paymentMethod && (
                                             <Alert>
                                                  <AlertCircle className="h-4 w-4" />
                                                  <AlertDescription>
                                                       Processing fees may apply depending on the payment method selected. You&apos;ll see all fees before confirming.
                                                  </AlertDescription>
                                             </Alert>
                                        )}
                                   </div>
                              )}

                              {currentStep === 4 && selectedPlan && (
                                   <div className="space-y-6">
                                        <div className="text-center">
                                             <h3 className="text-xl font-bold text-slate-900">Review & Confirm</h3>
                                             <p className="text-slate-600">Please review your investment details before confirming</p>
                                        </div>

                                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                             <Card>
                                                  <CardHeader>
                                                       <CardTitle>Investment Summary</CardTitle>
                                                  </CardHeader>
                                                  <CardContent className="space-y-4">
                                                       <div className="space-y-3">
                                                            <div className="flex justify-between">
                                                                 <span className="text-slate-600">Investment Tier:</span>
                                                                 <span className="font-medium">Tier {selectedPlan.tier}</span>
                                                            </div>
                                                            <div className="flex justify-between">
                                                                 <span className="text-slate-600">Investment Amount:</span>
                                                                 <span className="font-medium">{formatCurrency(amount)}</span>
                                                            </div>
                                                            <div className="flex justify-between">
                                                                 <span className="text-slate-600">Investment Period:</span>
                                                                 <span className="font-medium">{selectedPlan.duration}</span>
                                                            </div>
                                                            <div className="flex justify-between">
                                                                 <span className="text-slate-600">Expected ROI:</span>
                                                                 <span className="font-medium text-green-600">{selectedPlan.roi}</span>
                                                            </div>
                                                            <div className="flex justify-between">
                                                                 <span className="text-slate-600">Investment Source:</span>
                                                                 <span className="font-medium capitalize">{investmentSource ? investmentSource.replace('_', ' ') : 'Not specified'}</span>
                                                            </div>
                                                            <div className="flex justify-between">
                                                                 <span className="text-slate-600">Payment Method:</span>
                                                                 <span className="font-medium capitalize">{paymentMethod ? paymentMethod.replace('_', ' ') : 'Not specified'}</span>
                                                            </div>
                                                            <div className="border-t pt-3">
                                                                 <div className="flex justify-between font-bold text-lg">
                                                                      <span>Total Return:</span>
                                                                      <span className="text-green-600">{formatCurrency(totalReturn)}</span>
                                                                 </div>
                                                            </div>
                                                       </div>
                                                  </CardContent>
                                             </Card>

                                             <div className="space-y-6">
                                                  <Alert>
                                                       <Shield className="h-4 w-4" />
                                                       <AlertDescription>
                                                            <strong>Important:</strong> Your investment will be locked for {selectedPlan.duration}.
                                                            Early withdrawal may result in penalties or loss of expected returns.
                                                       </AlertDescription>
                                                  </Alert>

                                                  <div className="space-y-4">
                                                       <div className="flex items-start space-x-3">
                                                                                                         <Checkbox
                                                  id="terms"
                                                  checked={agreeToTerms}
                                                  onCheckedChange={(checked) => setAgreeToTerms(Boolean(checked))}
                                             />
                                                            <label htmlFor="terms" className="text-sm text-slate-600 leading-5">
                                                                 I agree to the{" "}
                                                                 <a href="#" className="text-blue-600 hover:underline">
                                                                      Terms of Service
                                                                 </a>{" "}
                                                                 and{" "}
                                                                 <a href="#" className="text-blue-600 hover:underline">
                                                                      Investment Agreement
                                                                 </a>
                                                                 . I understand that this investment is subject to market risks and the specified lock-in period.
                                                            </label>
                                                       </div>

                                                       <Button
                                                            onClick={handleInvestmentSubmit}
                                                            disabled={!agreeToTerms || isProcessing}
                                                            className="w-full bg-blue-600 hover:bg-blue-700 py-3"
                                                            size="lg"
                                                       >
                                                            {isProcessing ? (
                                                                 <>
                                                                      <Clock className="h-5 w-5 mr-2 animate-spin" />
                                                                      Processing Investment...
                                                                 </>
                                                            ) : (
                                                                 <>
                                                                      <CheckCircle className="h-5 w-5 mr-2" />
                                                                      Confirm Investment of {formatCurrency(amount)}
                                                                 </>
                                                            )}
                                                       </Button>
                                                  </div>
                                             </div>
                                        </div>
                                   </div>
                              )}
                         </div>

                         {/* Navigation Buttons */}
                         <div className="flex justify-between pt-6 border-t">
                              <Button
                                   variant="outline"
                                   onClick={currentStep === 1 ? onClose : handlePrevious}
                                   disabled={isProcessing}
                              >
                                   {currentStep === 1 ? 'Cancel' : 'Previous'}
                              </Button>

                              {currentStep < 4 ? (
                                   <Button
                                        onClick={handleNext}
                                        disabled={!canProceedFromStep(currentStep)}
                                        className="bg-blue-600 hover:bg-blue-700"
                                   >
                                        Next
                                        <ArrowRight className="h-4 w-4 ml-2" />
                                   </Button>
                              ) : null}
                         </div>
                    </div>
               </DialogContent>
          </Dialog>
     );
}