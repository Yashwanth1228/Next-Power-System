"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { heroSlidesData } from "@/data/heroData";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Radio,
  Zap,
  BatteryCharging,
  Scissors,
  ShieldCheck,
  Wrench,
  Cpu,
  CheckCircle2,
  Building2,
  FileCheck,
  Sparkles,
} from "lucide-react";

export const HeroSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window !== "undefined") {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    return false;
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      const handleChange = () => setPrefersReducedMotion(mediaQuery.matches);
      mediaQuery.addEventListener("change", handleChange);
      return () => mediaQuery.removeEventListener("change", handleChange);
    }
  }, []);

  const handleNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % heroSlidesData.length);
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + heroSlidesData.length) % heroSlidesData.length);
  }, []);

  // Auto-rotation timer (6s)
  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused, prefersReducedMotion, handleNext]);

  const slide = heroSlidesData[currentIndex];

  const getChipIcon = (iconName: string) => {
    switch (iconName) {
      case "Radio":
        return <Radio className="w-3.5 h-3.5 text-cyan-400" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />;
      case "Wrench":
        return <Wrench className="w-3.5 h-3.5 text-cyan-400" />;
      case "Zap":
        return <Zap className="w-3.5 h-3.5 text-emerald-400" />;
      case "Cpu":
        return <Cpu className="w-3.5 h-3.5 text-emerald-400" />;
      case "BatteryCharging":
        return <BatteryCharging className="w-3.5 h-3.5 text-orange-400" />;
      case "CheckCircle2":
        return <CheckCircle2 className="w-3.5 h-3.5 text-orange-400" />;
      case "Building2":
        return <Building2 className="w-3.5 h-3.5 text-orange-400" />;
      case "Scissors":
        return <Scissors className="w-3.5 h-3.5 text-purple-400" />;
      case "FileCheck":
        return <FileCheck className="w-3.5 h-3.5 text-purple-400" />;
      case "Sparkles":
        return <Sparkles className="w-3.5 h-3.5 text-purple-400" />;
      default:
        return <ShieldCheck className="w-3.5 h-3.5 text-orange-400" />;
    }
  };

  return (
    <section
      className="relative bg-[#F8FAFC] text-slate-900 overflow-hidden py-8 sm:py-12 border-b border-slate-200"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Image Overlay Hero Showcase Carousel"
    >
      <Container size="xl" className="relative z-10 space-y-6">
        {/* Quick Division Selector Tabs Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/80 pb-4">
          <div className="flex flex-wrap items-center gap-2">
            {heroSlidesData.map((item, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentIndex(idx)}
                  className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 ${
                    isActive
                      ? "bg-slate-900 text-white shadow-md"
                      : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  {item.id === "telecom" && "01. Telecom"}
                  {item.id === "ev" && "02. EV Conversion"}
                  {item.id === "ups" && "03. UPS Solutions"}
                  {item.id === "garments" && "04. Tailored Garments"}
                </button>
              );
            })}
          </div>

          <span className="text-xs font-mono text-slate-500 hidden sm:inline">
            Next Power System • Owner: Dhanraj R.N.
          </span>
        </div>

        {/* FULL-WIDTH HERO IMAGE WITH DETAILS OVERLAYED ON TOP */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 min-h-[500px] sm:min-h-[560px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="absolute inset-0 z-0"
            >
              {/* Full Background Image */}
              <img
                src={slide.imageUrl}
                alt={slide.imageAlt}
                className="w-full h-full object-cover object-center"
              />

              {/* High-Readability Gradient Overlay (Darker on Left for Crisp Text Contrast) */}
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/45" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/30" />
            </motion.div>
          </AnimatePresence>

          {/* Top Accent Divider Line */}
          <div className="relative z-10 w-full px-6 sm:px-10 pt-6 flex items-center justify-between">
            <Badge variant={slide.badgeVariant} className="py-1 px-3.5 uppercase text-[10px] shadow-sm">
              {slide.eyebrow}
            </Badge>

            {/* Slide Counter Overlay */}
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md border border-slate-700/60 text-white text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              <span>0{currentIndex + 1} / 0{heroSlidesData.length}</span>
            </div>
          </div>

          {/* MAIN DETAILS OVERLAYED DIRECTLY ON THE IMAGE */}
          <div className="relative z-10 px-6 sm:px-10 md:px-12 py-8 max-w-4xl space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.id}
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -15 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="space-y-5 text-white"
              >
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] text-white drop-shadow-md">
                  {slide.title}
                </h1>

                <p className="text-base sm:text-lg md:text-xl text-slate-200 leading-relaxed font-normal max-w-2xl drop-shadow">
                  {slide.description}
                </p>

                {/* Feature Chips Overlayed on Image */}
                <div className="flex flex-wrap gap-2.5 pt-1">
                  {slide.chips.map((chip, i) => (
                    <div
                      key={i}
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-slate-900/80 backdrop-blur-md border border-slate-700/80 text-xs font-mono font-medium text-slate-200 shadow-sm"
                    >
                      {getChipIcon(chip.iconName)}
                      <span>{chip.label}</span>
                    </div>
                  ))}
                </div>

                {/* Primary Orange CTA Button Overlayed on Image */}
                <div className="pt-3 flex flex-wrap items-center gap-4">
                  <Button href={slide.ctaHref} variant="primary" size="lg">
                    {slide.ctaLabel}
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                  <Button
                    href="/contact"
                    variant="outline"
                    size="lg"
                    className="bg-slate-900/60 backdrop-blur-md border-slate-600 text-white hover:bg-slate-800"
                  >
                    Contact Enterprise
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Controls Overlay Bar */}
          <div className="relative z-10 px-6 sm:px-10 pb-6 pt-4 flex items-center justify-between border-t border-white/10 bg-slate-950/40 backdrop-blur-md">
            <div className="flex items-center gap-2">
              {heroSlidesData.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === currentIndex
                      ? "w-10 bg-orange-500"
                      : "w-2.5 bg-white/40 hover:bg-white/70"
                  }`}
                  aria-label={`Jump to slide ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white hover:bg-orange-600 hover:border-orange-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                aria-label="Previous Slide"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-700 text-white hover:bg-orange-600 hover:border-orange-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                aria-label="Next Slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
