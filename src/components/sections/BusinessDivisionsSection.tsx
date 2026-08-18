import React from "react";
import Link from "next/link";
import { businessDivisions } from "@/data/divisionsData";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import { Radio, Zap, BatteryCharging, Scissors, ArrowRight, CheckCircle2 } from "lucide-react";

export const BusinessDivisionsSection: React.FC = () => {
  const getDivisionIcon = (id: string) => {
    switch (id) {
      case "telecom-services":
        return <Radio className="w-5 h-5 text-cyan-600" />;
      case "ev-conversion":
        return <Zap className="w-5 h-5 text-emerald-600" />;
      case "ups-solutions":
        return <BatteryCharging className="w-5 h-5 text-orange-600" />;
      case "garments":
        return <Scissors className="w-5 h-5 text-purple-600" />;
      default:
        return <Radio className="w-5 h-5 text-blue-600" />;
    }
  };

  const getBadgeVariant = (id: string) => {
    if (id === "telecom-services") return "cyan";
    if (id === "ev-conversion") return "ev";
    if (id === "ups-solutions") return "orange";
    if (id === "garments") return "purple";
    return "default";
  };

  const getAccentBorder = (id: string) => {
    if (id === "telecom-services") return "border-cyan-200 hover:border-cyan-400";
    if (id === "ev-conversion") return "border-emerald-200 hover:border-emerald-400";
    if (id === "ups-solutions") return "border-orange-200 hover:border-orange-400";
    if (id === "garments") return "border-purple-200 hover:border-purple-400";
    return "border-slate-200 hover:border-slate-400";
  };

  return (
    <section id="divisions" className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200 tech-grid-light">
      <Container size="xl">
        <SectionHeader
          pill="Our Business Operations"
          pillVariant="purple"
          title="Four Core Divisions, Unified Technical Quality"
          description="Next Power System operates across telecom infrastructure services, electric mobility conversions, uninterrupted power supply manufacturing, and precision tailored apparel."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {businessDivisions.map((division) => (
            <Card
              key={division.id}
              hoverEffect
              className={`flex flex-col h-full bg-white transition-all duration-300 ${getAccentBorder(division.id)}`}
            >
              <div className="p-2">
                <ImagePlaceholder
                  label={`${division.title} Showcase`}
                  sublabel="Division Media Placeholder"
                  aspectRatio="video"
                  className="rounded-lg"
                />
              </div>

              <CardHeader className="pt-4">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                    {getDivisionIcon(division.id)}
                  </div>
                  {division.badge && (
                    <Badge variant={getBadgeVariant(division.id)}>
                      {division.badge}
                    </Badge>
                  )}
                </div>
                <CardTitle className="text-lg text-slate-900 font-bold">{division.title}</CardTitle>
                <CardDescription className="line-clamp-3 text-slate-600 text-xs mt-1.5 leading-relaxed">
                  {division.shortDescription}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex-1">
                <div className="space-y-2 pt-2 border-t border-slate-100">
                  <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-slate-400">
                    Core Focus
                  </span>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {division.keyHighlights.slice(0, 3).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-slate-600 shrink-0 mt-0.5" />
                        <span className="line-clamp-1">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>

              <CardFooter className="bg-slate-50/80">
                <Link
                  href={division.href}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-600 hover:text-orange-700 transition-colors w-full justify-between group"
                >
                  <span>Explore Division</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
};
