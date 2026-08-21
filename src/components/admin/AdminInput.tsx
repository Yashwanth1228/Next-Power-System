import React from "react";
import { cn } from "@/lib/utils";

export interface AdminInputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export const AdminInput = React.forwardRef<HTMLInputElement, AdminInputProps>(
  ({ className, type = "text", error, ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        className={cn(
          "w-full px-3.5 py-2.5 text-xs bg-slate-50 border rounded-xl text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-all font-normal",
          error
            ? "border-rose-300 focus:ring-rose-500 focus:border-transparent bg-rose-50/20"
            : "border-slate-200 focus:ring-[#F97316] focus:border-transparent hover:border-slate-300",
          className
        )}
        {...props}
      />
    );
  }
);

AdminInput.displayName = "AdminInput";
