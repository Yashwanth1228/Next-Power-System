import React from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FileQuestion, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center py-20 bg-slate-900 text-white">
      <Container size="sm" className="text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-slate-800 border border-slate-700 text-blue-400 flex items-center justify-center mx-auto shadow-inner">
          <FileQuestion className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <span className="text-xs font-mono font-bold text-blue-400 uppercase tracking-widest">
            Error 404 — Page Not Found
          </span>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Resource Requested Does Not Exist
          </h1>
        </div>
        <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
          The page you are looking for may have been relocated, removed, or is undergoing scheduled update.
        </p>
        <div className="pt-2">
          <Button href="/" variant="primary" size="md">
            <ArrowLeft className="w-4 h-4 mr-1.5" />
            Back to Homepage
          </Button>
        </div>
      </Container>
    </div>
  );
}
