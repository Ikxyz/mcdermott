"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import {
     Target,
     TrendingUp,
     Clock,
     DollarSign,
     ArrowRight,
     Star,
     Shield,
     Zap,
     Crown,
     Plus,
     CheckCircle,
     AlertCircle,
     Calculator
} from "lucide-react";
import { investmentTiers, formatCurrency, InvestmentTier } from "@/lib/mock-data";
import { LucideIcon } from "lucide-react";

export default function InvestmentTiersPage() {
     const searchParams = useSearchParams();
     const selectedTierParam = searchParams.get('tier');

     const [selectedTier, setSelectedTier] = useState<number | null>(
          selectedTierParam ? parseInt(selectedTierParam) : null
     );
     const [investmentAmount, setInvestmentAmount] = useState("");
     const [isInvesting, setIsInvesting] = useState(false);
     const [showInvestmentDialog, setShowInvestmentDialog] = useState(false);

     // Enhanced tier data with colors and icons
     const enhancedTiers = investmentTiers.map((tier, index) => ({
          ...tier,
          color: [
               "bg-slate-500", "bg-blue-500", "bg-green-500", "bg-purple-500",
               "bg-orange-500", "bg-red-500", "bg-indigo-500", "bg-yellow-500"
          ][index],
          bgColor: [
               "bg-slate-50", "bg-blue-50", "bg-green-50", "bg-purple-50",
               "bg-orange-50", "bg-red-50", "bg-indigo-50", "bg-yellow-50"
          ][index],
          borderColor: [
               "border-slate-200", "border-blue-200", "border-green-200", "border-purple-200",
               "border-orange-200", "border-red-200", "border-indigo-200", "border-yellow-200"
          ][index],
          icon: [Target, Star, Shield, Crown, Zap, TrendingUp, DollarSign, Crown][index],
          level: ["Entry", "Starter", "Growth", "Advanced", "Premium", "Elite", "Professional", "Ultimate"][index],
          description: [
               "Perfect for first-time investors looking to test the waters",
               "Ideal for building your investment foundation",
               "Great for moderate risk-takers seeking steady growth",
               "Perfect for experienced investors wanting higher returns",
               "Premium tier for serious investors with substantial capital",
               "Elite level for high-net-worth individuals",
               "Professional grade investments for institutional-level returns",
               "Ultimate tier for maximum returns and exclusive benefits"
          ][index]
     }));

     useEffect(() => {
          if (selectedTierParam) {
               const tierNum = parseInt(selectedTierParam);
               setSelectedTier(tierNum);
               // Scroll to the specific tier
               setTimeout(() => {
                    const tierElement = document.getElementById(`tier-${tierNum}`);
                    if (tierElement) {
                         tierElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
               }, 100);
          }
     }, [selectedTierParam]);

     const handleInvestment = async (tier: InvestmentTier & { color: string; bgColor: string; borderColor: string; icon: LucideIcon; level: string; description: string }) => {
          const amount = parseFloat(investmentAmount);

          if (amount < tier.minInvestment || amount > tier.maxInvestment) {
               alert(`Investment amount must be between ${formatCurrency(tier.minInvestment)} and ${formatCurrency(tier.maxInvestment)}`);
               return;
          }

          setIsInvesting(true);

          // Simulate investment processing
          setTimeout(() => {
               setIsInvesting(false);
               setShowInvestmentDialog(false);
               setInvestmentAmount("");
               alert(`Successfully invested ${formatCurrency(amount)} in Tier ${tier.tier}!`);
          }, 2000);
     };

     const calculateReturns = (amount: number, roiPercentage: number) => {
          const roi = (amount * roiPercentage) / 100;
          return {
               roi,
               total: amount + roi
          };
     };

     return (
          <DashboardLayout userRole="investor">
               <div className="space-y-8">
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                         <div>
                              <h1 className="text-3xl font-bold text-slate-900">Investment Tiers</h1>
                              <p className="text-slate-600 mt-1">Choose your investment level and maximize your returns</p>
                         </div>
                         <div className="flex items-center space-x-3 mt-4 sm:mt-0">
                              <Button variant="outline" className="flex items-center space-x-2">
                                   <Calculator className="h-4 w-4" />
                                   <span>ROI Calculator</span>
                              </Button>
                              <Button className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700">
                                   <TrendingUp className="h-4 w-4" />
                                   <span>Compare Tiers</span>
                              </Button>
                         </div>
                    </div>

                    {selectedTierParam && (
                         <Alert>
                              <Target className="h-4 w-4" />
                              <AlertDescription>
                                   You&apos;ve selected Tier {selectedTierParam}. Scroll down to see the details and start investing.
                              </AlertDescription>
                         </Alert>
                    )}

                    {/* Investment Tiers Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                         {enhancedTiers.map((tier) => {
                              const IconComponent = tier.icon;
                              const isSelected = selectedTier === tier.tier;

                              return (
                                   <Card
                                        key={tier.tier}
                                        id={`tier-${tier.tier}`}
                                        className={`relative transition-all duration-300 hover:shadow-xl ${isSelected ? 'ring-2 ring-blue-500 shadow-lg scale-105' : 'hover:scale-102'
                                             }`}
                                   >
                                        <CardHeader className={`${tier.bgColor} ${tier.borderColor} border-b`}>
                                             <div className="flex items-center justify-between">
                                                  <div className="flex items-center space-x-3">
                                                       <div className={`p-2 ${tier.color} rounded-lg`}>
                                                            <IconComponent className="h-5 w-5 text-white" />
                                                       </div>
                                                       <div>
                                                            <CardTitle className="text-lg">Tier {tier.tier}</CardTitle>
                                                            <Badge variant="outline" className="text-xs">
                                                                 {tier.level}
                                                            </Badge>
                                                       </div>
                                                  </div>
                                                  <div className="text-right">
                                                       <p className="text-2xl font-bold text-slate-900">{tier.roi}</p>
                                                       <p className="text-xs text-slate-600">ROI</p>
                                                  </div>
                                             </div>
                                        </CardHeader>
                                        <CardContent className="p-6 space-y-4">
                                             <div className="space-y-3">
                                                  <div className="flex items-center justify-between">
                                                       <span className="text-sm text-slate-600">Investment Range</span>
                                                       <span className="font-medium">{tier.range}</span>
                                                  </div>
                                                  <div className="flex items-center justify-between">
                                                       <span className="text-sm text-slate-600">Duration</span>
                                                       <span className="font-medium flex items-center">
                                                            <Clock className="h-4 w-4 mr-1" />
                                                            {tier.duration}
                                                       </span>
                                                  </div>
                                                  <div className="flex items-center justify-between">
                                                       <span className="text-sm text-slate-600">Min Investment</span>
                                                       <span className="font-medium">{formatCurrency(tier.minInvestment)}</span>
                                                  </div>
                                             </div>

                                             <div className="pt-3 border-t border-slate-200">
                                                  <p className="text-sm text-slate-600 mb-3">{tier.description}</p>
                                             </div>

                                             {/* Investment Example */}
                                             <div className="p-3 bg-slate-50 rounded-lg">
                                                  <p className="text-xs font-medium text-slate-700 mb-2">Example Investment</p>
                                                  <div className="text-center">
                                                       <p className="text-sm text-slate-600">Invest {formatCurrency(tier.minInvestment)}</p>
                                                       <ArrowRight className="h-4 w-4 mx-auto my-1 text-slate-400" />
                                                       <p className="text-sm font-bold text-green-600">
                                                            Return {formatCurrency(tier.minInvestment + (tier.minInvestment * tier.roiPercentage / 100))}
                                                       </p>
                                                  </div>
                                             </div>

                                             <Dialog>
                                                  <DialogTrigger asChild>
                                                       <Button
                                                            className="w-full bg-blue-600 hover:bg-blue-700"
                                                            onClick={() => setSelectedTier(tier.tier)}
                                                       >
                                                            <Plus className="h-4 w-4 mr-2" />
                                                            Start Investing
                                                       </Button>
                                                  </DialogTrigger>
                                                  <DialogContent className="sm:max-w-md">
                                                       <DialogHeader>
                                                            <DialogTitle className="flex items-center space-x-2">
                                                                 <div className={`p-2 ${tier.color} rounded-lg`}>
                                                                      <IconComponent className="h-5 w-5 text-white" />
                                                                 </div>
                                                                 <span>Invest in Tier {tier.tier}</span>
                                                            </DialogTitle>
                                                       </DialogHeader>
                                                       <div className="space-y-6">
                                                            <div className="grid grid-cols-2 gap-4 text-center">
                                                                 <div className="p-3 bg-blue-50 rounded-lg">
                                                                      <p className="text-sm text-slate-600">Duration</p>
                                                                      <p className="font-bold">{tier.duration}</p>
                                                                 </div>
                                                                 <div className="p-3 bg-green-50 rounded-lg">
                                                                      <p className="text-sm text-slate-600">Expected ROI</p>
                                                                      <p className="font-bold text-green-600">{tier.roi}</p>
                                                                 </div>
                                                            </div>

                                                            <div className="space-y-4">
                                                                 <div>
                                                                      <Label htmlFor="amount">Investment Amount</Label>
                                                                      <div className="relative">
                                                                           <DollarSign className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                                                                           <Input
                                                                                id="amount"
                                                                                type="number"
                                                                                placeholder={`Min: ${formatCurrency(tier.minInvestment)}`}
                                                                                value={investmentAmount}
                                                                                onChange={(e) => setInvestmentAmount(e.target.value)}
                                                                                className="pl-9"
                                                                                min={tier.minInvestment}
                                                                                max={tier.maxInvestment}
                                                                           />
                                                                      </div>
                                                                      <p className="text-xs text-slate-600 mt-1">
                                                                           Range: {formatCurrency(tier.minInvestment)} - {formatCurrency(tier.maxInvestment)}
                                                                      </p>
                                                                 </div>

                                                                 {investmentAmount && !isNaN(parseFloat(investmentAmount)) && (
                                                                      <div className="p-4 bg-slate-50 rounded-lg">
                                                                           <h4 className="font-medium text-slate-900 mb-2">Investment Summary</h4>
                                                                           <div className="space-y-2 text-sm">
                                                                                <div className="flex justify-between">
                                                                                     <span>Investment Amount:</span>
                                                                                     <span>{formatCurrency(parseFloat(investmentAmount))}</span>
                                                                                </div>
                                                                                <div className="flex justify-between">
                                                                                     <span>Expected ROI ({tier.roi}):</span>
                                                                                     <span className="text-green-600">
                                                                                          +{formatCurrency(calculateReturns(parseFloat(investmentAmount), tier.roiPercentage).roi)}
                                                                                     </span>
                                                                                </div>
                                                                                <div className="flex justify-between font-medium border-t pt-2">
                                                                                     <span>Total Return:</span>
                                                                                     <span className="text-green-600">
                                                                                          {formatCurrency(calculateReturns(parseFloat(investmentAmount), tier.roiPercentage).total)}
                                                                                     </span>
                                                                                </div>
                                                                           </div>
                                                                      </div>
                                                                 )}

                                                                 <Alert>
                                                                      <AlertCircle className="h-4 w-4" />
                                                                      <AlertDescription>
                                                                           Your investment will be locked for {tier.duration}. Returns are calculated and paid at maturity.
                                                                      </AlertDescription>
                                                                 </Alert>

                                                                 <div className="flex space-x-3">
                                                                      <Button
                                                                           variant="outline"
                                                                           className="flex-1"
                                                                           onClick={() => {
                                                                                setInvestmentAmount("");
                                                                                setSelectedTier(null);
                                                                           }}
                                                                      >
                                                                           Cancel
                                                                      </Button>
                                                                      <Button
                                                                           className="flex-1 bg-blue-600 hover:bg-blue-700"
                                                                           onClick={() => handleInvestment(tier)}
                                                                           disabled={isInvesting || !investmentAmount || isNaN(parseFloat(investmentAmount))}
                                                                      >
                                                                           {isInvesting ? (
                                                                                <>
                                                                                     <Clock className="h-4 w-4 mr-2 animate-spin" />
                                                                                     Processing...
                                                                                </>
                                                                           ) : (
                                                                                <>
                                                                                     <CheckCircle className="h-4 w-4 mr-2" />
                                                                                     Confirm Investment
                                                                                </>
                                                                           )}
                                                                      </Button>
                                                                 </div>
                                                            </div>
                                                       </div>
                                                  </DialogContent>
                                             </Dialog>
                                        </CardContent>
                                   </Card>
                              );
                         })}
                    </div>

                    {/* Additional Information */}
                    <Card>
                         <CardHeader>
                              <CardTitle>Investment Information</CardTitle>
                         </CardHeader>
                         <CardContent>
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                   <div>
                                        <h4 className="font-medium text-slate-900 mb-4">Investment Examples</h4>
                                        <div className="space-y-3">
                                             <div className="p-3 border border-slate-200 rounded-lg">
                                                  <p className="text-sm font-medium">$10,000 Investment</p>
                                                  <p className="text-xs text-slate-500">Tier 2 - 60 Days</p>
                                                  <p className="text-lg font-bold text-green-600">$11,500 Return</p>
                                             </div>
                                             <div className="p-3 border border-slate-200 rounded-lg">
                                                  <p className="text-sm font-medium">$100,000 Investment</p>
                                                  <p className="text-xs text-slate-500">Tier 5 - 210 Days</p>
                                                  <p className="text-lg font-bold text-green-600">$130,000 Return</p>
                                             </div>
                                             <div className="p-3 border border-slate-200 rounded-lg">
                                                  <p className="text-sm font-medium">$1,000,000 Investment</p>
                                                  <p className="text-xs text-slate-500">Tier 7 - 365 Days</p>
                                                  <p className="text-lg font-bold text-green-600">$1,400,000 Return</p>
                                             </div>
                                        </div>
                                   </div>

                                   <div className="md:col-span-2">
                                        <div className="bg-slate-50 p-6 rounded-lg">
                                             <h4 className="font-medium text-slate-900 mb-4">Why Choose Higher Tiers?</h4>
                                             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                  <div className="flex items-start space-x-3">
                                                       <TrendingUp className="h-5 w-5 text-green-600 mt-0.5" />
                                                       <div>
                                                            <p className="text-sm font-medium text-slate-900">Higher Returns</p>
                                                            <p className="text-xs text-slate-600">Up to 45% ROI on premium tiers</p>
                                                       </div>
                                                  </div>
                                                  <div className="flex items-start space-x-3">
                                                       <Shield className="h-5 w-5 text-blue-600 mt-0.5" />
                                                       <div>
                                                            <p className="text-sm font-medium text-slate-900">Priority Support</p>
                                                            <p className="text-xs text-slate-600">Dedicated account management</p>
                                                       </div>
                                                  </div>
                                                  <div className="flex items-start space-x-3">
                                                       <Star className="h-5 w-5 text-purple-600 mt-0.5" />
                                                       <div>
                                                            <p className="text-sm font-medium text-slate-900">Exclusive Access</p>
                                                            <p className="text-xs text-slate-600">Premium investment opportunities</p>
                                                       </div>
                                                  </div>
                                                  <div className="flex items-start space-x-3">
                                                       <Crown className="h-5 w-5 text-yellow-600 mt-0.5" />
                                                       <div>
                                                            <p className="text-sm font-medium text-slate-900">VIP Benefits</p>
                                                            <p className="text-xs text-slate-600">Special perks and rewards</p>
                                                       </div>
                                                  </div>
                                             </div>
                                        </div>
                                   </div>
                              </div>
                         </CardContent>
                    </Card>
               </div>
          </DashboardLayout>
     );
}