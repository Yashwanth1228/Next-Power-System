import React from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Shield, ArrowLeft, Lock } from "lucide-react";

export const metadata = {
  title: "Admin Portal — Phase 2 CMS Placeholder",
  description: "Next Power System protected administrative dashboard placeholder for future CMS phases.",
};

export default function AdminPlaceholderPage() {
  return (
    <div className="min-h-[85vh] bg-slate-900 text-white flex items-center justify-center py-20">
      <Container size="sm" className="text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-blue-600/20 border border-blue-500/30 text-blue-400 flex items-center justify-center mx-auto shadow-lg">
          <Shield className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-mono font-bold text-blue-400 uppercase tracking-widest flex items-center justify-center gap-1.5">
            <Lock className="w-3.5 h-3.5" />
            Protected Route Shell
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Next Power System Admin Dashboard
          </h1>
        </div>

        <div className="p-6 bg-slate-800/80 rounded-xl border border-slate-700 text-slate-300 text-sm leading-relaxed max-w-md mx-auto space-y-3">
          <p>
            <strong>Phase 1 Architecture Status:</strong> The administrative portal shell is initialized and prepared for secure authentication, content management, enquiry tracking, and media uploads.
          </p>
          <p className="text-xs text-slate-400 font-mono">
            Full CMS implementation and database integration will take place in Phase 2 upon client content finalization.
          </p>
        </div>

        <div className="pt-2">
          <Button href="/" variant="primary" size="md">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Return to Main Public Website
          </Button>
        </div>
      </Container>
    </div>
  );
}
