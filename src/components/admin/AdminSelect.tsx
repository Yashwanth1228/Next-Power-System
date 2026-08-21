import React from "react";
import { cn } from "@/lib/utils";

export interface AdminSelectOption {
  label: string;
  value: string;
}

export interface AdminSelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options: AdminSelectOption[];
  error?: boolean;
}

export const AdminSelect = React.forwardRef<
  HTMLSelectElement,
  AdminSelectProps
>(({ className, options, error, ...props }, ref) => {
  return (
    <select
      ref={ref}
      className={cn(
        "w-full px-3.5 py-2.5 text-xs bg-slate-50 border rounded-xl text-[#0F172A] focus:outline-none focus:ring-2 transition-all font-semibold cursor-pointer",
        error
          ? "border-rose-300 focus:ring-rose-500 focus:border-transparent bg-rose-50/20"
          : "border-slate-200 focus:ring-[#F97316] focus:border-transparent hover:border-slate-300",
        className
      )}
      {...props}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
});

AdminSelect.displayName = "AdminSelect";
