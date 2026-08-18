import React from "react";
import { companyData } from "@/data/companyData";
import { businessDivisions } from "@/data/divisionsData";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import { EnquiryCTASection } from "@/components/sections/EnquiryCTASection";
import { Target, Compass, UserCheck } from "lucide-react";

export const metadata = {
  title: "About Us | Next Power System",
  description:
    "Learn about Next Power System, Founder / Proprietor Dhanraj R.N., and our business activities across telecom PIU, EV conversion, UPS systems, and garments.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        pill="Corporate Overview"
        pillVariant="purple"
        title="About Next Power System"
        description="Operating under the leadership of Founder / Proprietor Dhanraj R.N. across telecom PIU panel services, electric scooter conversion, UPS systems, and tailored garments."
        breadcrumbs={[{ label: "About Us" }]}
      />

      {/* Leadership Profile */}
      <section className="py-16 bg-white text-slate-900 border-b border-slate-200">
        <Container size="xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-slate-50 p-3 border border-slate-200 shadow-xl">
                <div className="w-full h-1.5 rounded-t-lg bg-gradient-to-r from-purple-600 to-orange-500 mb-3" />
                <ImagePlaceholder
                  label={`${companyData.owner.name}`}
                  sublabel="Founder / Proprietor Leadership Photo"
                  aspectRatio="portrait"
                  className="rounded-xl border-slate-200"
                />
                <div className="mt-3 p-3 bg-white rounded-lg border border-slate-200 flex items-center gap-3">
                  <UserCheck className="w-5 h-5 text-orange-600 shrink-0" />
                  <div>
                    <div className="text-sm font-bold text-slate-900">
                      {companyData.owner.name}
                    </div>
                    <div className="text-xs font-mono text-slate-500">
                      {companyData.owner.title}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <SectionHeader
                align="left"
                pill="Enterprise Leadership"
                pillVariant="orange"
                title={`Company Profile & Direction`}
                description={`Next Power System is headed by ${companyData.owner.name} (${companyData.owner.title}). The company is structured to deliver field technical services and product offerings across four distinct business areas.`}
                className="mb-0"
              />

              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                The enterprise focuses on technical service execution, customer satisfaction, and operational reliability across telecom tower PIU panel maintenance, electric scooter conversions, UPS manufacturing and sales, and tailored garments.
              </p>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 font-mono">
                Note: Establishment history, milestone dates, and client references will be updated upon official documentation.
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 bg-[#F8FAFC] border-b border-slate-200 tech-grid-light">
        <Container size="xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="p-6 bg-white border-slate-200">
              <div className="w-10 h-10 rounded-lg bg-orange-50 border border-orange-200 text-orange-600 flex items-center justify-center mb-4">
                <Target className="w-5 h-5" />
              </div>
              <CardTitle className="text-xl font-bold text-slate-900">
                Service Vision
              </CardTitle>
              <CardDescription className="text-sm text-slate-600 mt-2 leading-relaxed">
                To deliver technical services and reliable product solutions centered on customer satisfaction, timely execution, and operational support.
              </CardDescription>
            </Card>

            <Card className="p-6 bg-white border-slate-200">
              <div className="w-10 h-10 rounded-lg bg-purple-50 border border-purple-200 text-purple-600 flex items-center justify-center mb-4">
                <Compass className="w-5 h-5" />
              </div>
              <CardTitle className="text-xl font-bold text-slate-900">
                Service Mission
              </CardTitle>
              <CardDescription className="text-sm text-slate-600 mt-2 leading-relaxed">
                Providing specialized technical maintenance, field engineer support, and quality product offerings tailored to client requirements.
              </CardDescription>
            </Card>
          </div>
        </Container>
      </section>

      {/* Business Divisions Grid */}
      <section className="py-16 bg-white border-b border-slate-200">
        <Container size="xl">
          <SectionHeader
            pill="Business Operations"
            pillVariant="purple"
            title="Four Business Divisions"
            description="Next Power System operates across telecom infrastructure support, electric scooter conversion, UPS power manufacturing, and tailored garments."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {businessDivisions.map((div) => (
              <Card key={div.id} className="p-5 bg-slate-50 border-slate-200">
                <CardTitle className="text-lg font-bold text-slate-900">
                  {div.title}
                </CardTitle>
                <CardDescription className="text-xs text-slate-600 mt-2 leading-relaxed">
                  {div.shortDescription}
                </CardDescription>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <EnquiryCTASection />
    </>
  );
}
