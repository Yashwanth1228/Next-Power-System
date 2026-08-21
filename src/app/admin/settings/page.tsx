import React from "react";
import { AdminEmptyState } from "@/components/admin/AdminEmptyState";
import { Settings } from "lucide-react";

export const metadata = {
  title: "Site Settings | Next Power System Admin",
};

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-mono font-bold uppercase">
          PHASE 6 CMS MODULE
        </div>
        <h2 className="text-2xl font-extrabold text-[#0F172A] tracking-tight">
          Site Configuration & Global Settings
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 max-w-2xl font-normal">
          Manage company contact information, business address, emergency phone lines, and branding settings.
        </p>
      </div>

      <AdminEmptyState
        icon={Settings}
        title="Site Configuration (Phase 6)"
        description="Global company settings and brand asset controls will be unlocked in Phase 6."
        actionLabel="Return to Dashboard"
        actionHref="/admin/dashboard"
      />
    </div>
  );
}
