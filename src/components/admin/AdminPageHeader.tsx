import React from "react";
import { Badge } from "@/components/ui/Badge";
import { LucideIcon } from "lucide-react";

interface AdminPageHeaderProps {
  title: string;
  description: string;
  badgeText?: string;
  badgeVariant?: "default" | "blue" | "ev" | "cyan" | "orange" | "purple";
  icon?: LucideIcon;
  actions?: React.ReactNode;
}

export const AdminPageHeader: React.FC<AdminPageHeaderProps> = ({
  title,
  description,
  badgeText,
  badgeVariant = "orange",
  icon: Icon,
  actions,
}) => {
  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div className="space-y-2 max-w-3xl">
        {badgeText && (
          <Badge variant={badgeVariant} className="uppercase text-[10px] py-0.5 px-2.5 tracking-wider font-mono">
            {badgeText}
          </Badge>
        )}

        <div className="flex items-center gap-3">
          {Icon && (
            <div className="p-2.5 rounded-2xl bg-orange-50 text-[#F97316] border border-orange-200/80 shrink-0">
              <Icon className="w-5 h-5" />
            </div>
          )}
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
            {title}
          </h2>
        </div>

        <p className="text-xs sm:text-sm text-slate-500 font-normal leading-relaxed">
          {description}
        </p>
      </div>

      {actions && <div className="flex items-center gap-3 shrink-0">{actions}</div>}
    </div>
  );
};
