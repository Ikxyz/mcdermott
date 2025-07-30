import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, TrendingUp, Target } from "lucide-react";
import { cn } from "@/lib/utils";

interface PortfolioItem {
     name: string;
     value: number;
     percentage: number;
     color: string;
     tier?: number;
}

interface PortfolioChartProps {
     data: PortfolioItem[];
     title?: string;
     showLegend?: boolean;
     showValues?: boolean;
     size?: "sm" | "md" | "lg";
     className?: string;
     type?: "horizontal" | "donut" | "simple";
}

export function PortfolioChart({
     data,
     title = "Portfolio Allocation",
     showLegend = true,
     showValues = true,
     size = "md",
     className,
     type = "horizontal"
}: PortfolioChartProps) {
     const sortedData = [...data].sort((a, b) => b.percentage - a.percentage);
     const totalValue = data.reduce((sum, item) => sum + item.value, 0);

     const sizeClasses = {
          sm: {
               title: "text-base",
               item: "text-sm",
               value: "text-xs",
               progress: "h-2",
               spacing: "space-y-2"
          },
          md: {
               title: "text-lg",
               item: "text-sm",
               value: "text-xs",
               progress: "h-3",
               spacing: "space-y-3"
          },
          lg: {
               title: "text-xl",
               item: "text-base",
               value: "text-sm",
               progress: "h-4",
               spacing: "space-y-4"
          }
     };

     const formatCurrency = (value: number) => {
          return new Intl.NumberFormat('en-US', {
               style: 'currency',
               currency: 'USD',
               minimumFractionDigits: 0,
               maximumFractionDigits: 0,
          }).format(value);
     };

     if (type === "simple") {
          return (
               <div className={cn("space-y-4", className)}>
                    {title && (
                         <div className="flex items-center space-x-2">
                              <PieChart className="h-5 w-5 text-blue-600" />
                              <h3 className={cn("font-semibold text-slate-900", sizeClasses[size].title)}>
                                   {title}
                              </h3>
                         </div>
                    )}

                    <div className={cn(sizeClasses[size].spacing)}>
                         {sortedData.map((item, index) => (
                              <div key={index} className="flex items-center justify-between">
                                   <div className="flex items-center space-x-3">
                                        <div
                                             className="w-3 h-3 rounded-full"
                                             style={{ backgroundColor: item.color }}
                                        />
                                        <span className={cn("font-medium text-slate-700", sizeClasses[size].item)}>
                                             {item.name}
                                        </span>
                                   </div>
                                   <div className="flex items-center space-x-2">
                                        {showValues && (
                                             <span className={cn("text-slate-600", sizeClasses[size].value)}>
                                                  {formatCurrency(item.value)}
                                             </span>
                                        )}
                                        <span className={cn("font-semibold text-slate-900", sizeClasses[size].item)}>
                                             {item.percentage}%
                                        </span>
                                   </div>
                              </div>
                         ))}
                    </div>
               </div>
          );
     }

     if (type === "donut") {
          // Simple donut chart representation using CSS
          return (
               <div className={cn("space-y-4", className)}>
                    {title && (
                         <div className="flex items-center space-x-2">
                              <PieChart className="h-5 w-5 text-blue-600" />
                              <h3 className={cn("font-semibold text-slate-900", sizeClasses[size].title)}>
                                   {title}
                              </h3>
                         </div>
                    )}

                    <div className="flex items-center space-x-6">
                         {/* Simple visual representation */}
                         <div className="relative w-32 h-32">
                              <div className="w-full h-full rounded-full border-8 border-slate-200">
                                   {sortedData.map((item, index) => {
                                        const offset = sortedData.slice(0, index).reduce((sum, prev) => sum + prev.percentage, 0);
                                        return (
                                             <div
                                                  key={index}
                                                  className="absolute inset-0 rounded-full"
                                                  style={{
                                                       background: `conic-gradient(from ${offset * 3.6}deg, ${item.color} 0deg, ${item.color} ${item.percentage * 3.6}deg, transparent ${item.percentage * 3.6}deg)`,
                                                  }}
                                             />
                                        );
                                   })}
                              </div>
                              <div className="absolute inset-4 bg-white rounded-full flex items-center justify-center">
                                   <div className="text-center">
                                        <div className="text-lg font-bold text-slate-900">
                                             {formatCurrency(totalValue)}
                                        </div>
                                        <div className="text-xs text-slate-500">Total</div>
                                   </div>
                              </div>
                         </div>

                         {showLegend && (
                              <div className={cn(sizeClasses[size].spacing)}>
                                   {sortedData.map((item, index) => (
                                        <div key={index} className="flex items-center space-x-2">
                                             <div
                                                  className="w-3 h-3 rounded-full"
                                                  style={{ backgroundColor: item.color }}
                                             />
                                             <span className={cn("text-slate-700", sizeClasses[size].item)}>
                                                  {item.name}
                                             </span>
                                             <span className={cn("font-medium text-slate-900", sizeClasses[size].item)}>
                                                  {item.percentage}%
                                             </span>
                                        </div>
                                   ))}
                              </div>
                         )}
                    </div>
               </div>
          );
     }

     // Default horizontal bar chart
     return (
          <div className={cn("space-y-4", className)}>
               {title && (
                    <div className="flex items-center space-x-2">
                         <PieChart className="h-5 w-5 text-blue-600" />
                         <h3 className={cn("font-semibold text-slate-900", sizeClasses[size].title)}>
                              {title}
                         </h3>
                    </div>
               )}

               <div className={cn(sizeClasses[size].spacing)}>
                    {sortedData.map((item, index) => (
                         <div key={index} className="space-y-2">
                              <div className="flex items-center justify-between">
                                   <div className="flex items-center space-x-3">
                                        <div
                                             className="w-3 h-3 rounded-full"
                                             style={{ backgroundColor: item.color }}
                                        />
                                        <span className={cn("font-medium text-slate-700", sizeClasses[size].item)}>
                                             {item.name}
                                             {item.tier && (
                                                  <span className="ml-2 text-xs text-slate-500">
                                                       (Tier {item.tier})
                                                  </span>
                                             )}
                                        </span>
                                   </div>
                                   <div className="flex items-center space-x-2">
                                        {showValues && (
                                             <span className={cn("text-slate-600", sizeClasses[size].value)}>
                                                  {formatCurrency(item.value)}
                                             </span>
                                        )}
                                        <span className={cn("font-semibold text-slate-900", sizeClasses[size].item)}>
                                             {item.percentage}%
                                        </span>
                                   </div>
                              </div>
                              <div className="flex items-center space-x-2">
                                   <div className="flex-1">
                                        <Progress
                                             value={item.percentage}
                                             className={cn(sizeClasses[size].progress)}
                                             style={{
                                                  '--progress-background': item.color
                                             } as React.CSSProperties}
                                        />
                                   </div>
                              </div>
                         </div>
                    ))}
               </div>

               {showValues && (
                    <div className="pt-3 border-t border-slate-200">
                         <div className="flex items-center justify-between">
                              <span className={cn("font-medium text-slate-700", sizeClasses[size].item)}>
                                   Total Portfolio Value
                              </span>
                              <span className={cn("font-bold text-slate-900", sizeClasses[size].title)}>
                                   {formatCurrency(totalValue)}
                              </span>
                         </div>
                    </div>
               )}
          </div>
     );
}

// Helper function to generate portfolio data from investment tiers
export function generateTierPortfolioData(investments: Array<{
     tier: number;
     amount: number;
     name?: string;
}>): PortfolioItem[] {
     const tierColors = {
          1: "#64748b", 2: "#3b82f6", 3: "#10b981", 4: "#8b5cf6",
          5: "#f97316", 6: "#ef4444", 7: "#eab308", 8: "#ec4899"
     };

     const totalAmount = investments.reduce((sum, inv) => sum + inv.amount, 0);

     return investments.map(inv => ({
          name: inv.name || `Tier ${inv.tier}`,
          value: inv.amount,
          percentage: Math.round((inv.amount / totalAmount) * 100),
          color: tierColors[inv.tier as keyof typeof tierColors] || "#64748b",
          tier: inv.tier
     }));
}