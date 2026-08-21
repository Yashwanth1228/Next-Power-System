import React from "react";
import { AdminEmptyState } from "@/components/admin/AdminEmptyState";
import { Layers } from "lucide-react";

export const metadata = {
  title: "Business Divisions | Next Power System Admin",
};

export default function AdminDivisionsPage() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-mono font-bold uppercase">
          PHASE 3 CMS MODULE
        </div>
        <h2 className="text-2xl font-extrabold text-[#0F172A] tracking-tight">
          Business Divisions Overview
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 max-w-2xl font-normal">
          Manage core operational pillars: Telecom Services, EV Conversion, UPS Solutions, and Tailored Garments.
        </p>
      </div>

      <AdminEmptyState
        icon={Layers}
        title="Business Divisions Management (Phase 3)"
        description="The architectural foundation for editing division specifications and concepts is established. Full CRUD functionality will be enabled in Phase 3."
        actionLabel="Return to Dashboard"
        actionHref="/admin/dashboard"
      />
    </div>
  );
}
