import React from "react";
import { Filter } from "lucide-react";

interface AdminFilterProps {
  value: string;
  onChange: (value: string) => void;
  options: Array<{ label: string; value: string }>;
  className?: string;
}

export const AdminFilter: React.FC<AdminFilterProps> = ({
  value,
  onChange,
  options,
  className = "",
}) => {
  return (
    <div className={`relative flex items-center ${className}`}>
      <Filter className="w-3.5 h-3.5 absolute left-3 text-slate-400 pointer-events-none" />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full pl-8 pr-8 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-[#0F172A] font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500 cursor-pointer appearance-none"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};
