import React from "react";
import { upsData } from "@/data/upsData";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import { ArrowRight, Zap } from "lucide-react";

export const UPSHomeSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-[#111827] text-white border-b border-slate-800/80 tech-grid-dark relative overflow-hidden">
      {/* Ambient Power Orange/Amber Light Accent */}
      <div className="absolute top-0 right-1/3 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />

      <Container size="xl" className="space-y-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2">
              <Badge variant="orange" className="uppercase">
                POWER SOLUTIONS
              </Badge>
              <span className="text-[10px] font-mono text-orange-400 bg-orange-950/60 border border-orange-800/60 px-2 py-0.5 rounded flex items-center gap-1">
                <Zap className="w-3 h-3 text-orange-400" />
                UPS Backup Infrastructure
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
              UPS Systems Built for Reliable Power Backup
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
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
          {upsData.items.map((item) => (
            <Card key={item.id} className="bg-[#0B1020] border-slate-800 p-2 hover:border-orange-900/60 transition-colors">
              <ImagePlaceholder
                label={item.name}
                sublabel="UPS System Showcase Placeholder"
                aspectRatio="video"
                className="rounded-lg border-slate-800"
              />
              <CardHeader className="p-4">
                <Badge variant="orange" className="w-fit mb-2 text-[10px]">
                  {item.categoryPlaceholder}
                </Badge>
                <CardTitle className="text-base font-bold text-white">
                  {item.name}
                </CardTitle>
                <CardDescription className="text-xs text-slate-300 mt-1">
                  {item.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
};
