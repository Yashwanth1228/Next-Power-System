import React from "react";
import { garmentsData } from "@/data/garmentsData";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import { EnquiryCTASection } from "@/components/sections/EnquiryCTASection";
import { AlertCircle } from "lucide-react";

export const metadata = {
  title: "Tailored Garments | Next Power System",
  description:
    "Tailored clothes and garments sold by Next Power System according to client requirements.",
};

export default function GarmentsPage() {
  return (
    <>
      <PageHero
        pill="Apparel Division"
        pillVariant="purple"
        title="Tailored Garments & Clothing Offerings"
        description="Offering tailored garments crafted to meet client specifications."
        breadcrumbs={[{ label: "Solutions", href: "/#divisions" }, { label: "Tailored Garments" }]}
      />

      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <Container size="xl" className="space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <Badge variant="purple" className="w-fit">Tailored Apparel</Badge>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">
                Garments Division Overview
              </h2>
              <p className="text-[#475569] text-sm sm:text-base leading-relaxed">
                {garmentsData.description}
              </p>
            </div>

            <div className="lg:col-span-5">
              <Card className="p-6 bg-[#F8FAFC] text-slate-900 border-purple-200/90 shadow-[0_4px_16px_-2px_rgba(124,58,237,0.12)] space-y-4">
                <div className="flex items-center gap-2 text-purple-600 text-xs font-mono font-bold">
                  <AlertCircle className="w-4 h-4" />
                  <span>Catalog Notice</span>
                </div>
                <h3 className="text-lg font-bold text-[#0F172A]">Pending Catalog Data</h3>
                <p className="text-xs text-[#475569] leading-relaxed font-mono">
                  {garmentsData.notice}
                </p>
              </Card>
            </div>
          </div>

          {/* Garments Collection Showcase Shell */}
          <div className="space-y-6 pt-8 border-t border-slate-100">
            <SectionHeader
              pill="Collection Shell"
              pillVariant="purple"
              title="Garment Collection Showcase"
              description="A flexible product layout ready for future client catalog integration."
              align="left"
              className="mb-6"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {garmentsData.items.map((item) => (
                <Card key={item.id} className="bg-white border-purple-200/90 hover:border-purple-300 p-2 shadow-[0_4px_16px_-2px_rgba(124,58,237,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(124,58,237,0.25)] transition-all">
                  <ImagePlaceholder
                    label={item.title}
                    sublabel="Garments Media Placeholder"
                    aspectRatio="square"
                    className="rounded-lg border-slate-100"
                  />
                  <CardHeader className="p-4">
                    <Badge variant="purple" className="w-fit mb-2 text-[10px]">
                      {item.categoryPlaceholder}
                    </Badge>
                    <CardTitle className="text-base font-bold text-[#0F172A]">
                      {item.title}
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
