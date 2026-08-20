"use client";

import React from "react";
import { motion } from "framer-motion";
import { piuUnitsData, telecomServicesList } from "@/data/telecomData";
import { Container } from "@/components/ui/Container";
import { Card, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import { ArrowRight, CheckCircle2, Radio } from "lucide-react";

export const TelecomHomeSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-[#F8FAFC] text-slate-900 border-b border-slate-200 tech-grid-light relative overflow-hidden">
      <Container size="xl" className="space-y-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <Badge variant="cyan" className="uppercase">
              TELECOM DIVISION
            </Badge>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              Technical Support for Telecom Power Infrastructure
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Next Power System provides field engineering, preventive maintenance, troubleshooting, and spares supply for PIU (Power Interface Unit) panels across mobile tower infrastructure.
            </p>
          </div>
          <div className="lg:col-span-5 flex justify-start lg:justify-end">
            <Button href="/telecom-services" variant="primary" size="md">
              Explore Telecom Services
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>

        {/* Supported PIU Units */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-cyan-600" />
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-700">
              Supported PIU Units
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {piuUnitsData.map((unit, idx) => (
              <motion.div
                key={unit.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <Card className="bg-white border-cyan-200/90 hover:border-cyan-400 transition-all text-slate-900 shadow-[0_4px_16px_-2px_rgba(6,182,212,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(6,182,212,0.25)] h-full">
                  <CardHeader className="p-4">
                    <div className="text-xs font-mono font-bold text-cyan-700 bg-cyan-50 border border-cyan-200 inline-block px-2 py-0.5 rounded mb-2">
                      {unit.code}
                    </div>
                    <CardTitle className="text-sm font-bold text-slate-900">{unit.name}</CardTitle>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Telecom Service Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="p-2 rounded-xl bg-white border border-cyan-200/80 shadow-[0_6px_24px_-2px_rgba(6,182,212,0.14)]"
            >
              <ImagePlaceholder
                label="PIU Panel Engineering Audit"
                sublabel="Telecom Field Services Showcase"
                aspectRatio="video"
                className="rounded-lg border-slate-100"
              />
            </motion.div>
          </div>
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {telecomServicesList.slice(0, 6).map((service, idx) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.07 }}
                  whileHover={{ scale: 1.01, x: 3 }}
                  className="p-3 bg-white rounded-lg border border-cyan-200/70 hover:border-cyan-400 flex items-start gap-2.5 shadow-[0_3px_12px_-2px_rgba(6,182,212,0.1)] hover:shadow-[0_6px_18px_-2px_rgba(6,182,212,0.2)] transition-all"
                >
                  <CheckCircle2 className="w-4 h-4 text-cyan-600 shrink-0 mt-0.5" />
                  <span className="text-xs font-medium text-slate-800 leading-snug">
                    {service.name}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
