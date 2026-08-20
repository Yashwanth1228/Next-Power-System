"use client";

import React from "react";
import Link from "next/link";
import { businessDivisions } from "@/data/divisionsData";
import { DivisionAccent } from "@/types/division";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Badge } from "@/components/ui/Badge";
import { StaggerContainer } from "@/components/motion/StaggerContainer";
import { StaggerItem } from "@/components/motion/StaggerItem";
import { Radio, Zap, BatteryCharging, Scissors, ArrowRight, ShieldCheck } from "lucide-react";

export const BusinessDivisionsSection: React.FC = () => {
  const getDivisionIcon = (accent: DivisionAccent) => {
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

  const getBadgeVariant = (accent: DivisionAccent) => {
    switch (accent) {
      case "telecom":
        return "cyan";
      case "ev":
        return "ev";
      case "ups":
        return "orange";
      case "garments":
        return "purple";
      default:
        return "default";
    }
  };

  const getTopAccentLine = (accent: DivisionAccent) => {
    switch (accent) {
      case "telecom":
        return "bg-gradient-to-r from-[#06B6D4] to-[#2563EB]";
      case "ev":
        return "bg-gradient-to-r from-[#10B981] to-[#06B6D4]";
      case "ups":
        return "bg-gradient-to-r from-[#F97316] to-[#F59E0B]";
      case "garments":
        return "bg-gradient-to-r from-[#7C3AED] to-[#F97316]";
      default:
        return "bg-orange-500";
    }
  };

  const getCardShadowClass = (accent: DivisionAccent) => {
    switch (accent) {
      case "telecom":
        return "border-cyan-300/80 shadow-[0_4px_20px_-2px_rgba(6,182,212,0.15)] hover:shadow-[0_12px_30px_-4px_rgba(6,182,212,0.3)] hover:border-cyan-500";
      case "ev":
        return "border-emerald-300/80 shadow-[0_4px_20px_-2px_rgba(16,185,129,0.15)] hover:shadow-[0_12px_30px_-4px_rgba(16,185,129,0.3)] hover:border-emerald-500";
      case "ups":
        return "border-orange-300/80 shadow-[0_4px_20px_-2px_rgba(249,115,22,0.15)] hover:shadow-[0_12px_30px_-4px_rgba(249,115,22,0.3)] hover:border-orange-500";
      case "garments":
        return "border-purple-300/80 shadow-[0_4px_20px_-2px_rgba(124,58,237,0.15)] hover:shadow-[0_12px_30px_-4px_rgba(124,58,237,0.3)] hover:border-purple-500";
      default:
        return "border-slate-200 shadow-sm hover:shadow-md";
    }
  };

  const getAccentNumberClass = (accent: DivisionAccent) => {
    switch (accent) {
      case "telecom":
        return "text-[#06B6D4]";
      case "ev":
        return "text-[#10B981]";
      case "ups":
        return "text-[#F97316]";
      case "garments":
        return "text-[#7C3AED]";
      default:
        return "text-[#64748B]";
    }
  };

  const getIconBgClass = (accent: DivisionAccent) => {
    switch (accent) {
      case "telecom":
        return "bg-cyan-50/80 border-cyan-200/80";
      case "ev":
        return "bg-emerald-50/80 border-emerald-200/80";
      case "ups":
        return "bg-orange-50/80 border-orange-200/80";
      case "garments":
        return "bg-purple-50/80 border-purple-200/80";
      default:
        return "bg-slate-50 border-slate-200";
    }
  };

  return (
    <section id="divisions" className="py-20 lg:py-28 bg-[#F8FAFC] text-slate-900 border-b border-slate-200/80 relative overflow-hidden">
      <Container size="xl">
        {/* SECTION INTRO - LIGHT EDITORIAL HEADLINE WITH WORD REVEAL */}
        <SectionHeader
          pill="OUR BUSINESS DIVISIONS"
          pillVariant="orange"
          title="Four Business Areas. One Growing Enterprise."
          description="Next Power System operates across telecom infrastructure technical services, electric scooter conversions, uninterrupted power supply manufacturing, and tailored garments."
          align="center"
        />

        {/* 4-CARD PURE WHITE BUSINESS PORTFOLIO GRID WITH MATCHED BORDER COLOR SHADOWS */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 pt-4">
          {businessDivisions.map((division) => (
            <StaggerItem key={division.id} className="h-full">
              <div
                className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden flex flex-col justify-between group h-full relative ${getCardShadowClass(
                  division.accent
                )}`}
              >
                {/* TOP ACCENT LINE DECORATION */}
                <div className={`h-1 w-full ${getTopAccentLine(division.accent)}`} />

                {/* NATURAL BRIGHT BUSINESS PHOTOGRAPHY */}
                <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-slate-50 border-b border-slate-100">
                  <img
                    src={division.image}
                    alt={division.imageAlt}
                    className="w-full h-full object-cover object-center group-hover:scale-[1.05] transition-transform duration-500 ease-out"
                  />

                  {/* Badge Overlay */}
                  {division.badge && (
                    <div className="absolute top-3 right-3 z-10">
                      <Badge variant={getBadgeVariant(division.accent)} className="py-1 px-3 uppercase text-[10px] shadow-sm">
                        {division.badge}
                      </Badge>
                    </div>
                  )}
                </div>

                {/* PURE WHITE CARD CONTENT AREA */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5 bg-white">
                  <div className="space-y-3">
                    {/* BUSINESS NUMBER TAG & ICON */}
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-mono font-extrabold tracking-wider uppercase ${getAccentNumberClass(division.accent)}`}>
                        {division.numberTag}
                      </span>
                      <div className={`p-2 rounded-xl border shadow-2xs ${getIconBgClass(division.accent)}`}>
                        {getDivisionIcon(division.accent)}
                      </div>
                    </div>

                    {/* BUSINESS TITLE - DARK NAVY #0F172A */}
                    <h3 className="text-xl font-extrabold text-[#0F172A] tracking-tight group-hover:text-slate-900 transition-colors">
                      {division.title}
                    </h3>

                    {/* CONFIRMED DESCRIPTION - SLATE #475569 */}
                    <p className="text-sm text-[#475569] leading-relaxed font-normal line-clamp-4">
                      {division.shortDescription}
                    </p>
                  </div>

                  {/* SIGNATURE ORANGE TEXT LINK CTA #F97316 */}
                  <div className="pt-2 border-t border-slate-100">
                    <Link
                      href={division.href}
                      className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#F97316] hover:text-orange-700 transition-colors group/link"
                    >
                      <span>{division.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4 text-[#F97316] group-hover/link:translate-x-1.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Container>
    </section>
  );
};
