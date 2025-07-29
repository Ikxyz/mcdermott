import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export function Footer() {
     return (
          <footer className="border-t bg-background">
               <div className="container mx-auto px-4 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                         {/* Company Info */}
                         <div className="space-y-4">
                              <div className="flex items-center space-x-2">
                                   <Image
                                        src="/logo.svg"
                                        alt="McDermott"
                                        width={32}
                                        height={32}
                                        className="h-8 w-8"
                                   />
                                   <span className="font-bold">McDermott</span>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                   Leading provider of engineering, procurement, construction, and installation services for energy infrastructure projects worldwide.
                              </p>
                         </div>

                         {/* Quick Links */}
                         <div className="space-y-4">
                              <h3 className="font-semibold">Company</h3>
                              <ul className="space-y-2 text-sm">
                                   <li><Link href="/about" className="text-muted-foreground hover:text-foreground">About</Link></li>
                                   <li><Link href="/team" className="text-muted-foreground hover:text-foreground">Our Team</Link></li>
                                   <li><Link href="/careers" className="text-muted-foreground hover:text-foreground">Careers</Link></li>
                                   <li><Link href="/news" className="text-muted-foreground hover:text-foreground">News</Link></li>
                              </ul>
                         </div>

                         {/* Investment */}
                         <div className="space-y-4">
                              <h3 className="font-semibold">Investment</h3>
                              <ul className="space-y-2 text-sm">
                                   <li><Link href="/invest" className="text-muted-foreground hover:text-foreground">Invest with Us</Link></li>
                                   <li><Link href="/investment-plans" className="text-muted-foreground hover:text-foreground">Investment Plans</Link></li>
                                   <li><Link href="/why-invest" className="text-muted-foreground hover:text-foreground">Why Invest</Link></li>
                                   <li><Link href="/sustainability" className="text-muted-foreground hover:text-foreground">Sustainability</Link></li>
                              </ul>
                         </div>

                         {/* Contact */}
                         <div className="space-y-4">
                              <h3 className="font-semibold">Contact</h3>
                              <ul className="space-y-2 text-sm">
                                   <li><Link href="/contact" className="text-muted-foreground hover:text-foreground">Contact Us</Link></li>
                                   <li><Link href="/login" className="text-muted-foreground hover:text-foreground">Investor Login</Link></li>
                                   <li><Link href="/login" className="text-muted-foreground hover:text-foreground">Worker Login</Link></li>
                              </ul>
                              <Button asChild className="w-full">
                                   <Link href="/invest">Start Investing</Link>
                              </Button>
                         </div>
                    </div>

                    <div className="mt-8 pt-8 border-t">
                         <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                              <p className="text-sm text-muted-foreground">
                                   © 2024 McDermott International Limited. All rights reserved.
                              </p>
                              <div className="flex space-x-6 text-sm">
                                   <Link href="/privacy" className="text-muted-foreground hover:text-foreground">
                                        Privacy Policy
                                   </Link>
                                   <Link href="/terms" className="text-muted-foreground hover:text-foreground">
                                        Terms of Service
                                   </Link>
                                   <Link href="/legal" className="text-muted-foreground hover:text-foreground">
                                        Legal
                                   </Link>
                              </div>
                         </div>
                    </div>
               </div>
          </footer>
     );
}