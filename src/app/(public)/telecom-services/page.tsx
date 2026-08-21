"use client";

import React from "react";
import Link from "next/link";
import {
  telecomPageHeroData,
  telecomOverviewData,
  piuUnitsData,
  telecomServicesList,
  telecomWorkflowData,
  telecomCtaData,
} from "@/data/telecomData";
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
  Radio,
  Wrench,
  CheckCircle2,
  ShieldCheck,
  Clock,
  ArrowRight,
  Zap,
  Activity,
  Cpu,
  Package,
} from "lucide-react";

export default function TelecomServicesPage() {
  const getPiuCardStyle = (accent: string) => {
    switch (accent) {
      case "blue":
        return "border-blue-200/90 shadow-[0_4px_16px_-2px_rgba(37,99,235,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(37,99,235,0.25)] hover:border-blue-400";
      case "cyan":
        return "border-cyan-200/90 shadow-[0_4px_16px_-2px_rgba(6,182,212,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(6,182,212,0.25)] hover:border-cyan-400";
      case "emerald":
        return "border-emerald-200/90 shadow-[0_4px_16px_-2px_rgba(16,185,129,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(16,185,129,0.25)] hover:border-emerald-400";
      case "orange":
        return "border-orange-200/90 shadow-[0_4px_16px_-2px_rgba(249,115,22,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(249,115,22,0.25)] hover:border-orange-400";
      case "purple":
        return "border-purple-200/90 shadow-[0_4px_16px_-2px_rgba(124,58,237,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(124,58,237,0.25)] hover:border-purple-400";
      default:
        return "border-cyan-200/90 shadow-[0_4px_16px_-2px_rgba(6,182,212,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(6,182,212,0.25)] hover:border-cyan-400";
    }
  };

  const getPiuBadgeVariant = (accent: string) => {
    switch (accent) {
      case "blue":
        return "default";
      case "cyan":
        return "cyan";
      case "emerald":
        return "ev";
      case "orange":
        return "orange";
      case "purple":
        return "purple";
      default:
        return "cyan";
    }
  };

  const getServiceIcon = (index: number) => {
    switch (index % 4) {
      case 0:
        return <Wrench className="w-5 h-5 text-cyan-600 shrink-0 mt-0.5" />;
      case 1:
        return <Clock className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />;
      case 2:
        return <Activity className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />;
      case 3:
        return <ShieldCheck className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />;
      default:
        return <CheckCircle2 className="w-5 h-5 text-cyan-600 shrink-0 mt-0.5" />;
    }
  };

  return (
    <>
      {/* 1. TELECOM PAGE HERO */}
      <PageHero
        pill={telecomPageHeroData.eyebrow}
        pillVariant="cyan"
        title={telecomPageHeroData.title}
        description={telecomPageHeroData.description}
        breadcrumbs={[
          { label: "Solutions", href: "/#divisions" },
          { label: "Telecom Services" },
        ]}
      />

      {/* 2. TELECOM OVERVIEW SECTION */}
      <section className="py-16 sm:py-24 bg-white text-slate-900 border-b border-slate-200/90">
        <Container size="xl">
          <SectionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 space-y-4">
                <Badge variant="cyan" className="uppercase tracking-widest text-[10px]">
                  {telecomOverviewData.badge}
                </Badge>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
                  <WordReveal text={telecomOverviewData.title} />
                </h2>
                <p className="text-[#475569] text-sm sm:text-base leading-relaxed font-medium">
                  {telecomOverviewData.summary}
                </p>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <p className="text-[#475569] text-base sm:text-lg leading-relaxed font-normal">
                  {telecomOverviewData.description}
                </p>

                {/* 4 Compact Technical Indicators */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  {telecomOverviewData.indicators.map((ind, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-[#F8FAFC] rounded-xl border border-cyan-200/80 shadow-2xs"
                    >
                      <div className="text-[10px] font-mono font-bold text-cyan-700">
                        {ind.label}
                      </div>
                      <div className="text-xs font-bold text-[#0F172A] mt-1">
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

      {/* 3. TECHNICAL PANEL UNITS SECTION (PIU PANELS & MODULES) */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] text-slate-900 border-b border-slate-200/90 tech-grid-light">
        <Container size="xl" className="space-y-12">
          <SectionReveal>
            <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 border-b border-slate-200 pb-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="cyan" className="uppercase text-[10px]">
                    PIU MODULE CLASSIFICATION
                  </Badge>
                  <span className="text-xs font-mono text-cyan-700 bg-cyan-50 border border-cyan-200 px-2 py-0.5 rounded flex items-center gap-1">
                    <Radio className="w-3 h-3 text-cyan-600" />
                    Telecom Tower Power Management
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F172A] tracking-tight">
                  <WordReveal text="PIU (Power Interface Unit) Panels & Modules" />
                </h2>
                <p className="text-xs font-mono text-[#475569] mt-2">
                  Confirmed technical unit classifications supported by Next Power System engineers.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#F97316] hover:text-orange-700 transition-colors"
                >
                  <span>Request Panel Audit</span>
                  <ArrowRight className="w-4 h-4 text-[#F97316]" />
                </Link>
              </div>
            </div>

            {/* 5 PIU Cards */}
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6">
              {piuUnitsData.map((unit, idx) => (
                <StaggerItem key={unit.id} className="h-full">
                  <Card
                    className={`bg-white rounded-2xl p-6 border transition-all duration-300 flex flex-col justify-between h-full space-y-4 ${getPiuCardStyle(
                      unit.accent
                    )}`}
                  >
                    <CardHeader className="p-0 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-mono font-extrabold text-cyan-700 bg-cyan-50 border border-cyan-200 px-2.5 py-1 rounded">
                          0{idx + 1} — {unit.code}
                        </span>
                        <Badge variant={getPiuBadgeVariant(unit.accent)}>
                          PIU Module
                        </Badge>
                      </div>

                      <CardTitle className="text-lg font-bold text-[#0F172A]">
                        {unit.name}
                      </CardTitle>

                      <CardDescription className="text-xs text-[#475569] leading-relaxed font-normal">
                        {unit.description}
                      </CardDescription>
                    </CardHeader>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-mono text-slate-500">
                      <span>Supported Unit</span>
                      <span className="text-cyan-600 font-bold">Field Engineering →</span>
                    </div>
                  </Card>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </SectionReveal>
        </Container>
      </section>

      {/* 4. SERVICE OFFERINGS SECTION */}
      <section className="py-16 sm:py-24 bg-white text-slate-900 border-b border-slate-200/90">
        <Container size="xl" className="space-y-12">
          <SectionHeader
            pill="TECHNICAL SERVICES"
            pillVariant="cyan"
            title="Comprehensive Technical Service Capabilities"
            description="Proven field support services covering maintenance contracts, engineer diagnostics, panel audits, breakdown support, and spares."
            align="center"
          />

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
            {telecomServicesList.map((service, idx) => (
              <StaggerItem key={service.id} className="h-full">
                <Card className="bg-[#F8FAFC] border-cyan-200/80 hover:border-cyan-400 p-6 rounded-2xl shadow-[0_4px_16px_-2px_rgba(6,182,212,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(6,182,212,0.25)] transition-all duration-300 h-full flex flex-col justify-between group">
                  <div className="space-y-3">
                    <div className="p-3 bg-white rounded-xl border border-slate-200/90 w-fit shadow-2xs group-hover:scale-105 transition-transform">
                      {getServiceIcon(idx)}
                    </div>

                    <CardTitle className="text-base font-bold text-[#0F172A] leading-snug">
                      {service.name}
                    </CardTitle>

                    <CardDescription className="text-xs text-[#475569] leading-relaxed font-normal">
                      {service.description}
                    </CardDescription>
                  </div>

                  <div className="pt-3 border-t border-slate-200/70 flex items-center justify-between text-[11px] font-mono text-cyan-700">
                    <span>Field Service</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-600" />
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </Container>
      </section>

      {/* 5. TECHNICAL SERVICE WORKFLOW SECTION */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] text-slate-900 border-b border-slate-200/90 tech-grid-light">
        <Container size="xl" className="space-y-12">
          <SectionReveal>
            <SectionHeader
              pill="SERVICE WORKFLOW"
              pillVariant="cyan"
              title="Structured Service Execution Approach"
              description="How Next Power System field engineers approach technical assignments, maintenance audits, and site power restoration."
            />

            <div className="w-full h-1.5 bg-gradient-to-r from-cyan-500 via-blue-600 to-emerald-500 rounded-full hidden sm:block mb-8" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {telecomWorkflowData.map((step) => (
                <div
                  key={step.stepNumber}
                  className="p-5 bg-white rounded-2xl border border-cyan-200/90 shadow-[0_4px_16px_-2px_rgba(6,182,212,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(6,182,212,0.25)] hover:border-cyan-400 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="w-8 h-8 rounded-lg bg-cyan-50 border border-cyan-200 text-cyan-700 font-mono font-bold text-xs flex items-center justify-center">
                      0{step.stepNumber}
                    </div>

                    <h3 className="text-sm font-bold text-[#0F172A]">
                      {step.title}
                    </h3>

                    <p className="text-xs text-[#475569] leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  <div className="pt-3 mt-3 border-t border-slate-100 text-[10px] font-mono text-cyan-700 flex items-center justify-between">
                    <span>Workflow Step</span>
                    <Zap className="w-3 h-3 text-cyan-600" />
                  </div>
                </div>
              ))}
            </div>
          </SectionReveal>
        </Container>
      </section>

      {/* 6. VISUAL STORYTELLING & ENGINEERING SHOWCASE SECTION */}
      <section className="py-16 sm:py-24 bg-white text-slate-900 border-b border-slate-200/90">
        <Container size="xl">
          <SectionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="relative rounded-2xl bg-[#F8FAFC] p-3 border border-slate-200 shadow-xl overflow-hidden group">
                  <div className="w-full h-1.5 rounded-t-lg bg-gradient-to-r from-cyan-500 to-blue-600 mb-3" />
                  
                  <ImageReveal
                    src={telecomPageHeroData.image}
                    alt={telecomPageHeroData.imageAlt}
                    className="rounded-xl border border-slate-100 aspect-video object-cover"
                  />

                  <div className="mt-3 p-3 bg-white rounded-xl border border-slate-200/90 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-cyan-50 text-cyan-600 rounded-lg border border-cyan-200">
                        <Cpu className="w-5 h-5 shrink-0" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#0F172A]">
                          PIU Panel Maintenance & Audit
                        </div>
                        <div className="text-[10px] font-mono text-slate-500">
                          Field Engineering Verification
                        </div>
                      </div>
                    </div>
                    <Badge variant="cyan">On-Site Audit</Badge>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <Badge variant="cyan" className="uppercase tracking-widest text-[10px]">
                  ENGINEERING QUALITY STANDARDS
                </Badge>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
                  <WordReveal text="Dedicated Technical Focus for Tower Power Management" />
                </h2>

                <p className="text-[#475569] text-sm sm:text-base leading-relaxed font-normal">
                  Our trained technical teams specialize in maintaining Power Interface Units (PIU), diagnosing complex panel faults, conducting structured preventive maintenance routines, and supplying genuine replacement spares.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3 bg-[#F8FAFC] rounded-xl border border-cyan-200/80 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-[#0F172A]">Trained Engineers</div>
                      <div className="text-[11px] text-slate-500">Specialized technical diagnostics</div>
                    </div>
                  </div>

                  <div className="p-3 bg-[#F8FAFC] rounded-xl border border-cyan-200/80 flex items-start gap-2.5">
                    <Package className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-[#0F172A]">Spares Supply</div>
                      <div className="text-[11px] text-slate-500">Genuine replacement components</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SectionReveal>
        </Container>
      </section>

      {/* 7. TELECOM ENQUIRY CTA SECTION */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] text-slate-900 border-b border-slate-200/90 tech-grid-light relative overflow-hidden">
        <Container size="xl">
          <SectionReveal>
            <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-xl max-w-4xl mx-auto text-center space-y-6">
              <Badge variant="cyan" className="uppercase tracking-widest text-[10px] mx-auto">
                {telecomCtaData.eyebrow}
              </Badge>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
                <WordReveal text={telecomCtaData.title} />
              </h2>

              <p className="text-[#475569] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                {telecomCtaData.description}
              </p>

              <div className="pt-4 flex flex-wrap justify-center items-center gap-4">
                <Button href="/contact" variant="primary" size="lg">
                  {telecomCtaData.primaryButtonLabel}
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
                <Button href="/contact" variant="outline" size="lg">
                  {telecomCtaData.secondaryButtonLabel}
                </Button>
              </div>
            </div>
          </SectionReveal>
        </Container>
      </section>
    </>
  );
}
