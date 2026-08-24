import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FileQuestion, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "404 Page Not Found | Next Power System",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center py-20 bg-[#F8FAFC] text-slate-900">
      <Container size="sm" className="text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-orange-50 border border-orange-200 text-orange-600 flex items-center justify-center mx-auto shadow-sm">
          <FileQuestion className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <span className="text-xs font-mono font-bold text-orange-600 uppercase tracking-widest">
            Error 404 — Page Not Found
          </span>
          <h1 className="text-3xl font-extrabold text-[#0F172A] tracking-tight">
            Resource Requested Does Not Exist
          </h1>
        </div>
        <p className="text-sm text-[#475569] max-w-md mx-auto leading-relaxed">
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
