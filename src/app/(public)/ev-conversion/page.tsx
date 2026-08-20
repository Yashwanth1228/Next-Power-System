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

      <section className="py-16 sm:py-20 bg-white text-slate-900 border-b border-slate-200/90">
        <Container size="xl" className="space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <Badge variant="ev" className="w-fit">Electric Retrofit</Badge>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                Conversion Concept & Focus
              </h2>
              <p className="text-[#475569] text-sm sm:text-base leading-relaxed">
                {evData.summary}
              </p>
              <ul className="space-y-2 text-sm text-[#475569] pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Removal of petrol engine & fuel assembly components</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Electric motor mounting & power transmission setup</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Battery pack fitment & controller power wiring</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5">
              <Card className="p-6 bg-[#F8FAFC] text-slate-900 border-emerald-200/90 shadow-[0_4px_16px_-2px_rgba(16,185,129,0.12)] space-y-4">
                <div className="flex items-center gap-2 text-emerald-600 text-xs font-mono font-bold">
                  <AlertCircle className="w-4 h-4" />
                  <span>Client Specifications Notice</span>
                </div>
                <h3 className="text-lg font-bold text-[#0F172A]">Pending Technical Specs</h3>
                <p className="text-xs text-[#475569] leading-relaxed font-mono">
                  {evData.notice}
                </p>
              </Card>
            </div>
          </div>

          {/* Generic Conceptual Steps */}
          <div className="space-y-6 pt-8 border-t border-slate-100">
            <SectionHeader
              pill="Conversion Overview"
              pillVariant="ev"
              title="Generic Conversion Concept"
              description="A visual overview illustrating how petrol two-wheelers are transitioned into electric vehicles."
              align="left"
              className="mb-6"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {evData.conceptSteps.map((step) => (
                <Card key={step.stepNumber} className="bg-white border-emerald-200/90 hover:border-emerald-400 p-5 shadow-[0_4px_16px_-2px_rgba(16,185,129,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(16,185,129,0.25)] transition-all">
                  <div className="w-7 h-7 rounded bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono font-bold text-xs flex items-center justify-center mb-3">
                    0{step.stepNumber}
                  </div>
                  <CardTitle className="text-base font-bold text-[#0F172A]">
                    {step.title}
                  </CardTitle>
                  <CardDescription className="text-xs text-[#475569] mt-1.5 leading-relaxed">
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
