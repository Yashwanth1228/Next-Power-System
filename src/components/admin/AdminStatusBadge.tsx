import React from "react";
import { DivisionStatus, EnquiryStatus } from "@/lib/cms/cmsTypes";
import { cn } from "@/lib/utils";

interface AdminStatusBadgeProps {
  status: DivisionStatus | EnquiryStatus;
  className?: string;
}

export const AdminStatusBadge: React.FC<AdminStatusBadgeProps> = ({
  status,
  className,
}) => {
  const getBadgeStyle = () => {
    switch (status) {
      case "published":
      case "resolved":
        return "bg-emerald-50 text-emerald-700 border-emerald-200/90";
      case "draft":
      case "contacted":
        return "bg-amber-50 text-amber-700 border-amber-200/90";
      case "new":
        return "bg-purple-50 text-purple-700 border-purple-200/90";
      case "in_progress":
        return "bg-cyan-50 text-cyan-700 border-cyan-200/90";
      case "archived":
        return "bg-slate-100 text-slate-600 border-slate-200";
      default:
        return "bg-slate-100 text-slate-700 border-slate-200";
    }
  };

  const getStatusLabel = () => {
    switch (status) {
      case "published":
        return "Published";
      case "draft":
        return "Draft";
      case "new":
        return "New";
      case "contacted":
        return "Contacted";
      case "in_progress":
        return "In Progress";
      case "resolved":
        return "Resolved";
      case "archived":
        return "Archived";
      default:
        return status;
    }
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2.5 py-0.5 text-[10px] font-mono font-bold uppercase rounded-md border tracking-wider",
        getBadgeStyle(),
        className
      )}
    >
      <span
        className={cn(
          "w-1.5 h-1.5 rounded-full",
          (status === "published" || status === "resolved") && "bg-emerald-500",
          (status === "draft" || status === "contacted") && "bg-amber-500",
          status === "new" && "bg-purple-500",
          status === "in_progress" && "bg-cyan-500",
          status === "archived" && "bg-slate-400"
        )}
      />
      <span>{getStatusLabel()}</span>
    </span>
  );
};
