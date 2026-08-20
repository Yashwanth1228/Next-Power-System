"use client";

import React from "react";
import { motion } from "framer-motion";
import { evData } from "@/data/evData";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { ArrowRight, Zap, ShieldAlert } from "lucide-react";

export const EVHomeSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-[#F8FAFC] text-slate-900 border-b border-slate-200 tech-grid-light relative overflow-hidden">
      <Container size="xl" className="space-y-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <Badge variant="ev" className="uppercase">
              EV MOBILITY CONVERSION
            </Badge>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              Transform Your Petrol Scooter Into Electric Mobility
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {evData.summary}
            </p>
          </div>
          <div className="lg:col-span-5 flex justify-start lg:justify-end">
            <Button href="/ev-conversion" variant="primary" size="md">
              Explore EV Conversion
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>

        {/* Visual Journey Bar */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-emerald-600" />
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-700">
                Conversion Journey (Petrol → Electric)
              </span>
            </div>
          </div>

          <div className="w-full h-1.5 emerald-cyan-line rounded-full hidden sm:block" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {evData.conceptSteps.map((step, idx) => (
              <motion.div
                key={step.stepNumber}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                whileHover={{ y: -6, scale: 1.02 }}
              >
                <Card className="bg-white border-emerald-200/90 hover:border-emerald-400 transition-all text-slate-900 shadow-[0_4px_16px_-2px_rgba(16,185,129,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(16,185,129,0.25)] h-full">
                  <CardHeader className="p-5">
                    <div className="w-8 h-8 rounded bg-emerald-50 border border-emerald-200 text-emerald-700 font-mono font-bold text-xs flex items-center justify-center mb-3">
                      0{step.stepNumber}
                    </div>
                    <CardTitle className="text-base font-bold text-slate-900">
                      {step.title}
                    </CardTitle>
                    <CardDescription className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                      {step.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="p-4 bg-white rounded-xl border border-emerald-200/80 text-xs text-slate-600 font-mono flex items-center gap-2.5 shadow-[0_3px_12px_-2px_rgba(16,185,129,0.1)]">
          <ShieldAlert className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>Note: Technical specifications, range per charge, battery capacity, and pricing details are pending client confirmation.</span>
        </div>
      </Container>
    </section>
  );
};
