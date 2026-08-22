import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "light";
  size?: "sm" | "md" | "lg";
  href?: string;
  target?: string;
  rel?: string;
  className?: string;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  href,
  target,
  rel,
  className,
  children,
  ...props
}) => {
  const baseClasses =
    "inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-orange-500 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]";

  const variants = {
    primary:
      "bg-orange-600 text-white hover:bg-orange-500 shadow-md shadow-orange-950/40 border border-orange-500/50",
    secondary:
      "bg-[#1E293B] text-slate-100 hover:bg-slate-700 border border-slate-700/80 shadow-sm",
    outline:
      "border border-slate-700 text-slate-200 bg-[#0F172A]/80 hover:bg-slate-800 hover:text-white hover:border-slate-600",
    light:
      "bg-white text-slate-900 hover:bg-slate-100 shadow-md font-semibold border border-slate-200",
    ghost:
      "text-slate-300 hover:bg-slate-800/60 hover:text-white",
  };

  const sizes = {
    sm: "h-9 px-3.5 text-xs gap-1.5",
    md: "h-11 px-5 text-sm gap-2",
    lg: "h-12 px-7 text-base gap-2.5",
  };

  const combinedClasses = cn(baseClasses, variants[variant], sizes[size], className);

  if (href) {
    return (
      <Link href={href} target={target} rel={rel} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
    </button>
  );
};
