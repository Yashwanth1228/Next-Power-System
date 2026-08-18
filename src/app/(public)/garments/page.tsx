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
        pillVariant="bronze"
        title="Tailored Garments & Clothing Offerings"
        description="Offering tailored garments crafted to meet client specifications."
        breadcrumbs={[{ label: "Solutions", href: "/#divisions" }, { label: "Tailored Garments" }]}
      />

      <section className="py-16 bg-[#F8FAFC] border-b border-slate-200">
        <Container size="xl" className="space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <Badge variant="bronze" className="w-fit">Tailored Apparel</Badge>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Garments Division Overview
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {garmentsData.description}
              </p>
            </div>

            <div className="lg:col-span-5">
              <Card className="p-6 bg-[#0B1220] text-white border-slate-800 space-y-4 shadow-xl">
                <div className="flex items-center gap-2 text-amber-400 text-xs font-mono">
                  <AlertCircle className="w-4 h-4" />
                  <span>Catalog Notice</span>
                </div>
                <h3 className="text-lg font-bold text-white">Pending Catalog Data</h3>
                <p className="text-xs text-slate-300 leading-relaxed font-mono">
                  {garmentsData.notice}
                </p>
              </Card>
            </div>
          </div>

          {/* Garments Collection Showcase Shell */}
          <div className="space-y-6 pt-4 border-t border-slate-200">
            <SectionHeader
              pill="Collection Shell"
              pillVariant="bronze"
              title="Garment Collection Showcase"
              description="A flexible product layout ready for future client catalog integration."
              align="left"
              className="mb-6"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {garmentsData.items.map((item) => (
                <Card key={item.id} className="bg-white border-slate-200 p-2 hover:border-amber-300 transition-colors">
                  <ImagePlaceholder
                    label={item.title}
                    sublabel="Garments Media Placeholder"
                    aspectRatio="square"
                    className="rounded-lg border-slate-100"
                  />
                  <CardHeader className="p-4">
                    <Badge variant="bronze" className="w-fit mb-2 text-[10px]">
                      {item.categoryPlaceholder}
                    </Badge>
                    <CardTitle className="text-base font-bold text-slate-900">
                      {item.title}
                    </CardTitle>
                    <CardDescription className="text-xs text-slate-600 mt-1">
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
