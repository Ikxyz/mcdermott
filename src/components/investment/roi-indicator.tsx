import { ArrowUpRight, ArrowDownRight, Minus, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface ROIIndicatorProps {
     value: number | string;
     change?: number;
     period?: string;
     size?: "sm" | "md" | "lg";
     showTrend?: boolean;
     showIcon?: boolean;
     className?: string;
     format?: "percentage" | "currency" | "number";
}

export function ROIIndicator({
     value,
     change,
     period,
     size = "md",
     showTrend = true,
     showIcon = true,
     className,
     format = "percentage"
}: ROIIndicatorProps) {
     const numericValue = typeof value === "string" ? parseFloat(value.replace(/[^0-9.-]/g, "")) : value;
     const isPositive = change ? change > 0 : numericValue > 0;
     const isNegative = change ? change < 0 : numericValue < 0;
     const isNeutral = change ? change === 0 : numericValue === 0;

     const formatValue = (val: number | string) => {
          const num = typeof val === "string" ? parseFloat(val.replace(/[^0-9.-]/g, "")) : val;

          switch (format) {
               case "currency":
                    return new Intl.NumberFormat('en-US', {
                         style: 'currency',
                         currency: 'USD',
                         minimumFractionDigits: 0,
                         maximumFractionDigits: 0,
                    }).format(num);
               case "number":
                    return new Intl.NumberFormat('en-US').format(num);
               case "percentage":
               default:
                    return `${num}%`;
          }
     };

     const sizeClasses = {
          sm: {
               value: "text-lg font-bold",
               change: "text-xs",
               icon: "h-3 w-3"
          },
          md: {
               value: "text-2xl font-bold",
               change: "text-sm",
               icon: "h-4 w-4"
          },
          lg: {
               value: "text-3xl font-bold",
               change: "text-base",
               icon: "h-5 w-5"
          }
     };

     const getTrendColor = () => {
          if (isPositive) return "text-green-600";
          if (isNegative) return "text-red-600";
          return "text-slate-500";
     };

     const getTrendIcon = () => {
          if (isPositive) return ArrowUpRight;
          if (isNegative) return ArrowDownRight;
          return Minus;
     };

     const TrendIcon = getTrendIcon();

     return (
          <div className={cn("flex flex-col", className)}>
               <div className="flex items-center space-x-2">
                    {showIcon && (
                         <div className={cn(
                              "p-2 rounded-lg",
                              isPositive && "bg-green-100",
                              isNegative && "bg-red-100",
                              isNeutral && "bg-slate-100"
                         )}>
                              <TrendingUp className={cn(
                                   sizeClasses[size].icon,
                                   getTrendColor()
                              )} />
                         </div>
                    )}

                    <div className="flex-1">
                         <div className={cn(
                              sizeClasses[size].value,
                              getTrendColor()
                         )}>
                              {formatValue(value)}
                         </div>

                         {showTrend && change !== undefined && (
                              <div className={cn(
                                   "flex items-center space-x-1 mt-1",
                                   sizeClasses[size].change,
                                   getTrendColor()
                              )}>
                                   <TrendIcon className="h-3 w-3" />
                                   <span>
                                        {change > 0 ? "+" : ""}{change}%
                                        {period && ` ${period}`}
                                   </span>
                              </div>
                         )}

                         {period && change === undefined && (
                              <div className={cn(
                                   sizeClasses[size].change,
                                   "text-slate-500 mt-1"
                              )}>
                                   {period}
                              </div>
                         )}
                    </div>
               </div>
          </div>
     );
}