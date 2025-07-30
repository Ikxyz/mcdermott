import { DashboardLayout } from "@/components/dashboard/dashboard-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
     Target,
     TrendingUp,
     Clock,
     DollarSign,
     ArrowRight,
     Star,
     Shield,
     Zap,
     Crown
} from "lucide-react";

const investmentTiers = [
     {
          tier: 1,
          range: "$5,000 - $10,000",
          duration: "30 Days",
          roi: "10%",
          minInvestment: 5000,
          maxInvestment: 10000,
          color: "bg-slate-500",
          bgColor: "bg-slate-50",
          borderColor: "border-slate-200",
          icon: Target,
          level: "Entry",
          description: "Perfect for first-time investors looking to test the waters"
     },
     {
          tier: 2,
          range: "$10,000 - $25,000",
          duration: "60 Days",
          roi: "15%",
          minInvestment: 10000,
          maxInvestment: 25000,
          color: "bg-blue-500",
          bgColor: "bg-blue-50",
          borderColor: "border-blue-200",
          icon: Target,
          level: "Starter",
          description: "Ideal for building your investment foundation"
     },
     {
          tier: 3,
          range: "$25,000 - $50,000",
          duration: "90 Days",
          roi: "20%",
          minInvestment: 25000,
          maxInvestment: 50000,
          color: "bg-green-500",
          bgColor: "bg-green-50",
          borderColor: "border-green-200",
          icon: TrendingUp,
          level: "Growth",
          description: "Accelerate your returns with medium-term growth"
     },
     {
          tier: 4,
          range: "$50,000 - $100,000",
          duration: "150 Days",
          roi: "25%",
          minInvestment: 50000,
          maxInvestment: 100000,
          color: "bg-purple-500",
          bgColor: "bg-purple-50",
          borderColor: "border-purple-200",
          icon: Star,
          level: "Advanced",
          description: "Enhanced returns for serious investors"
     },
     {
          tier: 5,
          range: "$100,000 - $500,000",
          duration: "210 Days",
          roi: "30%",
          minInvestment: 100000,
          maxInvestment: 500000,
          color: "bg-orange-500",
          bgColor: "bg-orange-50",
          borderColor: "border-orange-200",
          icon: Zap,
          level: "Premium",
          description: "High-value investments with premium returns"
     },
     {
          tier: 6,
          range: "$500,000 - $1,000,000",
          duration: "300 Days",
          roi: "35%",
          minInvestment: 500000,
          maxInvestment: 1000000,
          color: "bg-red-500",
          bgColor: "bg-red-50",
          borderColor: "border-red-200",
          icon: Shield,
          level: "Elite",
          description: "Exclusive tier for substantial portfolio growth"
     },
     {
          tier: 7,
          range: "$1,000,000 - $5,000,000",
          duration: "365 Days",
          roi: "40%",
          minInvestment: 1000000,
          maxInvestment: 5000000,
          color: "bg-yellow-500",
          bgColor: "bg-yellow-50",
          borderColor: "border-yellow-200",
          icon: Crown,
          level: "Platinum",
          description: "Ultra-high returns for major investors"
     },
     {
          tier: 8,
          range: "$5,000,000 - $10,000,000",
          duration: "510 Days",
          roi: "45%",
          minInvestment: 5000000,
          maxInvestment: 10000000,
          color: "bg-gradient-to-r from-purple-600 to-pink-600",
          bgColor: "bg-gradient-to-br from-purple-50 to-pink-50",
          borderColor: "border-purple-300",
          icon: Crown,
          level: "Diamond",
          description: "Maximum returns for institutional-level investments"
     },
];

export default function InvestmentTiersPage() {
     const calculateProjectedReturn = (investment: number, roi: string) => {
          const roiPercent = parseInt(roi) / 100;
          return investment * (1 + roiPercent);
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
                              <Button variant="outline">
                                   Compare Tiers
                              </Button>
                              <Button className="bg-blue-600 hover:bg-blue-700">
                                   Start Investing
                              </Button>
                         </div>
                    </div>

                    {/* ROI Progression Chart */}
                    <Card>
                         <CardHeader>
                              <CardTitle className="flex items-center space-x-2">
                                   <TrendingUp className="h-5 w-5 text-blue-600" />
                                   <span>ROI Progression Across Tiers</span>
                              </CardTitle>
                              <p className="text-sm text-slate-600">Higher tiers offer increased returns with longer commitment periods</p>
                         </CardHeader>
                         <CardContent>
                              <div className="space-y-4">
                                   {investmentTiers.map((tier, index) => (
                                        <div key={tier.tier} className="flex items-center space-x-4">
                                             <div className="w-16 text-center">
                                                  <Badge variant="outline" className="text-xs">
                                                       T{tier.tier}
                                                  </Badge>
                                             </div>
                                             <div className="flex-1">
                                                  <div className="flex items-center justify-between mb-2">
                                                       <span className="text-sm font-medium text-slate-700">{tier.range}</span>
                                                       <span className="text-lg font-bold text-green-600">{tier.roi}</span>
                                                  </div>
                                                  <Progress
                                                       value={(parseInt(tier.roi) / 45) * 100}
                                                       className="h-3"
                                                  />
                                             </div>
                                             <div className="w-20 text-right">
                                                  <span className="text-xs text-slate-500">{tier.duration}</span>
                                             </div>
                                        </div>
                                   ))}
                              </div>
                         </CardContent>
                    </Card>

                    {/* Investment Tiers Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                         {investmentTiers.map((tier) => {
                              const IconComponent = tier.icon;
                              const isHighTier = tier.tier >= 6;

                              return (
                                   <Card
                                        key={tier.tier}
                                        className={`relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:scale-105 ${tier.borderColor} ${isHighTier ? 'ring-2 ring-yellow-200' : ''
                                             }`}
                                   >
                                        {isHighTier && (
                                             <div className="absolute top-0 right-0 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-bl-lg">
                                                  PREMIUM
                                             </div>
                                        )}

                                        <CardHeader className={`${tier.bgColor} border-b ${tier.borderColor}`}>
                                             <div className="flex items-center justify-between">
                                                  <div className="flex items-center space-x-2">
                                                       <div className={`w-10 h-10 ${tier.color} rounded-lg flex items-center justify-center`}>
                                                            <IconComponent className="h-5 w-5 text-white" />
                                                       </div>
                                                       <div>
                                                            <CardTitle className="text-lg">Tier {tier.tier}</CardTitle>
                                                            <p className="text-xs text-slate-500">{tier.level}</p>
                                                       </div>
                                                  </div>
                                                  <div className="text-right">
                                                       <div className="text-2xl font-bold text-green-600">{tier.roi}</div>
                                                       <p className="text-xs text-slate-500">ROI</p>
                                                  </div>
                                             </div>
                                        </CardHeader>

                                        <CardContent className="p-6 space-y-4">
                                             <div>
                                                  <p className="text-sm text-slate-600 mb-2">{tier.description}</p>
                                             </div>

                                             <div className="space-y-3">
                                                  <div className="flex items-center justify-between">
                                                       <span className="text-sm text-slate-600">Investment Range</span>
                                                       <span className="text-sm font-medium">{tier.range}</span>
                                                  </div>

                                                  <div className="flex items-center justify-between">
                                                       <span className="text-sm text-slate-600">Duration</span>
                                                       <div className="flex items-center space-x-1">
                                                            <Clock className="h-3 w-3 text-slate-400" />
                                                            <span className="text-sm font-medium">{tier.duration}</span>
                                                       </div>
                                                  </div>

                                                  <div className="flex items-center justify-between">
                                                       <span className="text-sm text-slate-600">Min. Investment</span>
                                                       <span className="text-sm font-medium">
                                                            ${tier.minInvestment.toLocaleString()}
                                                       </span>
                                                  </div>
                                             </div>

                                             <div className="border-t pt-4">
                                                  <div className="text-center mb-3">
                                                       <p className="text-xs text-slate-500 mb-1">Projected Return on ${tier.minInvestment.toLocaleString()}</p>
                                                       <p className="text-lg font-bold text-green-600">
                                                            ${calculateProjectedReturn(tier.minInvestment, tier.roi).toLocaleString()}
                                                       </p>
                                                  </div>

                                                  <Button
                                                       className={`w-full ${isHighTier ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700' : 'bg-blue-600 hover:bg-blue-700'}`}
                                                  >
                                                       Invest in Tier {tier.tier}
                                                       <ArrowRight className="h-4 w-4 ml-2" />
                                                  </Button>
                                             </div>
                                        </CardContent>
                                   </Card>
                              );
                         })}
                    </div>

                    {/* Tier Comparison Table */}
                    <Card>
                         <CardHeader>
                              <CardTitle>Tier Comparison Overview</CardTitle>
                              <p className="text-sm text-slate-600">Compare all investment tiers side by side</p>
                         </CardHeader>
                         <CardContent>
                              <div className="overflow-x-auto">
                                   <table className="w-full text-sm">
                                        <thead>
                                             <tr className="border-b border-slate-200">
                                                  <th className="text-left py-3 px-4 font-medium text-slate-700">Tier</th>
                                                  <th className="text-left py-3 px-4 font-medium text-slate-700">Level</th>
                                                  <th className="text-left py-3 px-4 font-medium text-slate-700">Investment Range</th>
                                                  <th className="text-left py-3 px-4 font-medium text-slate-700">Duration</th>
                                                  <th className="text-left py-3 px-4 font-medium text-slate-700">ROI</th>
                                                  <th className="text-left py-3 px-4 font-medium text-slate-700">Min Return</th>
                                                  <th className="text-left py-3 px-4 font-medium text-slate-700">Action</th>
                                             </tr>
                                        </thead>
                                        <tbody>
                                             {investmentTiers.map((tier) => (
                                                  <tr key={tier.tier} className="border-b border-slate-100 hover:bg-slate-50">
                                                       <td className="py-3 px-4">
                                                            <Badge variant="outline" className="text-xs">
                                                                 Tier {tier.tier}
                                                            </Badge>
                                                       </td>
                                                       <td className="py-3 px-4">
                                                            <span className="text-sm font-medium">{tier.level}</span>
                                                       </td>
                                                       <td className="py-3 px-4 text-sm">{tier.range}</td>
                                                       <td className="py-3 px-4 text-sm">{tier.duration}</td>
                                                       <td className="py-3 px-4">
                                                            <span className="text-sm font-bold text-green-600">{tier.roi}</span>
                                                       </td>
                                                       <td className="py-3 px-4 text-sm font-medium">
                                                            ${calculateProjectedReturn(tier.minInvestment, tier.roi).toLocaleString()}
                                                       </td>
                                                       <td className="py-3 px-4">
                                                            <Button size="sm" variant="outline" className="text-xs">
                                                                 Select
                                                            </Button>
                                                       </td>
                                                  </tr>
                                             ))}
                                        </tbody>
                                   </table>
                              </div>
                         </CardContent>
                    </Card>

                    {/* Investment Calculator */}
                    <Card>
                         <CardHeader>
                              <CardTitle className="flex items-center space-x-2">
                                   <DollarSign className="h-5 w-5 text-blue-600" />
                                   <span>Investment Calculator</span>
                              </CardTitle>
                              <p className="text-sm text-slate-600">Calculate your potential returns across different tiers</p>
                         </CardHeader>
                         <CardContent>
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                   <div className="space-y-4">
                                        <h4 className="font-medium text-slate-900">Sample Calculations</h4>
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