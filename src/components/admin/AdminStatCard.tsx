import React from "react";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface AdminStatCardProps {
  title: string;
  value: string | number;
  description: string;
  icon: LucideIcon;
  accentColor?: "orange" | "cyan" | "emerald" | "purple";
  badgeText?: string;
}

export const AdminStatCard: React.FC<AdminStatCardProps> = ({
  title,
  value,
  description,
  icon: Icon,
  accentColor = "orange",
  badgeText,
}) => {
  const getAccentStyles = () => {
    switch (accentColor) {
      case "cyan":
        return {
          bg: "bg-cyan-50",
          border: "border-cyan-200/90",
          iconColor: "text-cyan-600",
          badge: "bg-cyan-100 text-cyan-800",
        };
      case "emerald":
        return {
          bg: "bg-emerald-50",
          border: "border-emerald-200/90",
          iconColor: "text-emerald-600",
          badge: "bg-emerald-100 text-emerald-800",
        };
      case "purple":
        return {
          bg: "bg-purple-50",
          border: "border-purple-200/90",
          iconColor: "text-purple-600",
          badge: "bg-purple-100 text-purple-800",
        };
      default:
        return {
          bg: "bg-orange-50",
          border: "border-orange-200/90",
          iconColor: "text-[#F97316]",
          badge: "bg-orange-100 text-orange-800",
        };
    }
  };

  const styles = getAccentStyles();

  return (
    <div
      className={cn(
        "bg-white rounded-2xl p-5 border transition-all duration-200 shadow-2xs hover:shadow-md flex flex-col justify-between space-y-4",
        styles.border
      )}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <div className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-500">
            {title}
          </div>
          <div className="text-3xl font-extrabold text-[#0F172A] tracking-tight">
            {value}
          </div>
        </div>

        <div className={cn("p-2.5 rounded-xl border shrink-0", styles.bg, styles.border)}>
          <Icon className={cn("w-5 h-5", styles.iconColor)} />
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
        <span>{description}</span>
        {badgeText && (
          <span className={cn("px-2 py-0.5 text-[10px] font-mono font-bold rounded-md", styles.badge)}>
            {badgeText}
          </span>
        )}
      </div>
    </div>
  );
};
