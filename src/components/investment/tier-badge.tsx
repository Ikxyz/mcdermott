import { Badge } from "@/components/ui/badge";
import { Target, TrendingUp, Star, Shield, Zap, Crown } from "lucide-react";
import { cn } from "@/lib/utils";

interface TierBadgeProps {
     tier: number;
     className?: string;
     showIcon?: boolean;
     size?: "sm" | "md" | "lg";
     variant?: "default" | "outline" | "premium";
}

const tierConfig = {
     1: {
          color: "bg-slate-500",
          bgColor: "bg-slate-50",
          textColor: "text-slate-700",
          borderColor: "border-slate-200",
          icon: Target,
          level: "Entry"
     },
     2: {
          color: "bg-blue-500",
          bgColor: "bg-blue-50",
          textColor: "text-blue-700",
          borderColor: "border-blue-200",
          icon: Target,
          level: "Starter"
     },
     3: {
          color: "bg-green-500",
          bgColor: "bg-green-50",
          textColor: "text-green-700",
          borderColor: "border-green-200",
          icon: TrendingUp,
          level: "Growth"
     },
     4: {
          color: "bg-purple-500",
          bgColor: "bg-purple-50",
          textColor: "text-purple-700",
          borderColor: "border-purple-200",
          icon: Star,
          level: "Advanced"
     },
     5: {
          color: "bg-orange-500",
          bgColor: "bg-orange-50",
          textColor: "text-orange-700",
          borderColor: "border-orange-200",
          icon: Zap,
          level: "Premium"
     },
     6: {
          color: "bg-red-500",
          bgColor: "bg-red-50",
          textColor: "text-red-700",
          borderColor: "border-red-200",
          icon: Shield,
          level: "Elite"
     },
     7: {
          color: "bg-yellow-500",
          bgColor: "bg-yellow-50",
          textColor: "text-yellow-700",
          borderColor: "border-yellow-200",
          icon: Crown,
          level: "Platinum"
     },
     8: {
          color: "bg-gradient-to-r from-purple-600 to-pink-600",
          bgColor: "bg-gradient-to-br from-purple-50 to-pink-50",
          textColor: "text-purple-700",
          borderColor: "border-purple-200",
          icon: Crown,
          level: "Diamond"
     },
};

export function TierBadge({
     tier,
     className,
     showIcon = false,
     size = "md",
     variant = "default"
}: TierBadgeProps) {
     const config = tierConfig[tier as keyof typeof tierConfig];
     const IconComponent = config?.icon || Target;
     const isPremium = tier >= 6;

     const sizeClasses = {
          sm: "text-xs px-2 py-1",
          md: "text-sm px-3 py-1.5",
          lg: "text-base px-4 py-2"
     };

     const iconSizes = {
          sm: "h-3 w-3",
          md: "h-4 w-4",
          lg: "h-5 w-5"
     };

     if (variant === "premium" && isPremium) {
          return (
               <div className={cn(
                    "inline-flex items-center space-x-2 rounded-full font-semibold relative overflow-hidden",
                    config.color,
                    sizeClasses[size],
                    "text-white shadow-sm",
                    className
               )}>
                    {showIcon && <IconComponent className={iconSizes[size]} />}
                    <span>Tier {tier}</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
               </div>
          );
     }

     if (variant === "outline") {
          return (
               <Badge
                    variant="outline"
                    className={cn(
                         "inline-flex items-center space-x-1 font-medium",
                         config.borderColor,
                         config.textColor,
                         config.bgColor,
                         sizeClasses[size],
                         className
                    )}
               >
                    {showIcon && <IconComponent className={iconSizes[size]} />}
                    <span>Tier {tier}</span>
               </Badge>
          );
     }

     return (
          <div className={cn(
               "inline-flex items-center space-x-1 rounded-full font-medium",
               config.color,
               sizeClasses[size],
               "text-white shadow-sm",
               className
          )}>
               {showIcon && <IconComponent className={iconSizes[size]} />}
               <span>Tier {tier}</span>
          </div>
     );
}