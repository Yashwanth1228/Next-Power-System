import React from "react";
import { AdminEmptyState } from "@/components/admin/AdminEmptyState";
import { Scissors } from "lucide-react";

export const metadata = {
  title: "Tailored Garments | Next Power System Admin",
};

export default function AdminGarmentsPage() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-mono font-bold uppercase">
          PHASE 3 CMS MODULE
        </div>
        <h2 className="text-2xl font-extrabold text-[#0F172A] tracking-tight">
          Tailored Garments & Apparel
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 max-w-2xl font-normal">
          Manage apparel collections, custom tailoring workflows, fabric specifications, and clothing showcases.
        </p>
      </div>

      <AdminEmptyState
        icon={Scissors}
        title="Garments Management (Phase 3)"
        description="Collection shells and visual apparel placeholders are configured for Phase 3 CMS editing."
        actionLabel="Return to Dashboard"
        actionHref="/admin/dashboard"
      />
    </div>
  );
}
