"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { NotificationCenter } from "@/components/investment/notification-center";
import {
     LayoutDashboard,
     TrendingUp,
     PieChart,
     DollarSign,
     CreditCard,
     FileText,
     Settings,
     LogOut,
     Menu,
     X,
     Bell,
     User,
     Wallet,
     BarChart3,
     Target,
     Activity,
     Download,
     Briefcase,
     Clock
} from "lucide-react";
import { cn } from "@/lib/utils";

interface DashboardLayoutProps {
     children: React.ReactNode;
     userRole: "investor" | "worker" | "admin";
}

const navigationItems = {
     investor: [
          { name: "Dashboard", href: "/dashboard/investor", icon: LayoutDashboard, description: "Investment Overview" },
          { name: "My Investments", href: "/dashboard/investor/investments", icon: PieChart, description: "Active Investments" },
          { name: "Investment Tiers", href: "/dashboard/investor/tiers", icon: Target, description: "Tier 1-8 Plans" },
          { name: "Portfolio Performance", href: "/dashboard/investor/performance", icon: TrendingUp, description: "ROI Tracking" },
          { name: "Withdrawal Requests", href: "/dashboard/investor/withdrawals", icon: Wallet, description: "Request & Status" },
          { name: "Statements & Reports", href: "/dashboard/investor/reports", icon: FileText, description: "Investment Reports" },
          { name: "Profile Settings", href: "/dashboard/investor/profile", icon: User, description: "Account Settings" },
     ],
     worker: [
          { name: "Dashboard", href: "/dashboard/worker", icon: LayoutDashboard, description: "Work Overview" },
          { name: "My Profile", href: "/dashboard/worker/profile", icon: User, description: "Profile Details" },
          { name: "Projects", href: "/dashboard/worker/projects", icon: Briefcase, description: "Manage Projects" },
          { name: "Tasks", href: "/dashboard/worker/tasks", icon: Target, description: "Task Management" },
          { name: "Time Tracking", href: "/dashboard/worker/time", icon: Clock, description: "Log Work Hours" },
          { name: "Contract Status", href: "/dashboard/worker/contract", icon: FileText, description: "Contract Info" },
          { name: "Reports", href: "/dashboard/worker/reports", icon: BarChart3, description: "Work Reports" },
     ],
     admin: [
          { name: "Dashboard", href: "/dashboard/admin", icon: LayoutDashboard, description: "Admin Overview" },
          { name: "Investor Management", href: "/dashboard/admin/investors", icon: User, description: "Manage Investors" },
          { name: "Worker Management", href: "/dashboard/admin/workers", icon: User, description: "Manage Workers" },
          { name: "Investment Tiers", href: "/dashboard/admin/investments/tiers", icon: Target, description: "Manage Investment Tiers" },
          { name: "Active Investments", href: "/dashboard/admin/investments/active", icon: Activity, description: "Monitor Active Investments" },
          { name: "Withdrawal Control", href: "/dashboard/admin/withdrawals", icon: Wallet, description: "Withdrawal Management" },
          { name: "Reports & Analytics", href: "/dashboard/admin/reports", icon: BarChart3, description: "Platform Analytics" },
          { name: "Settings", href: "/dashboard/admin/settings", icon: Settings, description: "System Settings" },
     ],
};

export function DashboardLayout({ children, userRole }: DashboardLayoutProps) {
     const [sidebarOpen, setSidebarOpen] = useState(false);
     const pathname = usePathname();

     const handleLogout = () => {
          // TODO: Implement logout logic
          console.log("Logout clicked");
     };

     return (
          <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
               {/* Mobile sidebar overlay */}
               {sidebarOpen && (
                    <div
                         className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
                         onClick={() => setSidebarOpen(false)}
                    />
               )}

               {/* Desktop layout wrapper */}
               <div className="lg:flex lg:h-screen">
                    {/* Sidebar */}
                    <div className={cn(
                         "fixed inset-y-0 left-0 z-50 w-72 bg-white shadow-xl transform transition-transform duration-200 ease-in-out lg:relative lg:translate-x-0 lg:flex lg:flex-col border-r border-slate-200",
                         sidebarOpen ? "translate-x-0" : "-translate-x-full"
                    )}>
                         <div className="flex flex-col h-full">
                              {/* Logo */}
                              <div className="flex items-center justify-between p-6 border-b border-slate-200 bg-gradient-to-r from-blue-600 to-blue-700">
                                   <div className="flex items-center space-x-3">
                                        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                                             <Image src="/logo.svg" alt="McDermott" width={24} height={24} className="h-6 w-6" />
                                        </div>
                                        <div>
                                             <span className="font-bold text-lg text-white">McDermott</span>
                                             <p className="text-xs text-blue-100">Investment Platform</p>
                                        </div>
                                   </div>
                                   <Button
                                        variant="ghost"
                                        size="sm"
                                        className="lg:hidden text-white hover:bg-blue-600"
                                        onClick={() => setSidebarOpen(false)}
                                   >
                                        <X className="h-5 w-5" />
                                   </Button>
                              </div>

                              {/* User Info */}
                              <div className="p-4 border-b border-slate-200 bg-slate-50">
                                   <div className="flex items-center space-x-3">
                                        <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                                             <User className="h-5 w-5 text-white" />
                                        </div>
                                        <div>
                                             <p className="font-medium text-slate-900 capitalize">{userRole} User</p>
                                             <p className="text-xs text-slate-500">
                                                  {userRole === 'investor' ? 'Investment Account' :
                                                       userRole === 'worker' ? 'Worker Account' : 'Admin Account'}
                                             </p>
                                        </div>
                                   </div>
                              </div>

                              {/* Navigation */}
                              <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                                   {navigationItems[userRole].map((item) => {
                                        const isActive = pathname === item.href;
                                        return (
                                             <Link key={item.name} href={item.href}>
                                                  <div className={cn(
                                                       "flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 group hover:bg-blue-50 hover:border-blue-200 border border-transparent",
                                                       isActive
                                                            ? "bg-blue-50 border-blue-200 text-blue-700"
                                                            : "text-slate-700 hover:text-blue-700"
                                                  )}>
                                                       <item.icon className={cn(
                                                            "h-5 w-5 transition-colors",
                                                            isActive ? "text-blue-600" : "text-slate-500 group-hover:text-blue-600"
                                                       )} />
                                                       <div className="flex-1 min-w-0">
                                                            <p className={cn(
                                                                 "font-medium text-sm",
                                                                 isActive ? "text-blue-700" : "text-slate-700 group-hover:text-blue-700"
                                                            )}>
                                                                 {item.name}
                                                            </p>
                                                            <p className="text-xs text-slate-500 truncate">{item.description}</p>
                                                       </div>
                                                  </div>
                                             </Link>
                                        );
                                   })}
                              </nav>

                              {/* Investment Tier Quick Access (Investor Only) */}
                              {userRole === 'investor' && (
                                   <div className="p-4 border-t border-slate-200 bg-slate-50">
                                        <h4 className="text-xs font-semibold text-slate-600 uppercase tracking-wide mb-3">Quick Access</h4>
                                        <div className="grid grid-cols-4 gap-2">
                                             {[1, 2, 3, 4].map((tier) => (
                                                  <Link
                                                       key={tier}
                                                       href={`/dashboard/investor/invest?tier=${tier}`}
                                                       className="block"
                                                  >
                                                       <Button
                                                            variant="outline"
                                                            size="sm"
                                                            className="h-8 w-full text-xs font-medium hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700 transition-colors"
                                                       >
                                                            T{tier}
                                                       </Button>
                                                  </Link>
                                             ))}
                                        </div>
                                        <div className="grid grid-cols-4 gap-2 mt-2">
                                             {[5, 6, 7, 8].map((tier) => (
                                                  <Link
                                                       key={tier}
                                                       href={`/dashboard/investor/invest?tier=${tier}`}
                                                       className="block"
                                                  >
                                                       <Button
                                                            variant="outline"
                                                            size="sm"
                                                            className="h-8 w-full text-xs font-medium hover:bg-blue-50 hover:border-blue-200 hover:text-blue-700 transition-colors"
                                                       >
                                                            T{tier}
                                                       </Button>
                                                  </Link>
                                             ))}
                                        </div>
                                   </div>
                              )}

                              {/* Logout */}
                              <div className="p-4 border-t border-slate-200">
                                   <Button
                                        variant="ghost"
                                        className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
                                        onClick={handleLogout}
                                   >
                                        <LogOut className="h-4 w-4 mr-3" />
                                        Logout
                                   </Button>
                              </div>
                         </div>
                    </div>

                    {/* Main content */}
                    <div className="flex-1 lg:flex lg:flex-col lg:overflow-hidden">
                         {/* Top bar */}
                         <header className="bg-white shadow-sm border-b border-slate-200">
                              <div className="flex items-center justify-between px-6 py-4">
                                   <div className="flex items-center space-x-4">
                                        <Button
                                             variant="ghost"
                                             size="sm"
                                             className="lg:hidden"
                                             onClick={() => setSidebarOpen(true)}
                                        >
                                             <Menu className="h-5 w-5" />
                                        </Button>

                                        {/* Breadcrumb */}
                                        <div className="hidden md:flex items-center space-x-2 text-sm text-slate-600">
                                             <span className="capitalize">{userRole}</span>
                                             <span>/</span>
                                             <span className="text-slate-900 font-medium">
                                                  {pathname.split('/').pop()?.replace('-', ' ') || 'Dashboard'}
                                             </span>
                                        </div>
                                   </div>

                                   <div className="flex items-center space-x-4">
                                        {/* Investment Status Indicator (Investor Only) */}
                                        {userRole === 'investor' && (
                                             <div className="hidden sm:flex items-center space-x-2 px-3 py-1 bg-green-50 rounded-full border border-green-200">
                                                  <Activity className="h-4 w-4 text-green-600" />
                                                  <span className="text-xs font-medium text-green-700">Active Portfolio</span>
                                             </div>
                                        )}

                                        <NotificationCenter />

                                        <div className="flex items-center space-x-3">
                                             <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                                                  <User className="h-4 w-4 text-white" />
                                             </div>
                                             <div className="hidden sm:block">
                                                  <p className="text-sm font-medium text-slate-900 capitalize">{userRole} User</p>
                                                  <p className="text-xs text-slate-500">Online</p>
                                             </div>
                                        </div>
                                   </div>
                              </div>
                         </header>

                         {/* Page content */}
                         <main className="flex-1 p-6 overflow-y-auto">
                              {children}
                         </main>
                    </div>
               </div>
          </div>
     );
}