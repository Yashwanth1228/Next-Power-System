import React from "react";
import { piuUnitsData, telecomServicesList } from "@/data/telecomData";
import { Container } from "@/components/ui/Container";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import { ArrowRight, CheckCircle2, Radio } from "lucide-react";

export const TelecomHomeSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-[#0B1020] text-white border-b border-slate-800/80 tech-grid-cyan">
      <Container size="xl" className="space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <Badge variant="cyan" className="uppercase">
              TELECOM DIVISION
            </Badge>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              Technical Support for Telecom Power Infrastructure
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Next Power System provides field engineering, preventive maintenance, troubleshooting, and spares supply for PIU (Power Interface Unit) panels across mobile tower infrastructure.
            </p>
          </div>
          <div className="lg:col-span-5 flex justify-start lg:justify-end">
            <Button href="/telecom-services" variant="primary" size="md">
              Explore Telecom Services
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>

        {/* Supported PIU Units */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-400">
              Supported PIU Units
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {piuUnitsData.map((unit) => (
              <Card key={unit.id} className="bg-[#111827] border-slate-800 hover:border-cyan-900/80 transition-colors">
                <CardHeader className="p-4">
                  <div className="text-xs font-mono font-bold text-cyan-300 bg-cyan-950/80 border border-cyan-800/60 inline-block px-2 py-0.5 rounded mb-2">
                    {unit.code}
                  </div>
                  <CardTitle className="text-sm font-bold text-white">{unit.name}</CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>

        {/* Telecom Service Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
          <div className="lg:col-span-5">
            <div className="p-2 rounded-xl bg-[#111827] border border-slate-800 shadow-xl">
              <ImagePlaceholder
                label="PIU Panel Engineering Audit"
                sublabel="Telecom Field Services Showcase"
                aspectRatio="video"
                className="rounded-lg border-slate-800"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {telecomServicesList.slice(0, 6).map((service) => (
                <div key={service.id} className="p-3 bg-[#111827] rounded-lg border border-slate-800 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span className="text-xs font-medium text-slate-200 leading-snug">
                    {service.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
