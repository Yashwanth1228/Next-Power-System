import React from "react";
import { evData } from "@/data/evData";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { EnquiryCTASection } from "@/components/sections/EnquiryCTASection";
import { AlertCircle, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Electric Scooter Conversion | Next Power System",
  description:
    "Converting petrol scooters into battery/electric scooters by integrating electric motors and battery packs.",
};

export default function EVConversionPage() {
  return (
    <>
      <PageHero
        pill="Clean Mobility"
        pillVariant="ev"
        title="Petrol Scooter to Electric Scooter Conversion"
        description="Retrofitting petrol scooters into battery/electric scooters by adding an electric motor and battery system."
        breadcrumbs={[{ label: "Solutions", href: "/#divisions" }, { label: "EV Conversion" }]}
      />

      <section className="py-16 bg-[#0B1220] text-white border-b border-slate-800/80 tech-grid-dark">
        <Container size="xl" className="space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <Badge variant="ev" className="w-fit">Electric Retrofit</Badge>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Conversion Concept & Focus
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {evData.summary}
              </p>
              <ul className="space-y-2 text-sm text-slate-300 pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Removal of petrol engine & fuel assembly components</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Electric motor mounting & power transmission setup</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Battery pack fitment & controller power wiring</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5">
              <Card className="p-6 bg-[#162032] text-white border-slate-800 space-y-4 shadow-xl">
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono">
                  <AlertCircle className="w-4 h-4" />
                  <span>Client Specifications Notice</span>
                </div>
                <h3 className="text-lg font-bold text-white">Pending Technical Specs</h3>
                <p className="text-xs text-slate-300 leading-relaxed font-mono">
                  {evData.notice}
                </p>
              </Card>
            </div>
          </div>

          {/* Generic Conceptual Steps */}
          <div className="space-y-6 pt-4 border-t border-slate-800">
            <SectionHeader
              pill="Conversion Overview"
              pillVariant="ev"
              dark
              title="Generic Conversion Concept"
              description="A visual overview illustrating how petrol two-wheelers are transitioned into electric vehicles."
              align="left"
              className="mb-6"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {evData.conceptSteps.map((step) => (
                <Card key={step.stepNumber} className="bg-[#162032] border-slate-800 p-5 hover:border-emerald-900/60 transition-colors">
                  <div className="w-7 h-7 rounded bg-emerald-950/80 border border-emerald-800/60 text-emerald-300 font-mono font-bold text-xs flex items-center justify-center mb-3">
                    0{step.stepNumber}
                  </div>
                  <CardTitle className="text-base font-bold text-white">
                    {step.title}
                  </CardTitle>
                  <CardDescription className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                    {step.description}
                  </CardDescription>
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
