"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
     Bell,
     X,
     TrendingUp,
     DollarSign,
     AlertTriangle,
     CheckCircle,
     Clock,
     Wallet,
     Target,
     Info
} from "lucide-react";
import { cn } from "@/lib/utils";

type NotificationType = "success" | "warning" | "info" | "investment" | "withdrawal" | "tier";

interface Notification {
     id: string;
     type: NotificationType;
     title: string;
     message: string;
     timestamp: Date;
     read: boolean;
     actionLabel?: string;
     actionUrl?: string;
}

interface NotificationCenterProps {
     notifications?: Notification[];
     className?: string;
}

const notificationConfig = {
     success: {
          icon: CheckCircle,
          color: "text-green-600",
          bgColor: "bg-green-50",
          borderColor: "border-green-200"
     },
     warning: {
          icon: AlertTriangle,
          color: "text-yellow-600",
          bgColor: "bg-yellow-50",
          borderColor: "border-yellow-200"
     },
     info: {
          icon: Info,
          color: "text-blue-600",
          bgColor: "bg-blue-50",
          borderColor: "border-blue-200"
     },
     investment: {
          icon: TrendingUp,
          color: "text-green-600",
          bgColor: "bg-green-50",
          borderColor: "border-green-200"
     },
     withdrawal: {
          icon: Wallet,
          color: "text-purple-600",
          bgColor: "bg-purple-50",
          borderColor: "border-purple-200"
     },
     tier: {
          icon: Target,
          color: "text-orange-600",
          bgColor: "bg-orange-50",
          borderColor: "border-orange-200"
     }
};

// Mock notifications for demo
const mockNotifications: Notification[] = [
     {
          id: "1",
          type: "investment",
          title: "Investment Matured",
          message: "Your Tier 3 investment of $50,000 has matured. Expected return: $60,000",
          timestamp: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
          read: false,
          actionLabel: "View Details",
          actionUrl: "/dashboard/investor/investments"
     },
     {
          id: "2",
          type: "withdrawal",
          title: "Withdrawal Approved",
          message: "Your withdrawal request of $25,000 has been approved and will be processed within 24 hours.",
          timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
          read: false,
          actionLabel: "Track Status",
          actionUrl: "/dashboard/investor/withdrawals"
     },
     {
          id: "3",
          type: "tier",
          title: "Tier Upgrade Available",
          message: "You're eligible for Tier 6 investments with up to 35% ROI. Minimum investment: $500,000",
          timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
          read: true,
          actionLabel: "Explore Tiers",
          actionUrl: "/dashboard/investor/tiers"
     },
     {
          id: "4",
          type: "success",
          title: "Investment Confirmed",
          message: "Your new Tier 5 investment of $150,000 has been confirmed and is now active.",
          timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
          read: true,
          actionLabel: "View Portfolio",
          actionUrl: "/dashboard/investor"
     },
     {
          id: "5",
          type: "info",
          title: "Monthly Statement Ready",
          message: "Your December investment statement is ready for download.",
          timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 1 week ago
          read: true,
          actionLabel: "Download",
          actionUrl: "/dashboard/investor/reports"
     }
];

export function NotificationCenter({
     notifications = mockNotifications,
     className
}: NotificationCenterProps) {
     const [localNotifications, setLocalNotifications] = useState(notifications);
     const [isOpen, setIsOpen] = useState(false);

     const unreadCount = localNotifications.filter(n => !n.read).length;

     const markAsRead = (id: string) => {
          setLocalNotifications(prev =>
               prev.map(n => n.id === id ? { ...n, read: true } : n)
          );
     };

     const markAllAsRead = () => {
          setLocalNotifications(prev =>
               prev.map(n => ({ ...n, read: true }))
          );
     };

     const removeNotification = (id: string) => {
          setLocalNotifications(prev => prev.filter(n => n.id !== id));
     };

     const formatTimeAgo = (timestamp: Date) => {
          const now = new Date();
          const diff = now.getTime() - timestamp.getTime();
          const minutes = Math.floor(diff / 60000);
          const hours = Math.floor(diff / 3600000);
          const days = Math.floor(diff / 86400000);

          if (minutes < 1) return "Just now";
          if (minutes < 60) return `${minutes}m ago`;
          if (hours < 24) return `${hours}h ago`;
          return `${days}d ago`;
     };

     return (
          <div className={cn("relative", className)}>
               {/* Notification Bell */}
               <Button
                    variant="ghost"
                    size="sm"
                    className="relative"
                    onClick={() => setIsOpen(!isOpen)}
               >
                    <Bell className="h-5 w-5" />
                    {unreadCount > 0 && (
                         <Badge
                              className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center bg-red-500 text-white text-xs"
                         >
                              {unreadCount > 9 ? "9+" : unreadCount}
                         </Badge>
                    )}
               </Button>

               {/* Notification Dropdown */}
               {isOpen && (
                    <>
                         {/* Backdrop */}
                         <div
                              className="fixed inset-0 z-40"
                              onClick={() => setIsOpen(false)}
                         />

                         {/* Notification Panel */}
                         <Card className="absolute right-0 top-full mt-2 w-96 max-h-96 overflow-hidden z-50 shadow-lg">
                              <CardHeader className="pb-3">
                                   <div className="flex items-center justify-between">
                                        <CardTitle className="text-lg">Notifications</CardTitle>
                                        <div className="flex items-center space-x-2">
                                             {unreadCount > 0 && (
                                                  <Button
                                                       variant="ghost"
                                                       size="sm"
                                                       onClick={markAllAsRead}
                                                       className="text-xs"
                                                  >
                                                       Mark all read
                                                  </Button>
                                             )}
                                             <Button
                                                  variant="ghost"
                                                  size="sm"
                                                  onClick={() => setIsOpen(false)}
                                             >
                                                  <X className="h-4 w-4" />
                                             </Button>
                                        </div>
                                   </div>
                              </CardHeader>

                              <CardContent className="p-0">
                                   <div className="max-h-80 overflow-y-auto">
                                        {localNotifications.length === 0 ? (
                                             <div className="p-6 text-center text-slate-500">
                                                  <Bell className="h-8 w-8 mx-auto mb-2 opacity-50" />
                                                  <p>No notifications</p>
                                             </div>
                                        ) : (
                                             <div className="space-y-1">
                                                  {localNotifications.map((notification) => {
                                                       const config = notificationConfig[notification.type];
                                                       const IconComponent = config.icon;

                                                       return (
                                                            <div
                                                                 key={notification.id}
                                                                 className={cn(
                                                                      "p-4 border-l-4 hover:bg-slate-50 transition-colors cursor-pointer relative",
                                                                      config.borderColor,
                                                                      !notification.read && "bg-blue-50/30"
                                                                 )}
                                                                 onClick={() => markAsRead(notification.id)}
                                                            >
                                                                 <div className="flex items-start space-x-3">
                                                                      <div className={cn(
                                                                           "p-2 rounded-lg",
                                                                           config.bgColor
                                                                      )}>
                                                                           <IconComponent className={cn("h-4 w-4", config.color)} />
                                                                      </div>

                                                                      <div className="flex-1 min-w-0">
                                                                           <div className="flex items-center justify-between mb-1">
                                                                                <h4 className={cn(
                                                                                     "text-sm font-medium text-slate-900",
                                                                                     !notification.read && "font-semibold"
                                                                                )}>
                                                                                     {notification.title}
                                                                                </h4>
                                                                                <Button
                                                                                     variant="ghost"
                                                                                     size="sm"
                                                                                     onClick={(e) => {
                                                                                          e.stopPropagation();
                                                                                          removeNotification(notification.id);
                                                                                     }}
                                                                                     className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 hover:bg-red-100"
                                                                                >
                                                                                     <X className="h-3 w-3" />
                                                                                </Button>
                                                                           </div>

                                                                           <p className="text-sm text-slate-600 mb-2">
                                                                                {notification.message}
                                                                           </p>

                                                                           <div className="flex items-center justify-between">
                                                                                <span className="text-xs text-slate-500 flex items-center">
                                                                                     <Clock className="h-3 w-3 mr-1" />
                                                                                     {formatTimeAgo(notification.timestamp)}
                                                                                </span>

                                                                                {notification.actionLabel && (
                                                                                     <Button
                                                                                          variant="outline"
                                                                                          size="sm"
                                                                                          className="text-xs h-6"
                                                                                          onClick={(e) => {
                                                                                               e.stopPropagation();
                                                                                               // Handle navigation to actionUrl
                                                                                               console.log("Navigate to:", notification.actionUrl);
                                                                                          }}
                                                                                     >
                                                                                          {notification.actionLabel}
                                                                                     </Button>
                                                                                )}
                                                                           </div>

                                                                           {!notification.read && (
                                                                                <div className="absolute top-4 right-4 w-2 h-2 bg-blue-600 rounded-full" />
                                                                           )}
                                                                      </div>
                                                                 </div>
                                                            </div>
                                                       );
                                                  })}
                                             </div>
                                        )}
                                   </div>
                              </CardContent>
                         </Card>
                    </>
               )}
          </div>
     );
}

// Hook for managing notifications
export function useNotifications() {
     const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);

     const addNotification = (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
          const newNotification: Notification = {
               ...notification,
               id: Date.now().toString(),
               timestamp: new Date(),
               read: false
          };
          setNotifications(prev => [newNotification, ...prev]);
     };

     const removeNotification = (id: string) => {
          setNotifications(prev => prev.filter(n => n.id !== id));
     };

     const markAsRead = (id: string) => {
          setNotifications(prev =>
               prev.map(n => n.id === id ? { ...n, read: true } : n)
          );
     };

     const unreadCount = notifications.filter(n => !n.read).length;

     return {
          notifications,
          addNotification,
          removeNotification,
          markAsRead,
          unreadCount
     };
}