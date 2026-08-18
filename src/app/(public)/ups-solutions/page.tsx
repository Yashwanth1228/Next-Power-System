import React from "react";
import { upsData } from "@/data/upsData";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import { EnquiryCTASection } from "@/components/sections/EnquiryCTASection";
import { AlertCircle, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "UPS Solutions | Next Power System",
  description:
    "Uninterrupted Power Supply (UPS) systems built, manufactured, and supplied by Next Power System.",
};

export default function UPSSolutionsPage() {
  return (
    <>
      <PageHero
        pill="Power Solutions"
        pillVariant="blue"
        title="UPS Systems Built & Supplied by Next Power System"
        description="Engineering, assembling, and supplying custom Uninterrupted Power Supply (UPS) units to meet client backup power requirements."
        breadcrumbs={[{ label: "Solutions", href: "/#divisions" }, { label: "UPS Solutions" }]}
      />

      <section className="py-16 bg-[#0B1220] text-white border-b border-slate-800/80 tech-grid-dark">
        <Container size="xl" className="space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <Badge variant="blue" className="w-fit">UPS Manufacturing & Sales</Badge>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                UPS Manufacturing & Supply Overview
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {upsData.description}
              </p>
              <ul className="space-y-2 text-sm text-slate-300 pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>In-house UPS assembly & quality verification</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Direct commercial supply to client specifications</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5">
              <Card className="p-6 bg-[#162032] text-white border-slate-800 space-y-4 shadow-xl">
                <div className="flex items-center gap-2 text-amber-400 text-xs font-mono">
                  <AlertCircle className="w-4 h-4" />
                  <span>Specifications Placeholder</span>
                </div>
                <h3 className="text-lg font-bold text-white">Pending Model Data</h3>
                <p className="text-xs text-slate-300 leading-relaxed font-mono">
                  {upsData.placeholdersNotice}
                </p>
              </Card>
            </div>
          </div>

          {/* Product Showcase Shell */}
          <div className="space-y-6 pt-4 border-t border-slate-800">
            <SectionHeader
              pill="Product Shell"
              pillVariant="blue"
              dark
              title="UPS Offerings Structure"
              description="A flexible product layout ready for future model capacity sheets."
              align="left"
              className="mb-6"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {upsData.items.map((item) => (
                <Card key={item.id} className="bg-[#162032] border-slate-800 p-2 hover:border-slate-700 transition-colors">
                  <ImagePlaceholder
                    label={item.name}
                    sublabel="UPS Showcase Placeholder"
                    aspectRatio="video"
                    className="rounded-lg border-slate-800"
                  />
                  <CardHeader className="p-4">
                    <Badge variant="blue" className="w-fit mb-2 text-[10px]">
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
          </div>
        </Container>
      </section>

      <EnquiryCTASection />
    </>
  );
}
