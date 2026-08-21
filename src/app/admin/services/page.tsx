import React from "react";
import { AdminEmptyState } from "@/components/admin/AdminEmptyState";
import { Wrench } from "lucide-react";

export const metadata = {
  title: "Telecom & Technical Services | Next Power System Admin",
};

export default function AdminServicesPage() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-700 text-xs font-mono font-bold uppercase">
          PHASE 3 CMS MODULE
        </div>
        <h2 className="text-2xl font-extrabold text-[#0F172A] tracking-tight">
          Telecom & Technical Services
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 max-w-2xl font-normal">
          Manage PIU panel terminology (PMU, PU, PSU, ACPDB, IPU), technical service offerings, and audit workflow steps.
        </p>
      </div>

      <AdminEmptyState
        icon={Wrench}
        title="Telecom Services Editor (Phase 3)"
        description="The data architecture for telecom PIU panel specifications is ready for Phase 3 integration."
        actionLabel="Return to Dashboard"
        actionHref="/admin/dashboard"
      />
    </div>
  );
}
