import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "blue" | "ev" | "cyan" | "amber" | "bronze" | "purple" | "orange" | "outline" | "dark";
  children: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = "default",
  children,
  className,
  ...props
}) => {
  const variants = {
    default: "bg-slate-100 text-slate-800 border-slate-200 font-mono",
    blue: "bg-blue-50 text-blue-700 border-blue-200 font-mono dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800/60",
    ev: "bg-emerald-50 text-emerald-700 border-emerald-200 font-mono dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/60",
    cyan: "bg-cyan-50 text-cyan-700 border-cyan-200 font-mono dark:bg-cyan-950/60 dark:text-cyan-300 dark:border-cyan-800/60",
    amber: "bg-amber-50 text-amber-800 border-amber-200 font-mono dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/60",
    purple: "bg-purple-50 text-purple-700 border-purple-200 font-mono dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800/60",
    orange: "bg-orange-50 text-orange-700 border-orange-200 font-mono dark:bg-orange-950/60 dark:text-orange-300 dark:border-orange-800/60",
    bronze: "bg-[#FFF7ED] text-[#9A3412] border-[#FED7AA] font-mono dark:bg-[#2A1F17] dark:text-[#E0C097] dark:border-[#5A4533]",
    outline: "bg-transparent text-slate-700 border-slate-300 font-mono dark:text-slate-300 dark:border-slate-700",
    dark: "bg-slate-900 text-white border-slate-800 font-mono",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-semibold tracking-wide border transition-colors shadow-xs",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
