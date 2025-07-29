import { MainNavigation } from "@/components/layout/main-navigation";
import { Footer } from "@/components/layout/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Link from "next/link";

const investmentPlans = [
     {
          tier: 1,
          investmentAmount: "$5,000 – $10,000",
          duration: "30 Days",
          roi: "10%",
          minInvestment: 5000,
          maxInvestment: 10000,
          description: "Entry-level investment opportunity with quick returns"
     },
     {
          tier: 2,
          investmentAmount: "$10,000 – $25,000",
          duration: "60 Days",
          roi: "15%",
          minInvestment: 10000,
          maxInvestment: 25000,
          description: "Balanced investment with moderate duration and returns"
     },
     {
          tier: 3,
          investmentAmount: "$25,000 – $50,000",
          duration: "90 Days",
          roi: "20%",
          minInvestment: 25000,
          maxInvestment: 50000,
          description: "Premium investment tier with enhanced returns"
     },
     {
          tier: 4,
          investmentAmount: "$50,000 – $100,000",
          duration: "150 Days",
          roi: "25%",
          minInvestment: 50000,
          maxInvestment: 100000,
          description: "High-value investment with substantial returns"
     },
     {
          tier: 5,
          investmentAmount: "$100,000 – $500,000",
          duration: "210 Days",
          roi: "30%",
          minInvestment: 100000,
          maxInvestment: 500000,
          description: "Professional investment tier for serious investors"
     },
     {
          tier: 6,
          investmentAmount: "$500,000 – $1,000,000",
          duration: "300 Days",
          roi: "35%",
          minInvestment: 500000,
          maxInvestment: 1000000,
          description: "Institutional-level investment opportunities"
     },
     {
          tier: 7,
          investmentAmount: "$1,000,000 – $5,000,000",
          duration: "365 Days",
          roi: "40%",
          minInvestment: 1000000,
          maxInvestment: 5000000,
          description: "Ultra-premium investment for major investors"
     },
     {
          tier: 8,
          investmentAmount: "$5,000,000 – $10,000,000",
          duration: "510 Days",
          roi: "45%",
          minInvestment: 5000000,
          maxInvestment: 10000000,
          description: "Exclusive investment tier with maximum returns"
     }
];

export default function InvestmentPlansPage() {
     return (
          <div className="min-h-screen flex flex-col">
               <MainNavigation />
               <main className="flex-1">
                    {/* Hero Section */}
                    <section className="bg-gradient-to-br from-blue-50 to-green-50 py-20">
                         <div className="container mx-auto px-4">
                              <div className="max-w-4xl mx-auto text-center space-y-6">
                                   <Badge variant="secondary" className="w-fit mx-auto">
                                        Investment Plans
                                   </Badge>
                                   <h1 className="text-4xl lg:text-6xl font-bold tracking-tight">
                                        Choose Your{" "}
                                        <span className="text-blue-600">Investment Tier</span>
                                   </h1>
                                   <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                                        Explore our comprehensive range of investment opportunities designed to
                                        meet various investment goals and risk appetites. Each tier offers
                                        competitive returns with transparent terms.
                                   </p>
                              </div>
                         </div>
                    </section>

                    {/* Investment Plans Grid */}
                    <section className="py-20">
                         <div className="container mx-auto px-4">
                              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                   {investmentPlans.map((plan) => (
                                        <Card key={plan.tier} className="relative overflow-hidden hover:shadow-lg transition-all duration-300">
                                             <div className={`absolute top-0 left-0 right-0 h-2 ${plan.tier <= 3 ? 'bg-green-500' :
                                                       plan.tier <= 5 ? 'bg-blue-500' :
                                                            plan.tier <= 7 ? 'bg-purple-500' : 'bg-orange-500'
                                                  }`} />
                                             <CardHeader className="pb-4">
                                                  <div className="flex justify-between items-start">
                                                       <div>
                                                            <CardTitle className="text-2xl">Tier {plan.tier}</CardTitle>
                                                            <p className="text-sm text-muted-foreground mt-1">{plan.description}</p>
                                                       </div>
                                                       <Badge variant="outline" className="text-xs">
                                                            {plan.tier <= 3 ? 'Starter' :
                                                                 plan.tier <= 5 ? 'Professional' :
                                                                      plan.tier <= 7 ? 'Premium' : 'Exclusive'}
                                                       </Badge>
                                                  </div>
                                             </CardHeader>
                                             <CardContent className="space-y-6">
                                                  <div className="grid grid-cols-2 gap-4">
                                                       <div className="text-center">
                                                            <p className="text-sm text-muted-foreground">Investment</p>
                                                            <p className="font-semibold">{plan.investmentAmount}</p>
                                                       </div>
                                                       <div className="text-center">
                                                            <p className="text-sm text-muted-foreground">Duration</p>
                                                            <p className="font-semibold">{plan.duration}</p>
                                                       </div>
                                                  </div>

                                                  <div className="text-center p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg">
                                                       <p className="text-sm text-muted-foreground">Return on Investment</p>
                                                       <p className="text-3xl font-bold text-green-600">{plan.roi}</p>
                                                  </div>

                                                  <div className="space-y-3">
                                                       <div className="flex justify-between text-sm">
                                                            <span className="text-muted-foreground">Min Investment:</span>
                                                            <span className="font-semibold">${plan.minInvestment.toLocaleString()}</span>
                                                       </div>
                                                       <div className="flex justify-between text-sm">
                                                            <span className="text-muted-foreground">Max Investment:</span>
                                                            <span className="font-semibold">${plan.maxInvestment.toLocaleString()}</span>
                                                       </div>
                                                  </div>

                                                  <Button className="w-full" asChild>
                                                       <Link href="/invest">Invest Now</Link>
                                                  </Button>
                                             </CardContent>
                                        </Card>
                                   ))}
                              </div>
                         </div>
                    </section>

                    {/* Comparison Table */}
                    <section className="py-20 bg-gray-50">
                         <div className="container mx-auto px-4">
                              <div className="text-center mb-16">
                                   <h2 className="text-3xl font-bold mb-4">Investment Plans Comparison</h2>
                                   <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                                        Compare all investment tiers to find the perfect match for your investment goals.
                                   </p>
                              </div>
                              <div className="overflow-x-auto">
                                   <Table>
                                        <TableHeader>
                                             <TableRow>
                                                  <TableHead>Tier</TableHead>
                                                  <TableHead>Investment Amount</TableHead>
                                                  <TableHead>Duration</TableHead>
                                                  <TableHead>ROI</TableHead>
                                                  <TableHead>Category</TableHead>
                                                  <TableHead>Action</TableHead>
                                             </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                             {investmentPlans.map((plan) => (
                                                  <TableRow key={plan.tier}>
                                                       <TableCell className="font-semibold">Tier {plan.tier}</TableCell>
                                                       <TableCell>{plan.investmentAmount}</TableCell>
                                                       <TableCell>{plan.duration}</TableCell>
                                                       <TableCell className="font-bold text-green-600">{plan.roi}</TableCell>
                                                       <TableCell>
                                                            <Badge variant="outline" className="text-xs">
                                                                 {plan.tier <= 3 ? 'Starter' :
                                                                      plan.tier <= 5 ? 'Professional' :
                                                                           plan.tier <= 7 ? 'Premium' : 'Exclusive'}
                                                            </Badge>
                                                       </TableCell>
                                                       <TableCell>
                                                            <Button size="sm" asChild>
                                                                 <Link href="/invest">Invest</Link>
                                                            </Button>
                                                       </TableCell>
                                                  </TableRow>
                                             ))}
                                        </TableBody>
                                   </Table>
                              </div>
                         </div>
                    </section>

                    {/* Investment Benefits */}
                    <section className="py-20">
                         <div className="container mx-auto px-4">
                              <div className="text-center mb-16">
                                   <h2 className="text-3xl font-bold mb-4">Why Invest with McDermott?</h2>
                                   <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                                        Discover the advantages of investing in our energy infrastructure projects.
                                   </p>
                              </div>
                              <div className="grid md:grid-cols-3 gap-8">
                                   {[
                                        {
                                             title: "Proven Track Record",
                                             description: "50+ years of successful project delivery across 100+ countries",
                                             icon: "📈"
                                        },
                                        {
                                             title: "Transparent Returns",
                                             description: "Clear, predictable ROI with no hidden fees or charges",
                                             icon: "🔍"
                                        },
                                        {
                                             title: "Global Diversification",
                                             description: "Invest in projects across multiple regions and energy sectors",
                                             icon: "🌍"
                                        },
                                        {
                                             title: "Expert Management",
                                             description: "Experienced team managing your investments with care",
                                             icon: "👥"
                                        },
                                        {
                                             title: "Sustainable Focus",
                                             description: "Commitment to environmental responsibility and clean energy",
                                             icon: "🌱"
                                        },
                                        {
                                             title: "Flexible Options",
                                             description: "Choose from 8 different tiers to match your investment goals",
                                             icon: "⚡"
                                        }
                                   ].map((benefit) => (
                                        <Card key={benefit.title} className="text-center">
                                             <CardHeader>
                                                  <div className="text-4xl mb-4">{benefit.icon}</div>
                                                  <CardTitle>{benefit.title}</CardTitle>
                                             </CardHeader>
                                             <CardContent>
                                                  <p className="text-muted-foreground">{benefit.description}</p>
                                             </CardContent>
                                        </Card>
                                   ))}
                              </div>
                         </div>
                    </section>

                    {/* CTA Section */}
                    <section className="py-20 bg-blue-600 text-white">
                         <div className="container mx-auto px-4 text-center">
                              <h2 className="text-3xl font-bold mb-4">Ready to Start Investing?</h2>
                              <p className="text-xl mb-8 max-w-2xl mx-auto">
                                   Join thousands of investors who trust McDermott with their capital.
                                   Start your investment journey today.
                              </p>
                              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                   <Button size="lg" variant="secondary" asChild>
                                        <Link href="/invest">Start Investing</Link>
                                   </Button>
                                   <Button size="lg" variant="outline" asChild>
                                        <Link href="/contact">Contact Us</Link>
                                   </Button>
                              </div>
                         </div>
                    </section>
               </main>
               <Footer />
          </div>
     );
}