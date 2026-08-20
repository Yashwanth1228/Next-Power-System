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
        pillVariant="orange"
        title="UPS Systems Built & Supplied by Next Power System"
        description="Engineering, assembling, and supplying custom Uninterrupted Power Supply (UPS) units to meet client backup power requirements."
        breadcrumbs={[{ label: "Solutions", href: "/#divisions" }, { label: "UPS Solutions" }]}
      />

      <section className="py-16 sm:py-20 bg-white text-slate-900 border-b border-slate-200/90">
        <Container size="xl" className="space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <Badge variant="orange" className="w-fit">UPS Manufacturing & Sales</Badge>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                UPS Manufacturing & Supply Overview
              </h2>
              <p className="text-[#475569] text-sm sm:text-base leading-relaxed">
                {upsData.description}
              </p>
              <ul className="space-y-2 text-sm text-[#475569] pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0" />
                  <span>In-house UPS assembly & quality verification</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0" />
                  <span>Direct commercial supply to client specifications</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5">
              <Card className="p-6 bg-[#F8FAFC] text-slate-900 border-orange-200/90 shadow-[0_4px_16px_-2px_rgba(249,115,22,0.12)] space-y-4">
                <div className="flex items-center gap-2 text-orange-600 text-xs font-mono">
                  <AlertCircle className="w-4 h-4" />
                  <span>Specifications Placeholder</span>
                </div>
                <h3 className="text-lg font-bold text-[#0F172A]">Pending Model Data</h3>
                <p className="text-xs text-[#475569] leading-relaxed font-mono">
                  {upsData.placeholdersNotice}
                </p>
              </Card>
            </div>
          </div>

          {/* Product Showcase Shell */}
          <div className="space-y-6 pt-8 border-t border-slate-100">
            <SectionHeader
              pill="Product Shell"
              pillVariant="orange"
              title="UPS Offerings Structure"
              description="A flexible product layout ready for future model capacity sheets."
              align="left"
              className="mb-6"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {upsData.items.map((item) => (
                <Card key={item.id} className="bg-white border-orange-200/90 hover:border-orange-400 p-2 shadow-[0_4px_16px_-2px_rgba(249,115,22,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(249,115,22,0.25)] transition-all">
                  <ImagePlaceholder
                    label={item.name}
                    sublabel="UPS Showcase Placeholder"
                    aspectRatio="video"
                    className="rounded-lg border-slate-200"
                  />
                  <CardHeader className="p-4">
                    <Badge variant="orange" className="w-fit mb-2 text-[10px]">
                      {item.categoryPlaceholder}
                    </Badge>
                    <CardTitle className="text-base font-bold text-[#0F172A]">
                      {item.name}
                    </CardTitle>
                    <CardDescription className="text-xs text-[#475569] mt-1">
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
