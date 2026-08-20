"use client";

import React from "react";
import Link from "next/link";
import { companyData } from "@/data/companyData";
import { businessDivisions } from "@/data/divisionsData";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { WordReveal } from "@/components/motion/WordReveal";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { StaggerContainer } from "@/components/motion/StaggerContainer";
import { StaggerItem } from "@/components/motion/StaggerItem";
import { ImageReveal } from "@/components/motion/ImageReveal";
import {
  UserCheck,
  ShieldCheck,
  Target,
  Compass,
  Radio,
  Zap,
  BatteryCharging,
  Scissors,
  ArrowRight,
  Wrench,
  Clock,
  Layers,
  Users,
  CheckCircle2,
} from "lucide-react";

export default function AboutPage() {
  const getDivisionIcon = (accent: string) => {
    switch (accent) {
      case "telecom":
        return <Radio className="w-4 h-4 text-[#06B6D4]" />;
      case "ev":
        return <Zap className="w-4 h-4 text-[#10B981]" />;
      case "ups":
        return <BatteryCharging className="w-4 h-4 text-[#F97316]" />;
      case "garments":
        return <Scissors className="w-4 h-4 text-[#7C3AED]" />;
      default:
        return <ShieldCheck className="w-4 h-4 text-[#F97316]" />;
    }
  };

  const getCardShadowClass = (accent: string) => {
    switch (accent) {
      case "telecom":
        return "border-cyan-200/90 shadow-[0_4px_16px_-2px_rgba(6,182,212,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(6,182,212,0.25)] hover:border-cyan-400";
      case "ev":
        return "border-emerald-200/90 shadow-[0_4px_16px_-2px_rgba(16,185,129,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(16,185,129,0.25)] hover:border-emerald-400";
      case "ups":
        return "border-orange-200/90 shadow-[0_4px_16px_-2px_rgba(249,115,22,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(249,115,22,0.25)] hover:border-orange-400";
      case "garments":
        return "border-purple-200/90 shadow-[0_4px_16px_-2px_rgba(124,58,237,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(124,58,237,0.25)] hover:border-purple-400";
      default:
        return "border-slate-200 shadow-sm hover:shadow-md";
    }
  };

  const philosophyPillars = [
    {
      icon: Wrench,
      title: "Technical Approach",
      description: "Structured diagnostic methods, panel audits, and component-level inspection procedures across all technical assignments.",
      accentClass: "text-cyan-600 bg-cyan-50 border-cyan-200",
      cardShadowClass: "border-cyan-200/90 shadow-[0_4px_16px_-2px_rgba(6,182,212,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(6,182,212,0.25)] hover:border-cyan-400",
    },
    {
      icon: Clock,
      title: "Service Focus",
      description: "Commitment to scheduled preventive maintenance, rapid breakdown response, and minimizing operational downtime.",
      accentClass: "text-orange-600 bg-orange-50 border-orange-200",
      cardShadowClass: "border-orange-200/90 shadow-[0_4px_16px_-2px_rgba(249,115,22,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(249,115,22,0.25)] hover:border-orange-400",
    },
    {
      icon: Layers,
      title: "Multi-Domain Capability",
      description: "Diverse business divisions offering comprehensive capabilities across telecom PIU, electric mobility, UPS systems, and garments.",
      accentClass: "text-purple-600 bg-purple-50 border-purple-200",
      cardShadowClass: "border-purple-200/90 shadow-[0_4px_16px_-2px_rgba(124,58,237,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(124,58,237,0.25)] hover:border-purple-400",
    },
    {
      icon: Users,
      title: "Customer-Centric Support",
      description: "Direct engagement with client teams, operational guidance, transparent documentation, and post-service backup.",
      accentClass: "text-emerald-600 bg-emerald-50 border-emerald-200",
      cardShadowClass: "border-emerald-200/90 shadow-[0_4px_16px_-2px_rgba(16,185,129,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(16,185,129,0.25)] hover:border-emerald-400",
    },
  ];

  return (
    <>
      {/* ABOUT PAGE HERO */}
      <PageHero
        pill="ABOUT NEXT POWER SYSTEM"
        pillVariant="purple"
        title="Built Across Technology, Mobility & Power"
        description="Next Power System operates under the leadership of Founder & Proprietor Dhanraj R.N., delivering technical solutions and specialized offerings across four core business sectors."
        breadcrumbs={[{ label: "About Us" }]}
      />

      {/* 1. FOUNDER / LEADERSHIP SECTION (REAL DHANRAJ R.N. PHOTOGRAPH) */}
      <section className="py-16 sm:py-24 bg-white text-slate-900 border-b border-slate-200/90">
        <Container size="xl">
          <SectionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5">
                <div className="relative rounded-2xl bg-[#F8FAFC] p-3 border border-slate-200 shadow-xl overflow-hidden group">
                  <div className="w-full h-1.5 rounded-t-lg bg-gradient-to-r from-purple-600 via-orange-500 to-amber-500 mb-3" />
                  
                  {/* REAL PHOTOGRAPH OF DHANRAJ R.N. */}
                  <ImageReveal
                    src="/images/dhanraj-leadership.jpg"
                    alt={`${companyData.owner.name} - ${companyData.owner.title} of Next Power System`}
                    className="rounded-xl border border-slate-100 aspect-[3/4]"
                  />

                  <div className="mt-3 p-3 bg-white rounded-xl border border-slate-200/90 flex items-center gap-3">
                    <div className="p-2 bg-orange-50 text-orange-600 rounded-lg border border-orange-200">
                      <UserCheck className="w-5 h-5 shrink-0" />
                    </div>
                    <div>
                      <div className="text-base font-bold text-[#0F172A]">
                        {companyData.owner.name}
                      </div>
                      <div className="text-xs font-mono font-medium text-slate-500">
                        {companyData.owner.title}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <Badge variant="purple" className="uppercase tracking-widest text-[10px]">
                  ENTERPRISE LEADERSHIP Spotlight
                </Badge>
                
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
                  <WordReveal text={`Leadership & Strategic Direction under ${companyData.owner.name}`} />
                </h2>

                <p className="text-[#475569] text-base sm:text-lg leading-relaxed font-normal">
                  Next Power System is headed by <strong className="text-[#0F172A] font-semibold">{companyData.owner.name}</strong> ({companyData.owner.title}), directing operational standards, technical quality control, and client relationships across telecom field services, electric mobility retrofits, power backup manufacturing, and tailored garments.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700 leading-snug">
                      Overseeing field engineering protocols and technical service delivery.
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700 leading-snug">
                      Directing commercial UPS supply and custom electric scooter conversion projects.
                    </span>
                  </div>
                </div>

                <div className="p-4 bg-[#F8FAFC] rounded-xl border border-slate-200/90 text-xs text-slate-600 font-mono leading-relaxed space-y-1.5 shadow-2xs">
                  <div className="flex items-center gap-1.5 font-bold text-[#0F172A]">
                    <ShieldCheck className="w-4 h-4 text-orange-600" />
                    <span>CMS Leadership Record Notice</span>
                  </div>
                  <p>
                    Detailed background information, milestone dates, and official credentials for {companyData.owner.name} will be updated upon official client documentation.
                  </p>
                </div>
              </div>
            </div>
          </SectionReveal>
        </Container>
      </section>

      {/* 2. FOUR BUSINESS DIVISIONS SHOWCASE */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] text-slate-900 border-b border-slate-200/90 tech-grid-light">
        <Container size="xl">
          <SectionHeader
            pill="OUR DIVISIONS"
            pillVariant="orange"
            title="Four Focused Business Divisions"
            description="Explore our specialized capabilities across telecom infrastructure, clean electric mobility, power backup solutions, and tailored apparel."
            align="center"
          />

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
            {businessDivisions.map((div) => (
              <StaggerItem key={div.id} className="h-full">
                <div className={`bg-white rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between h-full space-y-4 group ${getCardShadowClass(div.accent)}`}>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-extrabold uppercase text-slate-400">
                        {div.numberTag}
                      </span>
                      <div className="p-2 bg-[#F8FAFC] rounded-xl border border-slate-200 shadow-2xs">
                        {getDivisionIcon(div.accent)}
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-[#0F172A] group-hover:text-slate-900 transition-colors">
                      {div.title}
                    </h3>

                    <p className="text-xs text-[#475569] leading-relaxed line-clamp-4">
                      {div.shortDescription}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-200/80">
                    <Link
                      href={div.href}
                      className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[#F97316] hover:text-orange-700 transition-colors group/link"
                    >
                      <span>Explore Division</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#F97316] group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      {/* 3. COMPANY APPROACH / PHILOSOPHY SECTION */}
      <section className="py-16 sm:py-24 bg-white text-slate-900 border-b border-slate-200/90">
        <Container size="xl">
          <SectionReveal>
            <SectionHeader
              pill="OPERATIONAL PHILOSOPHY"
              pillVariant="orange"
              title="Guided by Technical Precision & Service Focus"
              description="Our operational framework relies on structured technical processes, transparent communication, and client commitment."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {philosophyPillars.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <Card
                    key={idx}
                    className={`bg-white text-slate-900 transition-all duration-300 ${pillar.cardShadowClass}`}
                  >
                    <CardHeader className="p-6">
                      <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-4 ${pillar.accentClass}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <CardTitle className="text-[#0F172A] text-lg font-bold">
                        {pillar.title}
                      </CardTitle>
                      <CardDescription className="text-[#475569] text-xs mt-2 leading-relaxed">
                        {pillar.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                );
              })}
            </div>
          </SectionReveal>
        </Container>
      </section>

      {/* 4. VISION & MISSION SECTION */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] text-slate-900 border-b border-slate-200/90 tech-grid-light">
        <Container size="xl">
          <SectionReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="p-7 bg-white border-orange-200/90 shadow-[0_4px_16px_-2px_rgba(249,115,22,0.12)]">
                <div className="w-12 h-12 rounded-xl bg-orange-50 border border-orange-200 text-orange-600 flex items-center justify-center mb-5">
                  <Target className="w-6 h-6" />
                </div>
                <CardTitle className="text-xl font-extrabold text-[#0F172A]">
                  Corporate Vision
                </CardTitle>
                <CardDescription className="text-sm text-[#475569] mt-3 leading-relaxed">
                  To deliver technical services and reliable product solutions centered on customer satisfaction, timely execution, and long-term operational support across all our business pillars.
                </CardDescription>
                <div className="mt-4 pt-3 border-t border-slate-200/70 text-[11px] font-mono text-slate-400">
                  Client CMS Status: Confirmed Core Statement
                </div>
              </Card>

              <Card className="p-7 bg-white border-purple-200/90 shadow-[0_4px_16px_-2px_rgba(124,58,237,0.12)]">
                <div className="w-12 h-12 rounded-xl bg-purple-50 border border-purple-200 text-purple-600 flex items-center justify-center mb-5">
                  <Compass className="w-6 h-6" />
                </div>
                <CardTitle className="text-xl font-extrabold text-[#0F172A]">
                  Corporate Mission
                </CardTitle>
                <CardDescription className="text-sm text-[#475569] mt-3 leading-relaxed">
                  Providing specialized technical maintenance, trained field engineering support, and high-quality product offerings tailored directly to client operational requirements.
                </CardDescription>
                <div className="mt-4 pt-3 border-t border-slate-200/70 text-[11px] font-mono text-slate-400">
                  Client CMS Status: Confirmed Core Statement
                </div>
              </Card>
            </div>
          </SectionReveal>
        </Container>
      </section>

      {/* 5. FINAL ABOUT CTA */}
      <section className="py-16 sm:py-24 bg-white text-slate-900 border-b border-slate-200/90 relative overflow-hidden">
        <Container size="xl">
          <SectionReveal>
            <div className="bg-[#F8FAFC] rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-xl max-w-4xl mx-auto text-center space-y-6">
              <Badge variant="orange" className="uppercase tracking-widest text-[10px] mx-auto">
                CONNECT WITH OUR TEAM
              </Badge>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
                <WordReveal text="Let's Discuss Your Requirement" />
              </h2>

              <p className="text-[#475569] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                Connect with Next Power System to explore telecom field services, EV retrofits, UPS power systems, or tailored garments.
              </p>

              <div className="pt-4 flex flex-wrap justify-center items-center gap-4">
                <Button href="/contact" variant="primary" size="lg">
                  Get in Touch
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
                <Button href="/#divisions" variant="outline" size="lg">
                  Explore Business Divisions
                </Button>
              </div>
            </div>
          </SectionReveal>
        </Container>
      </section>
    </>
  );
}
