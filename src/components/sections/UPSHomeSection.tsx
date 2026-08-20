"use client";

import React from "react";
import { motion } from "framer-motion";
import { upsData } from "@/data/upsData";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import { ArrowRight, Zap } from "lucide-react";

export const UPSHomeSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-[#F8FAFC] text-slate-900 border-b border-slate-200 tech-grid-light relative overflow-hidden">
      {/* Ambient Power Orange Light Accent */}
      <div className="absolute top-0 right-1/3 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

      <Container size="xl" className="space-y-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2">
              <Badge variant="orange" className="uppercase">
                POWER SOLUTIONS
              </Badge>
              <span className="text-[10px] font-mono text-orange-700 bg-orange-50 border border-orange-200 px-2 py-0.5 rounded flex items-center gap-1">
                <Zap className="w-3 h-3 text-orange-600" />
                UPS Backup Infrastructure
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              UPS Systems Built for Reliable Power Backup
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {upsData.description}
            </p>
          </div>
          <div className="lg:col-span-5 flex justify-start lg:justify-end">
            <Button href="/ups-solutions" variant="primary" size="md">
              Explore UPS Solutions
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {upsData.items.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.45, delay: idx * 0.12 }}
              whileHover={{ y: -6, scale: 1.02 }}
            >
              <Card className="bg-white border-orange-200/90 hover:border-orange-400 transition-all text-slate-900 shadow-[0_4px_16px_-2px_rgba(249,115,22,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(249,115,22,0.25)] h-full p-2">
                <ImagePlaceholder
                  label={item.name}
                  sublabel="UPS System Showcase Placeholder"
                  aspectRatio="video"
                  className="rounded-lg border-slate-100"
                />
                <CardHeader className="p-4">
                  <Badge variant="orange" className="w-fit mb-2 text-[10px]">
                    {item.categoryPlaceholder}
                  </Badge>
                  <CardTitle className="text-base font-bold text-slate-900">
                    {item.name}
                  </CardTitle>
                  <CardDescription className="text-xs text-slate-600 mt-1">
                    {item.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
};
