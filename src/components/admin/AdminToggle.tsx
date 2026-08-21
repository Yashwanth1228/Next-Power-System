import React from "react";
import { cn } from "@/lib/utils";

interface AdminToggleProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}

export const AdminToggle: React.FC<AdminToggleProps> = ({
  label,
  description,
  checked,
  onChange,
  disabled,
}) => {
  return (
    <div className="flex items-center justify-between p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
      <div className="space-y-0.5 pr-4">
        <div className="text-xs font-bold text-[#0F172A]">{label}</div>
        {description && (
          <div className="text-[11px] text-slate-500 font-normal">{description}</div>
        )}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange(!checked)}
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 disabled:opacity-50",
          checked ? "bg-[#F97316]" : "bg-slate-300"
        )}
      >
        <span
          className={cn(
            "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out",
            checked ? "translate-x-5" : "translate-x-0"
          )}
        />
      </button>
    </div>
  );
};
