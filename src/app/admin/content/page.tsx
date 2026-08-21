import React from "react";
import { AdminEmptyState } from "@/components/admin/AdminEmptyState";
import { FileText } from "lucide-react";

export const metadata = {
  title: "Website Content Management | Next Power System Admin",
};

export default function AdminContentPage() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[#F97316] text-xs font-mono font-bold uppercase">
          PHASE 2 CMS MODULE
        </div>
        <h2 className="text-2xl font-extrabold text-[#0F172A] tracking-tight">
          Website Content Management
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 max-w-2xl font-normal">
          Manage text copy, page headers, heroes, and corporate statements for the public website.
        </p>
      </div>

      <AdminEmptyState
        icon={FileText}
        title="Content Management Module (Phase 2)"
        description="The foundation for managing public website copy and hero sections is prepared. Editor controls will be unlocked in Phase 2."
        actionLabel="Return to Dashboard"
        actionHref="/admin/dashboard"
      />
    </div>
  );
}
