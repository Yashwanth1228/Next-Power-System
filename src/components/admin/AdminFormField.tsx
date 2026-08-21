import React from "react";

interface AdminFormFieldProps {
  label: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
}

export const AdminFormField: React.FC<AdminFormFieldProps> = ({
  label,
  helperText,
  error,
  required,
  children,
  className = "",
}) => {
  return (
    <div className={`space-y-1.5 ${className}`}>
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold text-[#0F172A] tracking-tight">
          {label}
          {required && <span className="text-rose-500 ml-1">*</span>}
        </label>
        {required && <span className="text-[10px] font-mono text-slate-400">Required</span>}
      </div>

      {children}

      {helperText && !error && (
        <p className="text-[11px] text-slate-500 font-normal leading-normal">
          {helperText}
        </p>
      )}

      {error && (
        <p className="text-[11px] text-rose-600 font-medium leading-normal animate-in fade-in duration-150">
          {error}
        </p>
      )}
    </div>
  );
};
