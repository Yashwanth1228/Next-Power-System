"use client";

import React from "react";
import Link from "next/link";
import { ShieldAlert, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface AdminForbiddenProps {
  userRole?: string;
  requiredModule?: string;
}

export const AdminForbidden: React.FC<AdminForbiddenProps> = ({
  userRole = "YOUR_ROLE",
  requiredModule = "this section",
}) => {
  return (
    <div className="min-h-[60vh] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200 shadow-xl text-center space-y-5">
        <div className="w-14 h-14 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center mx-auto shadow-2xs">
          <ShieldAlert className="w-7 h-7" />
        </div>

        <div className="space-y-1">
          <span className="px-2.5 py-1 text-[10px] font-mono font-bold uppercase rounded-md bg-rose-100 text-rose-800">
            HTTP 403 — ACCESS RESTRICTED
          </span>
          <h2 className="text-xl font-extrabold text-[#0F172A]">Permission Required</h2>
        </div>

        <p className="text-xs text-slate-500 leading-relaxed font-normal">
          Your current account role (<strong className="text-slate-800 uppercase font-mono">{userRole}</strong>) does not have permission to access {requiredModule}. Please contact a Super Administrator if you require elevated privileges.
        </p>

        <div className="pt-2">
          <Link href="/admin/dashboard">
            <Button variant="primary" size="sm" className="rounded-xl font-semibold shadow-xs">
              <ArrowLeft className="w-4 h-4 mr-1.5" />
              Return to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
