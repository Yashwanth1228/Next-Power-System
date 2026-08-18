import React from "react";
import { Container } from "@/components/ui/Container";

export default function Loading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center py-20 bg-slate-50">
      <Container size="sm" className="text-center space-y-4">
        <div className="w-12 h-12 rounded-full border-4 border-slate-200 border-t-blue-600 animate-spin mx-auto" />
        <p className="text-sm font-semibold text-slate-600 font-mono animate-pulse">
          Loading Next Power System...
        </p>
      </Container>
    </div>
  );
}
