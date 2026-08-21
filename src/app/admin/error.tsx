"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import { AlertCircle, RefreshCw } from "lucide-react";

export default function AdminError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center p-6">
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl max-w-md w-full text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center mx-auto">
          <AlertCircle className="w-6 h-6" />
        </div>

        <div className="space-y-1.5">
          <h2 className="text-xl font-extrabold text-[#0F172A] tracking-tight">
            Administrative Error Occurred
          </h2>
          <p className="text-xs text-slate-500 font-normal leading-relaxed">
            An unexpected error occurred while loading this administrative section. Please try again.
          </p>
        </div>

        <div className="pt-2">
          <Button onClick={reset} variant="primary" size="md" className="rounded-xl font-semibold">
            <RefreshCw className="w-4 h-4 mr-2" />
            Reload Admin Section
          </Button>
        </div>
      </div>
    </div>
  );
}
