import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function HeroSection() {
     return (
          <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-green-50 py-20 lg:py-32">
               <div className="container mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                         {/* Content */}
                         <div className="space-y-8">
                              <div className="space-y-4">
                                   <Badge variant="secondary" className="w-fit">
                                        Investment Platform
                                   </Badge>
                                   <h1 className="text-4xl lg:text-6xl font-bold tracking-tight">
                                        Invest in the Future of{" "}
                                        <span className="text-blue-600">Energy Infrastructure</span>
                                   </h1>
                                   <p className="text-xl text-muted-foreground max-w-2xl">
                                        Join McDermott International Limited's investment platform and be part of
                                        groundbreaking energy projects worldwide. Earn competitive returns while
                                        supporting sustainable energy solutions.
                                   </p>
                              </div>

                              <div className="flex flex-col sm:flex-row gap-4">
                                   <Button size="lg" asChild>
                                        <Link href="/invest">Start Investing</Link>
                                   </Button>
                                   <Button size="lg" variant="outline" asChild>
                                        <Link href="/investment-plans">View Plans</Link>
                                   </Button>
                              </div>

                              {/* Stats */}
                              <div className="grid grid-cols-3 gap-8 pt-8">
                                   <div className="text-center">
                                        <div className="text-2xl font-bold text-blue-600">8</div>
                                        <div className="text-sm text-muted-foreground">Investment Tiers</div>
                                   </div>
                                   <div className="text-center">
                                        <div className="text-2xl font-bold text-blue-600">10-45%</div>
                                        <div className="text-sm text-muted-foreground">ROI Range</div>
                                   </div>
                                   <div className="text-center">
                                        <div className="text-2xl font-bold text-blue-600">30-510</div>
                                        <div className="text-sm text-muted-foreground">Days Duration</div>
                                   </div>
                              </div>
                         </div>

                         {/* Investment Plans Preview */}
                         <div className="space-y-6">
                              <h3 className="text-2xl font-semibold text-center lg:text-left">
                                   Investment Opportunities
                              </h3>
                              <div className="grid gap-4">
                                   {[
                                        { tier: "Tier 1", amount: "$5K - $10K", roi: "10%", duration: "30 Days" },
                                        { tier: "Tier 2", amount: "$10K - $25K", roi: "15%", duration: "60 Days" },
                                        { tier: "Tier 3", amount: "$25K - $50K", roi: "20%", duration: "90 Days" },
                                   ].map((plan) => (
                                        <Card key={plan.tier} className="hover:shadow-lg transition-shadow">
                                             <CardContent className="p-6">
                                                  <div className="flex justify-between items-center">
                                                       <div>
                                                            <h4 className="font-semibold">{plan.tier}</h4>
                                                            <p className="text-sm text-muted-foreground">{plan.amount}</p>
                                                       </div>
                                                       <div className="text-right">
                                                            <div className="text-lg font-bold text-green-600">{plan.roi}</div>
                                                            <div className="text-sm text-muted-foreground">{plan.duration}</div>
                                                       </div>
                                                  </div>
                                             </CardContent>
                                        </Card>
                                   ))}
                              </div>
                              <div className="text-center lg:text-left">
                                   <Button variant="link" asChild>
                                        <Link href="/investment-plans">View All Plans →</Link>
                                   </Button>
                              </div>
                         </div>
                    </div>
               </div>
          </section>
     );
}