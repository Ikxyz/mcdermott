import { MainNavigation } from "@/components/layout/main-navigation";
import { Footer } from "@/components/layout/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function AboutPage() {
     return (
          <div className="min-h-screen flex flex-col">
               <MainNavigation />
               <main className="flex-1">
                    {/* Hero Section */}
                    <section className="bg-gradient-to-br from-blue-50 to-green-50 py-20">
                         <div className="container mx-auto px-4">
                              <div className="max-w-4xl mx-auto text-center space-y-6">
                                   <Badge variant="secondary" className="w-fit mx-auto">
                                        About McDermott
                                   </Badge>
                                   <h1 className="text-4xl lg:text-6xl font-bold tracking-tight">
                                        Engineering the Future of{" "}
                                        <span className="text-blue-600">Energy Infrastructure</span>
                                   </h1>
                                   <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                                        McDermott International Limited is a premier, fully integrated provider of
                                        engineering, procurement, construction, and installation services for energy
                                        infrastructure projects worldwide.
                                   </p>
                              </div>
                         </div>
                    </section>

                    {/* Company Overview */}
                    <section className="py-20">
                         <div className="container mx-auto px-4">
                              <div className="grid lg:grid-cols-2 gap-12 items-center">
                                   <div className="space-y-6">
                                        <h2 className="text-3xl font-bold">Our Mission</h2>
                                        <p className="text-lg text-muted-foreground">
                                             To deliver innovative, sustainable solutions that enable our customers to
                                             power the world. We are committed to excellence in engineering, safety,
                                             and environmental stewardship.
                                        </p>
                                        <p className="text-lg text-muted-foreground">
                                             With decades of experience in the energy sector, we have built a reputation
                                             for delivering complex projects on time and within budget, while maintaining
                                             the highest standards of quality and safety.
                                        </p>
                                   </div>
                                   <div className="grid grid-cols-2 gap-6">
                                        <Card>
                                             <CardHeader>
                                                  <CardTitle className="text-2xl font-bold text-blue-600">50+</CardTitle>
                                             </CardHeader>
                                             <CardContent>
                                                  <p className="text-muted-foreground">Years of Experience</p>
                                             </CardContent>
                                        </Card>
                                        <Card>
                                             <CardHeader>
                                                  <CardTitle className="text-2xl font-bold text-blue-600">100+</CardTitle>
                                             </CardHeader>
                                             <CardContent>
                                                  <p className="text-muted-foreground">Countries Served</p>
                                             </CardContent>
                                        </Card>
                                        <Card>
                                             <CardHeader>
                                                  <CardTitle className="text-2xl font-bold text-blue-600">10K+</CardTitle>
                                             </CardHeader>
                                             <CardContent>
                                                  <p className="text-muted-foreground">Projects Completed</p>
                                             </CardContent>
                                        </Card>
                                        <Card>
                                             <CardHeader>
                                                  <CardTitle className="text-2xl font-bold text-blue-600">30K+</CardTitle>
                                             </CardHeader>
                                             <CardContent>
                                                  <p className="text-muted-foreground">Global Employees</p>
                                             </CardContent>
                                        </Card>
                                   </div>
                              </div>
                         </div>
                    </section>

                    {/* Core Values */}
                    <section className="py-20 bg-gray-50">
                         <div className="container mx-auto px-4">
                              <div className="text-center mb-16">
                                   <h2 className="text-3xl font-bold mb-4">Our Core Values</h2>
                                   <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                                        These principles guide everything we do and shape our relationships with
                                        clients, partners, and communities.
                                   </p>
                              </div>
                              <div className="grid md:grid-cols-3 gap-8">
                                   {[
                                        {
                                             title: "Safety First",
                                             description: "We prioritize the safety and well-being of our employees, contractors, and communities in everything we do.",
                                             icon: "🛡️"
                                        },
                                        {
                                             title: "Excellence",
                                             description: "We strive for excellence in every project, delivering innovative solutions that exceed expectations.",
                                             icon: "⭐"
                                        },
                                        {
                                             title: "Sustainability",
                                             description: "We are committed to environmental stewardship and sustainable practices in all our operations.",
                                             icon: "🌱"
                                        },
                                        {
                                             title: "Integrity",
                                             description: "We conduct business with the highest ethical standards and transparency in all our dealings.",
                                             icon: "🤝"
                                        },
                                        {
                                             title: "Innovation",
                                             description: "We continuously innovate and adopt new technologies to solve complex challenges.",
                                             icon: "💡"
                                        },
                                        {
                                             title: "Collaboration",
                                             description: "We work together with clients, partners, and communities to achieve shared success.",
                                             icon: "🤲"
                                        }
                                   ].map((value) => (
                                        <Card key={value.title} className="text-center">
                                             <CardHeader>
                                                  <div className="text-4xl mb-4">{value.icon}</div>
                                                  <CardTitle>{value.title}</CardTitle>
                                             </CardHeader>
                                             <CardContent>
                                                  <p className="text-muted-foreground">{value.description}</p>
                                             </CardContent>
                                        </Card>
                                   ))}
                              </div>
                         </div>
                    </section>

                    {/* Global Presence */}
                    <section className="py-20">
                         <div className="container mx-auto px-4">
                              <div className="text-center mb-16">
                                   <h2 className="text-3xl font-bold mb-4">Global Presence</h2>
                                   <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                                        With operations spanning across continents, we bring world-class expertise
                                        to energy projects around the globe.
                                   </p>
                              </div>
                              <div className="grid md:grid-cols-4 gap-8">
                                   {[
                                        { region: "Americas", projects: "4,000+", countries: "15+" },
                                        { region: "Europe", projects: "2,500+", countries: "20+" },
                                        { region: "Asia Pacific", projects: "3,000+", countries: "25+" },
                                        { region: "Middle East", projects: "1,500+", countries: "10+" }
                                   ].map((region) => (
                                        <Card key={region.region} className="text-center">
                                             <CardHeader>
                                                  <CardTitle className="text-xl">{region.region}</CardTitle>
                                             </CardHeader>
                                             <CardContent className="space-y-2">
                                                  <p className="text-2xl font-bold text-blue-600">{region.projects}</p>
                                                  <p className="text-sm text-muted-foreground">Projects</p>
                                                  <p className="text-lg font-semibold">{region.countries}</p>
                                                  <p className="text-sm text-muted-foreground">Countries</p>
                                             </CardContent>
                                        </Card>
                                   ))}
                              </div>
                         </div>
                    </section>
               </main>
               <Footer />
          </div>
     );
}