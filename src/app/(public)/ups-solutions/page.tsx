"use client";

import React from "react";
import {
  upsPageHeroData,
  upsOverviewData,
  upsManufacturingData,
  upsCategoryItems,
  upsSpecificationsList,
  upsProtectionConcepts,
  upsCtaData,
  upsData,
} from "@/data/upsData";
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
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ShieldAlert,
  Wrench,
  Cpu,
  Package,
} from "lucide-react";

export default function UPSSolutionsPage() {
  const getConceptIcon = (iconName: string) => {
    switch (iconName) {
      case "Zap":
        return <Zap className="w-5 h-5 text-orange-600" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-5 h-5 text-cyan-600" />;
      case "BatteryCharging":
        return <BatteryCharging className="w-5 h-5 text-amber-600" />;
      case "CheckCircle2":
        return <CheckCircle2 className="w-5 h-5 text-orange-600" />;
      default:
        return <Zap className="w-5 h-5 text-orange-600" />;
    }
  };

  return (
    <>
      {/* 1. UPS PAGE HERO */}
      <PageHero
        pill={upsPageHeroData.eyebrow}
        pillVariant="orange"
        title={upsPageHeroData.title}
        description={upsPageHeroData.description}
        breadcrumbs={[
          { label: "Solutions", href: "/#divisions" },
          { label: "UPS Solutions" },
        ]}
      />

      {/* 2. POWER PROTECTION & BACKUP (OVERVIEW SECTION) */}
      <section className="py-16 sm:py-24 bg-white text-slate-900 border-b border-slate-200/90">
        <Container size="xl">
          <SectionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 space-y-4">
                <Badge variant="orange" className="uppercase tracking-widest text-[10px]">
                  {upsOverviewData.badge}
                </Badge>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
                  <WordReveal text={upsOverviewData.statement} />
                </h2>
                <p className="text-[#475569] text-sm sm:text-base leading-relaxed font-medium">
                  {upsOverviewData.summary}
                </p>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <p className="text-[#475569] text-base sm:text-lg leading-relaxed font-normal">
                  {upsOverviewData.description}
                </p>

                {/* 2 Confirmed Scope Indicators */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {upsOverviewData.scopeIndicators.map((ind, idx) => (
                    <div
                      key={idx}
                      className="p-4 bg-[#F8FAFC] rounded-xl border border-orange-200/80 shadow-2xs space-y-1"
                    >
                      <div className="text-[10px] font-mono font-bold text-orange-700 uppercase">
                        {ind.label}
                      </div>
                      <div className="text-sm font-bold text-[#0F172A]">
                        {ind.sublabel}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SectionReveal>
        </Container>
      </section>

      {/* 3. UPS MANUFACTURING DIVISION SECTION */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] text-slate-900 border-b border-slate-200/90 tech-grid-light">
        <Container size="xl">
          <SectionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="relative rounded-2xl bg-white p-3 border border-slate-200 shadow-xl overflow-hidden group">
                  <div className="w-full h-1.5 rounded-t-lg bg-gradient-to-r from-orange-500 to-amber-500 mb-3" />
                  
                  <ImageReveal
                    src={upsPageHeroData.image}
                    alt={upsPageHeroData.imageAlt}
                    className="rounded-xl border border-slate-100 aspect-video object-cover"
                  />

                  <div className="mt-3 p-3 bg-[#F8FAFC] rounded-xl border border-slate-200/90 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-orange-50 text-orange-600 rounded-lg border border-orange-200">
                        <Wrench className="w-5 h-5 shrink-0" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#0F172A]">
                          In-House UPS Assembly & Integration
                        </div>
                        <div className="text-[10px] font-mono text-slate-500">
                          Power Electronics Build Process
                        </div>
                      </div>
                    </div>
                    <Badge variant="orange">Assembly Division</Badge>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <Badge variant="orange" className="uppercase tracking-widest text-[10px]">
                  {upsManufacturingData.badge}
                </Badge>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
                  <WordReveal text={upsManufacturingData.title} />
                </h2>

                <p className="text-[#475569] text-sm sm:text-base leading-relaxed font-normal">
                  {upsManufacturingData.description}
                </p>

                <div className="space-y-3 pt-2">
                  {upsManufacturingData.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                      <span className="text-sm text-slate-700 leading-snug">
                        {highlight}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SectionReveal>
        </Container>
      </section>

      {/* 4. COMMERCIAL UPS SALES & SOLUTIONS (CMS READY) */}
      <section className="py-16 sm:py-24 bg-white text-slate-900 border-b border-slate-200/90">
        <Container size="xl" className="space-y-12">
          <SectionHeader
            pill="UPS SALES & SUPPLY"
            pillVariant="orange"
            title="Commercial UPS Offerings & Solutions"
            description="Next Power System supplies UPS systems tailored to client operational requirements."
            align="center"
          />

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            {upsCategoryItems.map((item) => (
              <StaggerItem key={item.id} className="h-full">
                <Card className="bg-[#F8FAFC] border-orange-200/90 hover:border-orange-400 p-6 rounded-2xl shadow-[0_4px_16px_-2px_rgba(249,115,22,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(249,115,22,0.25)] transition-all duration-300 h-full flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Badge variant="orange" className="text-[10px]">
                        {item.categoryPlaceholder}
                      </Badge>
                      <Package className="w-5 h-5 text-orange-600" />
                    </div>

                    <CardTitle className="text-lg font-bold text-[#0F172A]">
                      {item.name}
                    </CardTitle>

                    <CardDescription className="text-xs text-[#475569] leading-relaxed font-normal">
                      {item.description}
                    </CardDescription>

                    <div className="p-3 bg-white rounded-xl border border-slate-200/80 text-[11px] font-mono text-slate-500">
                      {item.specNotice}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-200/70 flex items-center justify-between text-xs font-mono text-orange-700 font-bold">
                    <span>Direct Commercial Supply</span>
                    <ArrowRight className="w-4 h-4 text-orange-600" />
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      {/* 5. TECHNICAL SPECIFICATIONS DATA SHEET (CMS READY) */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] text-slate-900 border-b border-slate-200/90 tech-grid-light">
        <Container size="xl" className="space-y-10">
          <SectionReveal>
            <SectionHeader
              pill="TECHNICAL DATA SHEET"
              pillVariant="orange"
              title="Technical Specifications & Datasheet Structure"
              description="Official UPS model specifications, ratings, and datasheets will be updated upon client confirmation."
            />

            {/* CMS Status Notice Card */}
            <div className="p-5 bg-white rounded-2xl border border-orange-200/90 shadow-[0_4px_16px_-2px_rgba(249,115,22,0.12)] flex items-start gap-3 mb-8">
              <ShieldAlert className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="text-xs font-mono font-bold text-[#0F172A] uppercase">
                  CMS Specification Notice
                </div>
                <p className="text-xs text-[#475569] leading-relaxed font-mono">
                  {upsData.placeholdersNotice}
                </p>
              </div>
            </div>

            {/* 8 CMS-Ready Spec Fields Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {upsSpecificationsList.map((spec, idx) => (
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

      {/* 6. ROLE OF UNINTERRUPTED POWER PROTECTION (WHY UPS?) */}
      <section className="py-16 sm:py-24 bg-white text-slate-900 border-b border-slate-200/90">
        <Container size="xl" className="space-y-12">
          <SectionHeader
            pill="POWER PROTECTION CONCEPTS"
            pillVariant="orange"
            title="Core Aspects of Uninterrupted Power Backup"
            description="Understanding the essential functions of Uninterrupted Power Supply (UPS) systems in maintaining electrical continuity."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {upsProtectionConcepts.map((concept, idx) => (
              <Card
                key={idx}
                className="bg-[#F8FAFC] border-orange-200/80 hover:border-orange-400 p-6 rounded-2xl shadow-[0_4px_16px_-2px_rgba(249,115,22,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(249,115,22,0.25)] transition-all duration-300 h-full flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="p-3 bg-white rounded-xl border border-slate-200/90 w-fit shadow-2xs">
                    {getConceptIcon(concept.icon)}
                  </div>

                  <CardTitle className="text-base font-bold text-[#0F172A]">
                    {concept.title}
                  </CardTitle>

                  <CardDescription className="text-xs text-[#475569] leading-relaxed font-normal">
                    {concept.description}
                  </CardDescription>
                </div>

                <div className="pt-3 border-t border-slate-200/70 text-[11px] font-mono text-orange-700 flex items-center justify-between">
                  <span>Power Backup Concept</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-orange-600" />
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. VISUAL STORYTELLING & ENGINEERING SHOWCASE */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] text-slate-900 border-b border-slate-200/90 tech-grid-light">
        <Container size="xl">
          <SectionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="relative rounded-2xl bg-white p-3 border border-slate-200 shadow-xl overflow-hidden group">
                  <div className="w-full h-1.5 rounded-t-lg bg-gradient-to-r from-orange-500 via-amber-500 to-cyan-500 mb-3" />
                  
                  <ImageReveal
                    src={upsPageHeroData.image}
                    alt={upsPageHeroData.imageAlt}
                    className="rounded-xl border border-slate-100 aspect-video object-cover"
                  />

                  <div className="mt-3 p-3 bg-[#F8FAFC] rounded-xl border border-slate-200/90 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-orange-50 text-orange-600 rounded-lg border border-orange-200">
                        <Cpu className="w-5 h-5 shrink-0" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#0F172A]">
                          UPS Equipment Showcase
                        </div>
                        <div className="text-[10px] font-mono text-slate-500">
                          Power Infrastructure Systems
                        </div>
                      </div>
                    </div>
                    <Badge variant="orange">Power Backup</Badge>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <Badge variant="orange" className="uppercase tracking-widest text-[10px]">
                  POWER CONTINUITY ENGINEERING
                </Badge>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
                  <WordReveal text="Building & Supplying UPS Systems for Client Requirements" />
                </h2>

                <p className="text-[#475569] text-sm sm:text-base leading-relaxed font-normal">
                  Next Power System provides custom-built UPS systems and commercial power backup solutions designed to maintain electrical continuity across critical installations.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3 bg-white rounded-xl border border-orange-200/80 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-[#0F172A]">UPS Manufacturing</div>
                      <div className="text-[11px] text-slate-500">In-house system assembly</div>
                    </div>
                  </div>

                  <div className="p-3 bg-white rounded-xl border border-orange-200/80 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-[#0F172A]">Commercial Supply</div>
                      <div className="text-[11px] text-slate-500">Direct sales & equipment supply</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SectionReveal>
        </Container>
      </section>

      {/* 8. UPS ENQUIRY CTA SECTION */}
      <section className="py-16 sm:py-24 bg-white text-slate-900 border-b border-slate-200/90 relative overflow-hidden">
        <Container size="xl">
          <SectionReveal>
            <div className="bg-[#F8FAFC] rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-xl max-w-4xl mx-auto text-center space-y-6">
              <Badge variant="orange" className="uppercase tracking-widest text-[10px] mx-auto">
                {upsCtaData.eyebrow}
              </Badge>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
                <WordReveal text={upsCtaData.title} />
              </h2>

              <p className="text-[#475569] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                {upsCtaData.description}
              </p>

              <div className="pt-4 flex flex-wrap justify-center items-center gap-4">
                <Button href="/contact" variant="primary" size="lg">
                  {upsCtaData.primaryButtonLabel}
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
                <Button href="/contact" variant="outline" size="lg">
                  {upsCtaData.secondaryButtonLabel}
                </Button>
              </div>
            </div>
          </SectionReveal>
        </Container>
      </section>
    </>
  );
}
