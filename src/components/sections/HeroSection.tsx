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
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward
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
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % heroSlidesData.length);
  }, []);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + heroSlidesData.length) % heroSlidesData.length);
  }, []);

  const handleSelectSlide = (idx: number) => {
    setDirection(idx > currentIndex ? 1 : -1);
    setCurrentIndex(idx);
  };

  // Auto-rotation timer (6s)
  useEffect(() => {
    if (isPaused || prefersReducedMotion) return;
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused, prefersReducedMotion, handleNext]);

  // Single Authoritative Active Slide State
  const activeSlide = heroSlidesData[currentIndex];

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

  const getTitleGradientClass = (accent: string) => {
    switch (accent) {
      case "telecom":
        return "bg-gradient-to-r from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]";
      case "ev":
        return "bg-gradient-to-r from-white via-emerald-200 to-cyan-300 bg-clip-text text-transparent drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]";
      case "ups":
        return "bg-gradient-to-r from-white via-amber-200 to-orange-400 bg-clip-text text-transparent drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]";
      case "garments":
        return "bg-gradient-to-r from-white via-purple-200 to-orange-300 bg-clip-text text-transparent drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]";
      default:
        return "bg-gradient-to-r from-white via-slate-100 to-orange-300 bg-clip-text text-transparent drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)]";
    }
  };

  // Ultra-Smooth Silky Cinematic Slide Variants
  const slideVariants = {
    enter: (dir: number) => ({
      x: prefersReducedMotion ? 0 : dir > 0 ? 50 : -50,
      opacity: 0,
      scale: prefersReducedMotion ? 1 : 1.03,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: number) => ({
      x: prefersReducedMotion ? 0 : dir < 0 ? 50 : -50,
      opacity: 0,
      scale: prefersReducedMotion ? 1 : 0.98,
    }),
  };

  // Silky Cubic-Bezier Easing for Title & Image Synchronization
  const smoothTransition = {
    x: { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const },
    opacity: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
    scale: { duration: 0.75, ease: [0.16, 1, 0.3, 1] as const },
  };

  return (
    <section
      className="relative w-full -mt-[76px] sm:-mt-[88px] bg-slate-950 text-slate-900 overflow-hidden py-0 border-b border-slate-200"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Full-Bleed Sliding Image Hero Showcase Carousel"
    >
      <div className="relative w-full min-h-[620px] sm:min-h-[700px] pt-[76px] sm:pt-[88px] flex flex-col justify-between overflow-hidden group">
        
        {/* SINGLE SYNCHRONIZED ANIMATE PRESENCE (SILKY SMOOTH IMAGE + TITLE + CONTENT) */}
        <AnimatePresence custom={direction} mode="popLayout" initial={false}>
          <motion.div
            key={activeSlide.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={smoothTransition}
            className="absolute inset-0 z-0 w-full h-full flex flex-col justify-between"
          >
            {/* Full-Bleed Background Image */}
            <div className="absolute inset-0 z-0 w-full h-full overflow-hidden">
              <motion.img
                src={activeSlide.imageUrl}
                alt={activeSlide.imageAlt}
                initial={{ scale: 1.05 }}
                animate={{ scale: 1 }}
                transition={{ duration: 6, ease: "linear" }}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/92 via-slate-950/65 to-slate-950/25" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-slate-950/30" />
            </div>

            {/* Top Eyebrow Badge & Live Slide Counter */}
            <Container size="xl" className="relative z-20 pt-6 sm:pt-8 w-full pl-14 sm:pl-24 lg:pl-28 pr-14 sm:pr-24 lg:pr-28">
              <div className="flex items-center justify-between">
                <Badge variant={activeSlide.badgeVariant} className="py-1 px-3.5 uppercase text-[10px] shadow-sm">
                  {activeSlide.eyebrow}
                </Badge>

                <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-slate-700/60 text-white text-xs font-mono shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                  <span>0{currentIndex + 1} / 0{heroSlidesData.length}</span>
                </div>
              </div>
            </Container>

            {/* Main Content & Title Synchronized Perfectly with Image Slide */}
            <Container size="xl" className="relative z-20 py-8 w-full pl-14 sm:pl-24 md:pl-28 lg:pl-32 pr-14 sm:pr-24 md:pr-28 lg:pr-32 my-auto">
              <div className="max-w-3xl space-y-5">
                {/* Ultra-Smooth Silky Title */}
                <motion.h1
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className={`text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.12] ${getTitleGradientClass(
                    activeSlide.accent
                  )}`}
                >
                  {activeSlide.title}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="text-sm sm:text-lg md:text-xl text-slate-100 leading-relaxed font-normal max-w-2xl drop-shadow-md"
                >
                  {activeSlide.description}
                </motion.p>

                {/* Feature Chips */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-wrap gap-2.5 pt-1"
                >
                  {activeSlide.chips.map((chip, i) => (
                    <div
                      key={i}
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-slate-900/85 backdrop-blur-md border border-slate-700/80 text-xs font-mono font-medium text-slate-200 shadow-sm"
                    >
                      {getChipIcon(chip.iconName)}
                      <span>{chip.label}</span>
                    </div>
                  ))}
                </motion.div>

                {/* Primary Orange CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="pt-3 flex flex-wrap items-center gap-4"
                >
                  <Button href={activeSlide.ctaHref} variant="primary" size="lg">
                    {activeSlide.ctaLabel}
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Button>
                  <Button
                    href="/contact"
                    variant="outline"
                    size="lg"
                    className="bg-slate-900/70 backdrop-blur-md border-slate-600 text-white hover:bg-slate-800"
                  >
                    Contact Enterprise
                  </Button>
                </motion.div>
              </div>
            </Container>
          </motion.div>
        </AnimatePresence>

        {/* PROMINENT CAROUSEL NAVIGATION ARROWS */}
        <button
          onClick={handlePrev}
          className="absolute left-2 sm:left-6 lg:left-8 top-1/2 -translate-y-1/2 z-30 p-3 sm:p-4 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200 text-slate-900 hover:bg-orange-600 hover:text-white hover:border-orange-500 shadow-2xl transition-all hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
        </button>

        <button
          onClick={handleNext}
          className="absolute right-2 sm:right-6 lg:right-8 top-1/2 -translate-y-1/2 z-30 p-3 sm:p-4 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200 text-slate-900 hover:bg-orange-600 hover:text-white hover:border-orange-500 shadow-2xl transition-all hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
        </button>

        {/* Bottom Controls Overlay Bar: Progress Pills */}
        <div className="relative z-20 w-full px-6 sm:px-12 pb-6 pt-4 border-t border-white/10 bg-slate-950/50 backdrop-blur-md mt-auto">
          <Container size="xl" className="flex items-center justify-between pl-14 sm:pl-24 lg:pl-28 pr-14 sm:pr-24 lg:pr-28">
            <div className="flex items-center gap-2">
              {heroSlidesData.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectSlide(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === currentIndex
                      ? "w-10 bg-orange-500"
                      : "w-2.5 bg-white/40 hover:bg-white/70"
                  }`}
                  aria-label={`Jump to slide ${idx + 1}`}
                />
              ))}
            </div>

            <span className="text-xs font-mono text-slate-300 hidden sm:inline">
              Use side arrows to slide through division showcases
            </span>
          </Container>
        </div>
      </div>
    </section>
  );
};
