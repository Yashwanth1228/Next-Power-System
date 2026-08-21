import React from "react";
import { LucideIcon, Inbox } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface AdminEmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
  onActionClick?: () => void;
}

export const AdminEmptyState: React.FC<AdminEmptyStateProps> = ({
  icon: Icon = Inbox,
  title,
  description,
  actionLabel,
  actionHref,
  onActionClick,
}) => {
  return (
    <div className="p-8 sm:p-12 text-center bg-white rounded-2xl border border-slate-200 shadow-2xs space-y-4 max-w-md mx-auto my-6">
      <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center mx-auto text-slate-400">
        <Icon className="w-6 h-6" />
      </div>

      <div className="space-y-1.5">
        <h3 className="text-base font-bold text-[#0F172A] tracking-tight">{title}</h3>
        <p className="text-xs text-slate-500 leading-relaxed font-normal">
          {description}
        </p>
      </div>

      {actionLabel && (actionHref || onActionClick) && (
        <div className="pt-2">
          <Button
            href={actionHref}
            onClick={onActionClick}
            variant="primary"
            size="sm"
            className="rounded-xl font-semibold shadow-xs"
          >
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
};
