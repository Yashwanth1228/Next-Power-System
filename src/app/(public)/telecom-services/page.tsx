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

      <section className="py-16 bg-[#0B1220] text-white border-b border-slate-800/80 tech-grid-cyan">
        <Container size="xl" className="space-y-14">
          {/* PIU Unit Cards */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
              <div className="p-2 bg-cyan-950/80 border border-cyan-800/60 text-cyan-400 rounded-lg">
                <Radio className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">
                  PIU (Power Interface Unit) Panels & Modules
                </h2>
                <p className="text-xs font-mono text-slate-400">
                  Confirmed technical unit classifications for telecom tower power management.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {piuUnitsData.map((unit) => (
                <Card key={unit.id} className="bg-[#162032] border-slate-800 hover:border-cyan-900/60 transition-colors">
                  <CardHeader className="p-6">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-mono font-bold text-cyan-300 bg-cyan-950/80 border border-cyan-800/60 px-2.5 py-1 rounded">
                        {unit.code}
                      </span>
                      <Badge variant="cyan">PIU Module</Badge>
                    </div>
                    <CardTitle className="text-base font-bold text-white">
                      {unit.name}
                    </CardTitle>
                    <CardDescription className="text-sm text-slate-300 mt-2">
                      {unit.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>

          {/* Confirmed Services List */}
          <div className="space-y-6 pt-4">
            <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
              <div className="p-2 bg-slate-900 border border-slate-800 text-blue-400 rounded-lg">
                <Wrench className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">
                  Technical Service Capabilities & Maintenance
                </h2>
                <p className="text-xs font-mono text-slate-400">
                  Services offered for telecom power interface units and site maintenance.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {telecomServicesList.map((service) => (
                <Card key={service.id} className="bg-[#162032] border-slate-800">
                  <CardHeader className="p-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                      <div>
                        <CardTitle className="text-base font-bold text-white">
                          {service.name}
                        </CardTitle>
                        <CardDescription className="text-sm text-slate-300 mt-1.5 leading-relaxed">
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
