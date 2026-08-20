import React from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Wrench, Clock, Layers, Users } from "lucide-react";

export const WhyChooseUsSection: React.FC = () => {
  const pillars = [
    {
      icon: Wrench,
      title: "Technical Approach",
      description: "Structured diagnostic methods, panel audits, and component-level inspection procedures across all technical assignments.",
      accentClass: "text-cyan-600 bg-cyan-50 border-cyan-200",
      cardShadowClass: "border-cyan-200 shadow-[0_4px_16px_-2px_rgba(6,182,212,0.14)] hover:shadow-[0_8px_24px_-4px_rgba(6,182,212,0.25)] hover:border-cyan-400",
    },
    {
      icon: Clock,
      title: "Service Focus",
      description: "Commitment to scheduled preventive maintenance, rapid breakdown response, and minimizing operational downtime.",
      accentClass: "text-orange-600 bg-orange-50 border-orange-200",
      cardShadowClass: "border-orange-200 shadow-[0_4px_16px_-2px_rgba(249,115,22,0.14)] hover:shadow-[0_8px_24px_-4px_rgba(249,115,22,0.25)] hover:border-orange-400",
    },
    {
      icon: Layers,
      title: "Multiple Solution Areas",
      description: "Diverse business divisions offering comprehensive capabilities across telecom PIU, electric mobility, UPS systems, and garments.",
      accentClass: "text-purple-600 bg-purple-50 border-purple-200",
      cardShadowClass: "border-purple-200 shadow-[0_4px_16px_-2px_rgba(124,58,237,0.14)] hover:shadow-[0_8px_24px_-4px_rgba(124,58,237,0.25)] hover:border-purple-400",
    },
    {
      icon: Users,
      title: "Customer-Centric Support",
      description: "Direct engagement with client teams, operational guidance, transparent documentation, and post-service backup.",
      accentClass: "text-emerald-600 bg-emerald-50 border-emerald-200",
      cardShadowClass: "border-emerald-200 shadow-[0_4px_16px_-2px_rgba(16,185,129,0.14)] hover:shadow-[0_8px_24px_-4px_rgba(16,185,129,0.25)] hover:border-emerald-400",
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#F5F7FA] text-slate-900 border-b border-slate-200 tech-grid-light">
      <Container size="xl">
        <SectionHeader
          pill="Operational Standards"
          pillVariant="orange"
          title="Built Upon Core Technical Pillars"
          description="Our commitment to customer satisfaction and engineering precision defines how Next Power System executes across all business sectors."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Card
                key={idx}
                className={`bg-white text-slate-900 transition-all duration-300 ${pillar.cardShadowClass}`}
              >
                <CardHeader className="p-6">
                  <div className={`w-12 h-12 rounded-lg border flex items-center justify-center mb-4 ${pillar.accentClass}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-slate-900 text-lg font-bold">
                    {pillar.title}
                  </CardTitle>
                  <CardDescription className="text-slate-600 text-xs mt-2 leading-relaxed">
                    {pillar.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
