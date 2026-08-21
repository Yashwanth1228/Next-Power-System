"use client";

import React from "react";
import Link from "next/link";
import {
  evPageHeroData,
  evOverviewData,
  evConceptSteps,
  evComponentsData,
  evSpecificationsList,
  evAdvantagesData,
  evCtaData,
  evData,
} from "@/data/evData";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { WordReveal } from "@/components/motion/WordReveal";
import { SectionReveal } from "@/components/motion/SectionReveal";
import { StaggerContainer } from "@/components/motion/StaggerContainer";
import { StaggerItem } from "@/components/motion/StaggerItem";
import { ImageReveal } from "@/components/motion/ImageReveal";
import {
  Zap,
  BatteryCharging,
  CheckCircle2,
  ArrowRight,
  ShieldAlert,
  RefreshCw,
  Leaf,
  Wrench,
  Cpu,
} from "lucide-react";

export default function EVConversionPage() {
  const getAdvantageIcon = (iconName: string) => {
    switch (iconName) {
      case "Zap":
        return <Zap className="w-5 h-5 text-emerald-600" />;
      case "RefreshCw":
        return <RefreshCw className="w-5 h-5 text-cyan-600" />;
      case "Leaf":
        return <Leaf className="w-5 h-5 text-emerald-600" />;
      case "Wrench":
        return <Wrench className="w-5 h-5 text-emerald-600" />;
      default:
        return <Zap className="w-5 h-5 text-emerald-600" />;
    }
  };

  return (
    <>
      {/* 1. EV PAGE HERO */}
      <PageHero
        pill={evPageHeroData.eyebrow}
        pillVariant="ev"
        title={evPageHeroData.title}
        description={evPageHeroData.description}
        breadcrumbs={[
          { label: "Solutions", href: "/#divisions" },
          { label: "EV Conversion" },
        ]}
      />

      {/* 2. WHAT IS EV CONVERSION? (OVERVIEW SECTION) */}
      <section className="py-16 sm:py-24 bg-white text-slate-900 border-b border-slate-200/90">
        <Container size="xl">
          <SectionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 space-y-4">
                <Badge variant="ev" className="uppercase tracking-widest text-[10px]">
                  {evOverviewData.badge}
                </Badge>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
                  <WordReveal text={evOverviewData.statement} />
                </h2>
                <p className="text-[#475569] text-sm sm:text-base leading-relaxed font-medium">
                  {evOverviewData.summary}
                </p>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <p className="text-[#475569] text-base sm:text-lg leading-relaxed font-normal">
                  {evOverviewData.description}
                </p>

                {/* Conceptual Flow Indicators */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  {evOverviewData.conceptFlow.map((step, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-[#F8FAFC] rounded-xl border border-emerald-200/80 shadow-2xs"
                    >
                      <div className="text-[10px] font-mono font-bold text-emerald-700">
                        {step.label}
                      </div>
                      <div className="text-xs font-bold text-[#0F172A] mt-1">
                        {step.sublabel}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SectionReveal>
        </Container>
      </section>

      {/* 3. CONCEPTUAL CONVERSION JOURNEY FRAMEWORK */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] text-slate-900 border-b border-slate-200/90 tech-grid-light">
        <Container size="xl" className="space-y-12">
          <SectionReveal>
            <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 border-b border-slate-200 pb-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="ev" className="uppercase text-[10px]">
                    CONVERSION PROCESS FRAMEWORK
                  </Badge>
                  <span className="text-xs font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded flex items-center gap-1">
                    <Zap className="w-3 h-3 text-emerald-600" />
                    Conceptual Stage Sequence
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F172A] tracking-tight">
                  <WordReveal text="Conceptual Conversion Journey Framework" />
                </h2>
                <p className="text-xs font-mono text-[#475569] mt-2">
                  Conceptual framework outlining how petrol two-wheelers are retrofitted into electric scooters.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#F97316] hover:text-orange-700 transition-colors"
                >
                  <span>Discuss Conversion</span>
                  <ArrowRight className="w-4 h-4 text-[#F97316]" />
                </Link>
              </div>
            </div>

            {/* Desktop Timeline Progress Bar */}
            <div className="w-full h-1.5 bg-gradient-to-r from-emerald-500 via-cyan-500 to-emerald-600 rounded-full hidden lg:block my-6" />

            {/* 6 Stage Cards */}
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
              {evConceptSteps.map((step) => (
                <StaggerItem key={step.stepNumber} className="h-full">
                  <Card className="bg-white rounded-2xl p-6 border border-emerald-200/90 shadow-[0_4px_16px_-2px_rgba(16,185,129,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(16,185,129,0.25)] hover:border-emerald-400 transition-all duration-300 h-full flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono font-bold text-xs flex items-center justify-center">
                          0{step.stepNumber}
                        </div>
                        <Badge variant="ev" className="text-[10px]">
                          Stage 0{step.stepNumber}
                        </Badge>
                      </div>

                      <CardTitle className="text-base font-bold text-[#0F172A]">
                        {step.title}
                      </CardTitle>

                      <CardDescription className="text-xs text-[#475569] leading-relaxed font-normal">
                        {step.description}
                      </CardDescription>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-emerald-700">
                      <span>Conversion Stage</span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    </div>
                  </Card>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </SectionReveal>
        </Container>
      </section>

      {/* 4. MOTOR & BATTERY SYSTEMS SECTION */}
      <section className="py-16 sm:py-24 bg-white text-slate-900 border-b border-slate-200/90">
        <Container size="xl" className="space-y-12">
          <SectionHeader
            pill="CORE COMPONENTS"
            pillVariant="ev"
            title="Electric Propulsion & Energy Storage"
            description="The core components integrated during conversion to replace the petrol internal combustion engine."
            align="center"
          />

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {evComponentsData.map((comp) => (
              <StaggerItem key={comp.id} className="h-full">
                <Card className="bg-[#F8FAFC] border-emerald-200/90 hover:border-emerald-400 p-8 rounded-3xl shadow-[0_4px_16px_-2px_rgba(16,185,129,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(16,185,129,0.25)] transition-all duration-300 h-full flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="p-3 bg-white rounded-2xl border border-slate-200/90 text-emerald-600 shadow-2xs">
                        {comp.iconName === "Zap" ? (
                          <Zap className="w-6 h-6" />
                        ) : (
                          <BatteryCharging className="w-6 h-6" />
                        )}
                      </div>
                      <Badge variant="ev" className="uppercase text-[10px]">
                        Core Powertrain
                      </Badge>
                    </div>

                    <div>
                      <h3 className="text-xl font-extrabold text-[#0F172A]">
                        {comp.title}
                      </h3>
                      <div className="text-xs font-mono font-medium text-emerald-700 mt-1">
                        {comp.subtitle}
                      </div>
                    </div>

                    <p className="text-sm text-[#475569] leading-relaxed">
                      {comp.description}
                    </p>

                    <div className="space-y-2.5 pt-2">
                      {comp.highlights.map((highlight, idx) => (
                        <div key={idx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="text-xs text-slate-700 leading-snug">
                            {highlight}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs font-mono text-emerald-700 font-bold">
                    <span>Electric Powertrain Integration</span>
                    <ArrowRight className="w-4 h-4 text-emerald-600" />
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      {/* 5. CONVERSION SPECIFICATIONS (CMS READY) */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] text-slate-900 border-b border-slate-200/90 tech-grid-light">
        <Container size="xl" className="space-y-10">
          <SectionReveal>
            <SectionHeader
              pill="TECHNICAL DATA SHEET"
              pillVariant="ev"
              title="Conversion Specifications & Technical Details"
              description="Official technical parameters will be updated upon client confirmation."
            />

            {/* CMS Status Notice Card */}
            <div className="p-5 bg-white rounded-2xl border border-emerald-200/90 shadow-[0_4px_16px_-2px_rgba(16,185,129,0.12)] flex items-start gap-3 mb-8">
              <ShieldAlert className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="text-xs font-mono font-bold text-[#0F172A] uppercase">
                  CMS Specification Notice
                </div>
                <p className="text-xs text-[#475569] leading-relaxed font-mono">
                  {evData.notice}
                </p>
              </div>
            </div>

            {/* 8 CMS-Ready Spec Fields Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {evSpecificationsList.map((spec, idx) => (
                <div
                  key={idx}
                  className="p-5 bg-white rounded-xl border border-slate-200/90 shadow-2xs space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-[#0F172A]">
                      {spec.label}
                    </span>
                    <Badge variant="outline" className="text-[9px] bg-slate-50 border-slate-200 text-slate-500">
                      CMS Pending
                    </Badge>
                  </div>
                  <div className="text-xs font-mono text-slate-500 pt-1 border-t border-slate-100">
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>
          </SectionReveal>
        </Container>
      </section>

      {/* 6. WHY CONSIDER EV RETROFITTING? */}
      <section className="py-16 sm:py-24 bg-white text-slate-900 border-b border-slate-200/90">
        <Container size="xl" className="space-y-12">
          <SectionHeader
            pill="RETROFIT ADVANTAGES"
            pillVariant="ev"
            title="Key Aspects of Scooter Retrofitting"
            description="Understanding the structural and operational characteristics of converting petrol two-wheelers."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {evAdvantagesData.map((adv, idx) => (
              <Card
                key={idx}
                className="bg-[#F8FAFC] border-emerald-200/80 hover:border-emerald-400 p-6 rounded-2xl shadow-[0_4px_16px_-2px_rgba(16,185,129,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(16,185,129,0.25)] transition-all duration-300 h-full flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="p-3 bg-white rounded-xl border border-slate-200/90 w-fit shadow-2xs">
                    {getAdvantageIcon(adv.icon)}
                  </div>

                  <CardTitle className="text-base font-bold text-[#0F172A]">
                    {adv.title}
                  </CardTitle>

                  <CardDescription className="text-xs text-[#475569] leading-relaxed font-normal">
                    {adv.description}
                  </CardDescription>
                </div>

                <div className="pt-3 border-t border-slate-200/70 text-[11px] font-mono text-emerald-700 flex items-center justify-between">
                  <span>Retrofit Aspect</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. VISUAL STORYTELLING & CONVERSION CONCEPT SHOWCASE */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] text-slate-900 border-b border-slate-200/90 tech-grid-light">
        <Container size="xl">
          <SectionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="relative rounded-2xl bg-white p-3 border border-slate-200 shadow-xl overflow-hidden group">
                  <div className="w-full h-1.5 rounded-t-lg bg-gradient-to-r from-emerald-500 to-cyan-500 mb-3" />
                  
                  <ImageReveal
                    src={evPageHeroData.image}
                    alt={evPageHeroData.imageAlt}
                    className="rounded-xl border border-slate-100 aspect-video object-cover"
                  />

                  <div className="mt-3 p-3 bg-[#F8FAFC] rounded-xl border border-slate-200/90 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg border border-emerald-200">
                        <Cpu className="w-5 h-5 shrink-0" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#0F172A]">
                          Electric Conversion Concept Showcase
                        </div>
                        <div className="text-[10px] font-mono text-slate-500">
                          Powertrain Retrofit Concept
                        </div>
                      </div>
                    </div>
                    <Badge variant="ev">Retrofit Concept</Badge>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <Badge variant="ev" className="uppercase tracking-widest text-[10px]">
                  RETROFIT ENGINEERING CONCEPT
                </Badge>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
                  <WordReveal text="Transitioning Traditional Two-Wheelers to Clean Mobility" />
                </h2>

                <p className="text-[#475569] text-sm sm:text-base leading-relaxed font-normal">
                  By integrating electric propulsion and energy storage components onto existing petrol scooter frames, Next Power System offers a structural path toward electric two-wheeler mobility.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3 bg-white rounded-xl border border-emerald-200/80 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-[#0F172A]">Chassis Fitment</div>
                      <div className="text-[11px] text-slate-500">Engineered mounting setup</div>
                    </div>
                  </div>

                  <div className="p-3 bg-white rounded-xl border border-emerald-200/80 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-[#0F172A]">Clean Powertrain</div>
                      <div className="text-[11px] text-slate-500">Electric motor & battery pack</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SectionReveal>
        </Container>
      </section>

      {/* 8. EV CONVERSION ENQUIRY CTA SECTION */}
      <section className="py-16 sm:py-24 bg-white text-slate-900 border-b border-slate-200/90 relative overflow-hidden">
        <Container size="xl">
          <SectionReveal>
            <div className="bg-[#F8FAFC] rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-xl max-w-4xl mx-auto text-center space-y-6">
              <Badge variant="ev" className="uppercase tracking-widest text-[10px] mx-auto">
                {evCtaData.eyebrow}
              </Badge>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
                <WordReveal text={evCtaData.title} />
              </h2>

              <p className="text-[#475569] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                {evCtaData.description}
              </p>

              <div className="pt-4 flex flex-wrap justify-center items-center gap-4">
                <Button href="/contact" variant="primary" size="lg">
                  {evCtaData.primaryButtonLabel}
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
                <Button href="/contact" variant="outline" size="lg">
                  {evCtaData.secondaryButtonLabel}
                </Button>
              </div>
            </div>
          </SectionReveal>
        </Container>
      </section>
    </>
  );
}
