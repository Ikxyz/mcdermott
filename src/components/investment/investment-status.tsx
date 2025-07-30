import { Badge } from "@/components/ui/badge";
import {
     CheckCircle,
     Clock,
     AlertCircle,
     XCircle,
     Loader2,
     Activity,
     Pause,
     TrendingUp
} from "lucide-react";
import { cn } from "@/lib/utils";

type InvestmentStatus =
     | "active"
     | "pending"
     | "processing"
     | "completed"
     | "maturing"
     | "cancelled"
     | "expired"
     | "paused";

type WithdrawalStatus =
     | "pending"
     | "processing"
     | "completed"
     | "rejected"
     | "cancelled";

interface InvestmentStatusProps {
     status: InvestmentStatus | WithdrawalStatus;
     type?: "investment" | "withdrawal";
     size?: "sm" | "md" | "lg";
     showIcon?: boolean;
     className?: string;
}

const statusConfig = {
     // Investment statuses
     active: {
          label: "Active",
          icon: Activity,
          className: "bg-green-100 text-green-800 border-green-200 hover:bg-green-200",
          iconColor: "text-green-600"
     },
     pending: {
          label: "Pending",
          icon: Clock,
          className: "bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-200",
          iconColor: "text-yellow-600"
     },
     processing: {
          label: "Processing",
          icon: Loader2,
          className: "bg-blue-100 text-blue-800 border-blue-200 hover:bg-blue-200",
          iconColor: "text-blue-600",
          animate: true
     },
     completed: {
          label: "Completed",
          icon: CheckCircle,
          className: "bg-emerald-100 text-emerald-800 border-emerald-200 hover:bg-emerald-200",
          iconColor: "text-emerald-600"
     },
     maturing: {
          label: "Maturing",
          icon: TrendingUp,
          className: "bg-orange-100 text-orange-800 border-orange-200 hover:bg-orange-200",
          iconColor: "text-orange-600"
     },
     cancelled: {
          label: "Cancelled",
          icon: XCircle,
          className: "bg-red-100 text-red-800 border-red-200 hover:bg-red-200",
          iconColor: "text-red-600"
     },
     expired: {
          label: "Expired",
          icon: AlertCircle,
          className: "bg-slate-100 text-slate-800 border-slate-200 hover:bg-slate-200",
          iconColor: "text-slate-600"
     },
     paused: {
          label: "Paused",
          icon: Pause,
          className: "bg-slate-100 text-slate-800 border-slate-200 hover:bg-slate-200",
          iconColor: "text-slate-600"
     },
     // Withdrawal statuses
     rejected: {
          label: "Rejected",
          icon: XCircle,
          className: "bg-red-100 text-red-800 border-red-200 hover:bg-red-200",
          iconColor: "text-red-600"
     }
};

export function InvestmentStatus({
     status,
     type = "investment",
     size = "md",
     showIcon = true,
     className
}: InvestmentStatusProps) {
     const config = statusConfig[status as keyof typeof statusConfig];
     const IconComponent = config?.icon || Activity;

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

     if (!config) {
          return (
               <Badge variant="outline" className={cn(sizeClasses[size], className)}>
                    {status}
               </Badge>
          );
     }

     return (
          <Badge
               variant="outline"
               className={cn(
                    "inline-flex items-center space-x-1.5 font-medium border transition-colors",
                    config.className,
                    sizeClasses[size],
                    className
               )}
          >
               {showIcon && (
                    <IconComponent
                         className={cn(
                              iconSizes[size],
                              config.iconColor,
                              config.animate && "animate-spin"
                         )}
                    />
               )}
               <span>{config.label}</span>
          </Badge>
     );
}

// Utility function to get status color for other components
export function getStatusColor(status: InvestmentStatus | WithdrawalStatus) {
     const config = statusConfig[status as keyof typeof statusConfig];
     return config?.iconColor || "text-slate-600";
}

// Utility function to check if status is positive/negative
export function getStatusType(status: InvestmentStatus | WithdrawalStatus): "positive" | "negative" | "neutral" | "warning" {
     switch (status) {
          case "active":
          case "completed":
          case "maturing":
               return "positive";
          case "cancelled":
          case "rejected":
          case "expired":
               return "negative";
          case "pending":
          case "processing":
               return "warning";
          default:
               return "neutral";
     }
}