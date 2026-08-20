import React from "react";
import { piuUnitsData, telecomServicesList } from "@/data/telecomData";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { EnquiryCTASection } from "@/components/sections/EnquiryCTASection";
import { Radio, Wrench, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Telecom / PIU Services | Next Power System",
  description:
    "Telecom PIU panel services including PMU, PU, PSU, ACPDB, and IPU units, preventive maintenance, troubleshooting, and health-check audits.",
};

export default function TelecomServicesPage() {
  return (
    <>
      <PageHero
        pill="Telecom Division"
        pillVariant="cyan"
        title="Telecom PIU Panel Services & Field Support"
        description="Providing specialized technical support, preventive maintenance contracts, troubleshooting by trained engineers, panel performance audits, and spares supply for telecom PIU units."
        breadcrumbs={[{ label: "Solutions", href: "/#divisions" }, { label: "Telecom Services" }]}
      />

      <section className="py-16 sm:py-20 bg-white text-slate-900 border-b border-slate-200/90">
        <Container size="xl" className="space-y-14">
          {/* PIU Unit Cards */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
              <div className="p-2 bg-cyan-50 border border-cyan-200 text-cyan-700 rounded-lg">
                <Radio className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-[#0F172A]">
                  PIU (Power Interface Unit) Panels & Modules
                </h2>
                <p className="text-xs font-mono text-slate-500">
                  Confirmed technical unit classifications for telecom tower power management.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {piuUnitsData.map((unit) => (
                <Card key={unit.id} className="bg-[#F8FAFC] border-cyan-200/90 hover:border-cyan-400 shadow-[0_4px_16px_-2px_rgba(6,182,212,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(6,182,212,0.25)] transition-all">
                  <CardHeader className="p-6">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-mono font-bold text-cyan-700 bg-cyan-50 border border-cyan-200 px-2.5 py-1 rounded">
                        {unit.code}
                      </span>
                      <Badge variant="cyan">PIU Module</Badge>
                    </div>
                    <CardTitle className="text-base font-bold text-[#0F172A]">
                      {unit.name}
                    </CardTitle>
                    <CardDescription className="text-sm text-[#475569] mt-2">
                      {unit.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>

          {/* Confirmed Services List */}
          <div className="space-y-6 pt-4">
            <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
              <div className="p-2 bg-slate-100 border border-slate-200 text-blue-600 rounded-lg">
                <Wrench className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-extrabold text-[#0F172A]">
                  Technical Service Capabilities & Maintenance
                </h2>
                <p className="text-xs font-mono text-slate-500">
                  Services offered for telecom power interface units and site maintenance.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {telecomServicesList.map((service) => (
                <Card key={service.id} className="bg-[#F8FAFC] border-cyan-200/70 hover:border-cyan-300 shadow-[0_3px_12px_-2px_rgba(6,182,212,0.1)] hover:shadow-[0_6px_18px_-2px_rgba(6,182,212,0.2)] transition-all">
                  <CardHeader className="p-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-cyan-600 shrink-0 mt-0.5" />
                      <div>
                        <CardTitle className="text-base font-bold text-[#0F172A]">
                          {service.name}
                        </CardTitle>
                        <CardDescription className="text-sm text-[#475569] mt-1.5 leading-relaxed">
                          {service.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <EnquiryCTASection />
    </>
  );
}
