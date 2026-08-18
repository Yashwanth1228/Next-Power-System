import React from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Mail } from "lucide-react";

export const EnquiryCTASection: React.FC = () => {
  return (
    <section className="py-16 sm:py-20 bg-[#08090D] text-white relative overflow-hidden tech-grid-dark">
      {/* Blurred Purple -> Blue -> Orange background atmosphere */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-purple-600/20 via-blue-600/15 to-orange-500/20 rounded-full blur-3xl pointer-events-none" />

      <Container size="xl">
        <div className="bg-gradient-to-r from-[#111827] via-[#0B1020] to-[#111827] border border-slate-800 rounded-3xl p-8 sm:p-12 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl relative z-10">
          <div className="space-y-4 max-w-2xl text-center lg:text-left">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-orange-400">
              Technical Consultation & Service Inquiries
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Have a Requirement? Let&apos;s Talk.
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Reach out to Next Power System for telecom PIU panel maintenance services, electric scooter conversion, UPS systems, or tailored garments.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full sm:w-auto">
            <Button href="/contact" variant="primary" size="lg" className="w-full sm:w-auto">
              Get in Touch
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
            <Button
              href="mailto:info@nextpowersystem.com"
              variant="outline"
              size="lg"
              className="w-full sm:w-auto border-slate-700 text-slate-200 bg-[#08090D]/60 hover:bg-slate-800"
            >
              <Mail className="w-4 h-4 mr-1 text-cyan-400" />
              Email Us Direct
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
};
