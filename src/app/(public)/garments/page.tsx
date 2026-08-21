"use client";

import React from "react";
import Link from "next/link";
import {
  garmentsPageHeroData,
  garmentsOverviewData,
  garmentCollectionItems,
  garmentJourneySteps,
  garmentsCraftsmanshipData,
  garmentsCtaData,
  garmentsData,
} from "@/data/garmentsData";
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
  Scissors,
  CheckCircle2,
  ArrowRight,
  ShieldAlert,
  Shirt,
  ShoppingBag,
} from "lucide-react";

export default function GarmentsPage() {
  return (
    <>
      {/* 1. GARMENTS PAGE HERO */}
      <PageHero
        pill={garmentsPageHeroData.eyebrow}
        pillVariant="purple"
        title={garmentsPageHeroData.title}
        description={garmentsPageHeroData.description}
        breadcrumbs={[
          { label: "Solutions", href: "/#divisions" },
          { label: "Tailored Garments" },
        ]}
      />

      {/* 2. TAILORED APPAREL OVERVIEW */}
      <section className="py-16 sm:py-24 bg-white text-slate-900 border-b border-slate-200/90">
        <Container size="xl">
          <SectionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 space-y-4">
                <Badge variant="purple" className="uppercase tracking-widest text-[10px]">
                  {garmentsOverviewData.badge}
                </Badge>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
                  <WordReveal text={garmentsOverviewData.statement} />
                </h2>
                <p className="text-[#475569] text-sm sm:text-base leading-relaxed font-medium">
                  {garmentsOverviewData.summary}
                </p>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <p className="text-[#475569] text-base sm:text-lg leading-relaxed font-normal">
                  {garmentsOverviewData.description}
                </p>

                {/* 3 Visual Stage Indicators */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  {garmentsOverviewData.indicators.map((ind, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 bg-[#F8FAFC] rounded-xl border border-purple-200/80 shadow-2xs space-y-1"
                    >
                      <div className="text-[10px] font-mono font-bold text-purple-700 uppercase">
                        {ind.label}
                      </div>
                      <div className="text-xs font-bold text-[#0F172A]">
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

      {/* 3. GARMENTS COLLECTION SHOWCASE (CMS READY) */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] text-slate-900 border-b border-slate-200/90 tech-grid-light">
        <Container size="xl" className="space-y-12">
          <SectionReveal>
            <SectionHeader
              pill="APPAREL COLLECTION"
              pillVariant="purple"
              title="Garments Collection Showcase"
              description="Tailored apparel product entries available for custom client orders."
            />

            {/* CMS Status Notice Card */}
            <div className="p-5 bg-white rounded-2xl border border-purple-200/90 shadow-[0_4px_16px_-2px_rgba(124,58,237,0.12)] flex items-start gap-3 mb-8">
              <ShieldAlert className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="text-xs font-mono font-bold text-[#0F172A] uppercase">
                  CMS Catalog Notice
                </div>
                <p className="text-xs text-[#475569] leading-relaxed font-mono">
                  {garmentsData.notice}
                </p>
              </div>
            </div>

            {/* 3 Collection Shell Cards */}
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
              {garmentCollectionItems.map((item) => (
                <StaggerItem key={item.id} className="h-full">
                  <Card className="bg-white border-purple-200/90 hover:border-purple-400 p-6 rounded-2xl shadow-[0_4px_16px_-2px_rgba(124,58,237,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(124,58,237,0.25)] transition-all duration-300 h-full flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Badge variant="purple" className="text-[10px]">
                          {item.categoryPlaceholder}
                        </Badge>
                        <ShoppingBag className="w-5 h-5 text-purple-600" />
                      </div>

                      <CardTitle className="text-lg font-bold text-[#0F172A]">
                        {item.title}
                      </CardTitle>

                      <CardDescription className="text-xs text-[#475569] leading-relaxed font-normal">
                        {item.description}
                      </CardDescription>

                      <div className="p-3 bg-[#F8FAFC] rounded-xl border border-slate-200/80 text-[11px] font-mono text-slate-500">
                        Catalog details to be updated upon client confirmation.
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-mono text-purple-700 font-bold">
                      <span>Tailored Apparel Order</span>
                      <ArrowRight className="w-4 h-4 text-purple-600" />
                    </div>
                  </Card>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </SectionReveal>
        </Container>
      </section>

      {/* 4. CONCEPTUAL GARMENT CREATION JOURNEY */}
      <section className="py-16 sm:py-24 bg-white text-slate-900 border-b border-slate-200/90">
        <Container size="xl" className="space-y-12">
          <SectionReveal>
            <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 border-b border-slate-200 pb-6">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge variant="purple" className="uppercase text-[10px]">
                    TAILORING FRAMEWORK
                  </Badge>
                  <span className="text-xs font-mono text-purple-700 bg-purple-50 border border-purple-200 px-2 py-0.5 rounded flex items-center gap-1">
                    <Scissors className="w-3 h-3 text-purple-600" />
                    Garment Creation Sequence
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F172A] tracking-tight">
                  <WordReveal text="Conceptual Garment Journey Framework" />
                </h2>
                <p className="text-xs font-mono text-[#475569] mt-2">
                  Conceptual stages illustrating how tailored clothing is prepared and completed.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#F97316] hover:text-orange-700 transition-colors"
                >
                  <span>Discuss Order</span>
                  <ArrowRight className="w-4 h-4 text-[#F97316]" />
                </Link>
              </div>
            </div>

            {/* Desktop Progress Bar */}
            <div className="w-full h-1.5 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 rounded-full hidden lg:block my-6" />

            {/* 5 Journey Cards */}
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-2">
              {garmentJourneySteps.map((step) => (
                <StaggerItem key={step.stepNumber} className="h-full">
                  <Card className="bg-[#F8FAFC] rounded-2xl p-5 border border-purple-200/90 shadow-[0_4px_16px_-2px_rgba(124,58,237,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(124,58,237,0.25)] hover:border-purple-400 transition-all duration-300 h-full flex flex-col justify-between space-y-3">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="w-7 h-7 rounded-lg bg-purple-50 border border-purple-200 text-purple-700 font-mono font-bold text-xs flex items-center justify-center">
                          0{step.stepNumber}
                        </div>
                        <Badge variant="purple" className="text-[9px]">
                          Stage 0{step.stepNumber}
                        </Badge>
                      </div>

                      <CardTitle className="text-sm font-bold text-[#0F172A]">
                        {step.title}
                      </CardTitle>

                      <CardDescription className="text-[11px] text-[#475569] leading-relaxed font-normal">
                        {step.description}
                      </CardDescription>
                    </div>

                    <div className="pt-2 border-t border-slate-200/70 flex items-center justify-between text-[10px] font-mono text-purple-700">
                      <span>Garment Stage</span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-purple-600" />
                    </div>
                  </Card>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </SectionReveal>
        </Container>
      </section>

      {/* 5. VISUAL STORYTELLING & GARMENT CRAFTSMANSHIP */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] text-slate-900 border-b border-slate-200/90 tech-grid-light">
        <Container size="xl">
          <SectionReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="relative rounded-2xl bg-white p-3 border border-slate-200 shadow-xl overflow-hidden group">
                  <div className="w-full h-1.5 rounded-t-lg bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 mb-3" />
                  
                  <ImageReveal
                    src={garmentsPageHeroData.image}
                    alt={garmentsPageHeroData.imageAlt}
                    className="rounded-xl border border-slate-100 aspect-video object-cover"
                  />

                  <div className="mt-3 p-3 bg-[#F8FAFC] rounded-xl border border-slate-200/90 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-purple-50 text-purple-600 rounded-lg border border-purple-200">
                        <Shirt className="w-5 h-5 shrink-0" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#0F172A]">
                          Tailored Garments Showcase
                        </div>
                        <div className="text-[10px] font-mono text-slate-500">
                          Apparel Division Production
                        </div>
                      </div>
                    </div>
                    <Badge variant="purple">Tailoring</Badge>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-6">
                <Badge variant="purple" className="uppercase tracking-widest text-[10px]">
                  {garmentsCraftsmanshipData.badge}
                </Badge>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
                  <WordReveal text={garmentsCraftsmanshipData.title} />
                </h2>

                <p className="text-[#475569] text-sm sm:text-base leading-relaxed font-normal">
                  {garmentsCraftsmanshipData.description}
                </p>

                <div className="space-y-3 pt-2">
                  {garmentsCraftsmanshipData.highlights.map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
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

      {/* 6. EDITORIAL VISUAL GALLERY PREVIEW */}
      <section className="py-16 sm:py-24 bg-white text-slate-900 border-b border-slate-200/90">
        <Container size="xl" className="space-y-12">
          <SectionHeader
            pill="VISUAL GALLERY"
            pillVariant="purple"
            title="Apparel Division Visual Showcase"
            description="Editorial visual layout of tailored clothing and apparel craftsmanship."
            align="center"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="relative rounded-2xl bg-[#F8FAFC] p-3 border border-purple-200/80 shadow-2xs group overflow-hidden">
              <ImageReveal
                src={garmentsPageHeroData.image}
                alt="Tailored Garment Craftsmanship 1"
                className="rounded-xl aspect-4/3 object-cover"
              />
              <div className="mt-3 text-xs font-bold text-[#0F172A]">
                Tailored Garment Assembly
              </div>
            </div>

            <div className="relative rounded-2xl bg-[#F8FAFC] p-3 border border-purple-200/80 shadow-2xs group overflow-hidden">
              <ImageReveal
                src={garmentsPageHeroData.image}
                alt="Tailored Garment Craftsmanship 2"
                className="rounded-xl aspect-4/3 object-cover"
              />
              <div className="mt-3 text-xs font-bold text-[#0F172A]">
                Precision Stitching & Finishing
              </div>
            </div>

            <div className="relative rounded-2xl bg-[#F8FAFC] p-3 border border-purple-200/80 shadow-2xs group overflow-hidden sm:col-span-2 lg:col-span-1">
              <ImageReveal
                src={garmentsPageHeroData.image}
                alt="Tailored Garment Craftsmanship 3"
                className="rounded-xl aspect-4/3 object-cover"
              />
              <div className="mt-3 text-xs font-bold text-[#0F172A]">
                Finished Apparel Product
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 7. GARMENTS ENQUIRY CTA SECTION */}
      <section className="py-16 sm:py-24 bg-[#F8FAFC] text-slate-900 border-b border-slate-200/90 relative overflow-hidden">
        <Container size="xl">
          <SectionReveal>
            <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/90 shadow-xl max-w-4xl mx-auto text-center space-y-6">
              <Badge variant="purple" className="uppercase tracking-widest text-[10px] mx-auto">
                {garmentsCtaData.eyebrow}
              </Badge>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
                <WordReveal text={garmentsCtaData.title} />
              </h2>

              <p className="text-[#475569] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
                {garmentsCtaData.description}
              </p>

              <div className="pt-4 flex flex-wrap justify-center items-center gap-4">
                <Button href="/contact" variant="primary" size="lg">
                  {garmentsCtaData.primaryButtonLabel}
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
                <Button href="/contact" variant="outline" size="lg">
                  {garmentsCtaData.secondaryButtonLabel}
                </Button>
              </div>
            </div>
          </SectionReveal>
        </Container>
      </section>
    </>
  );
}
