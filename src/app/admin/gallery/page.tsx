import React from "react";
import { AdminEmptyState } from "@/components/admin/AdminEmptyState";
import { Image as ImageIcon } from "lucide-react";

export const metadata = {
  title: "Media Gallery Management | Next Power System Admin",
};

export default function AdminGalleryPage() {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-50 border border-cyan-200 text-cyan-700 text-xs font-mono font-bold uppercase">
          PHASE 4 CMS MODULE
        </div>
        <h2 className="text-2xl font-extrabold text-[#0F172A] tracking-tight">
          Media Gallery Management
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 max-w-2xl font-normal">
          Upload, categorize, and feature visual items across Telecom, EV Conversion, UPS Solutions, Tailored Garments, and Corporate.
        </p>
      </div>

      <AdminEmptyState
        icon={ImageIcon}
        title="Gallery Management (Phase 4)"
        description="The uniform 6-category image grid and lightbox structure is prepared for Phase 4 media upload integrations."
        actionLabel="Return to Dashboard"
        actionHref="/admin/dashboard"
      />
    </div>
  );
}
