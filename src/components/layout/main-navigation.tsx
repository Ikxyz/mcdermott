"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
     NavigationMenu,
     NavigationMenuContent,
     NavigationMenuItem,
     NavigationMenuLink,
     NavigationMenuList,
     NavigationMenuTrigger,
     navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";

const companyLinks = [
     { href: "/about", label: "About" },
     { href: "/news", label: "News & Insights" },
     { href: "/team", label: "Our Team" },
     { href: "/history", label: "Our History" },
     { href: "/commitments", label: "Our Commitments" },
     { href: "/governance", label: "Governance" },
     { href: "/objectives", label: "Objectives" },
     { href: "/careers", label: "Careers" },
];

const solutionsLinks = [
     { href: "/solutions", label: "Our Solutions" },
     { href: "/energy-transition", label: "Energy Transition" },
     { href: "/onshore-offshore", label: "Onshore & Offshore" },
];

const investmentLinks = [
     { href: "/invest", label: "Invest with McDermott" },
     { href: "/why-invest", label: "Why Invest With Us" },
     { href: "/investment-plans", label: "Investment Plans" },
];

const ListItem = React.forwardRef<
     React.ElementRef<"a">,
     React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
     return (
          <li>
               <NavigationMenuLink asChild>
                    <a
                         ref={ref}
                         className={cn(
                              "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
                              className
                         )}
                         {...props}
                    >
                         <div className="text-sm font-medium leading-none">{title}</div>
                         <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                              {children}
                         </p>
                    </a>
               </NavigationMenuLink>
          </li>
     );
});
ListItem.displayName = "ListItem";

export function MainNavigation() {
     return (
          <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
               <div className="container flex h-16 items-center">
                    <div className="mr-4 flex">
                         <Link href="/" className="mr-6 flex items-center space-x-2">
                              <Image
                                   src="/logo.svg"
                                   alt="McDermott"
                                   width={32}
                                   height={32}
                                   className="h-8 w-8"
                              />
                              <span className="hidden font-bold sm:inline-block">
                                   McDermott
                              </span>
                         </Link>
                    </div>

                    <NavigationMenu className="hidden md:flex">
                         <NavigationMenuList>
                              <NavigationMenuItem>
                                   <NavigationMenuTrigger>Company</NavigationMenuTrigger>
                                   <NavigationMenuContent>
                                        <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                                             {companyLinks.map((link) => (
                                                  <ListItem key={link.href} href={link.href} title={link.label}>
                                                       {link.label}
                                                  </ListItem>
                                             ))}
                                        </ul>
                                   </NavigationMenuContent>
                              </NavigationMenuItem>

                              <NavigationMenuItem>
                                   <NavigationMenuTrigger>Solutions</NavigationMenuTrigger>
                                   <NavigationMenuContent>
                                        <ul className="grid w-[400px] gap-3 p-4">
                                             {solutionsLinks.map((link) => (
                                                  <ListItem key={link.href} href={link.href} title={link.label}>
                                                       {link.label}
                                                  </ListItem>
                                             ))}
                                        </ul>
                                   </NavigationMenuContent>
                              </NavigationMenuItem>

                              <NavigationMenuItem>
                                   <NavigationMenuTrigger>Investment</NavigationMenuTrigger>
                                   <NavigationMenuContent>
                                        <ul className="grid w-[400px] gap-3 p-4">
                                             {investmentLinks.map((link) => (
                                                  <ListItem key={link.href} href={link.href} title={link.label}>
                                                       {link.label}
                                                  </ListItem>
                                             ))}
                                        </ul>
                                   </NavigationMenuContent>
                              </NavigationMenuItem>

                              <NavigationMenuItem>
                                   <Link href="/sustainability" legacyBehavior passHref>
                                        <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                                             Sustainability
                                        </NavigationMenuLink>
                                   </Link>
                              </NavigationMenuItem>

                              <NavigationMenuItem>
                                   <Link href="/contact" legacyBehavior passHref>
                                        <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                                             Contact
                                        </NavigationMenuLink>
                                   </Link>
                              </NavigationMenuItem>
                         </NavigationMenuList>
                    </NavigationMenu>

                    <div className="ml-auto flex items-center space-x-4">
                         <Button variant="outline" asChild>
                              <Link href="/login">Login</Link>
                         </Button>
                         <Button asChild>
                              <Link href="/invest">Invest Now</Link>
                         </Button>
                    </div>
               </div>
          </header>
     );
}