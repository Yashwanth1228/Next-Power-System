import React from "react";
import { companyData } from "@/data/companyData";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Button } from "@/components/ui/Button";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import { UserCheck, ShieldAlert, ArrowRight } from "lucide-react";

export const AboutPreviewSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-white text-slate-900 border-b border-slate-200">
      <Container size="xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Owner & Leadership Image Showcase */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-slate-50 p-3 border border-slate-200 shadow-xl">
              {/* Subtle Purple -> Orange decorative bar */}
              <div className="w-full h-1.5 rounded-t-lg bg-gradient-to-r from-purple-600 to-orange-500 mb-3" />
              
              <ImagePlaceholder
                src="/images/dhanraj-leadership.jpg"
                label={`${companyData.owner.name}`}
                sublabel={`${companyData.owner.title} — Leadership Photo`}
                aspectRatio="portrait"
                className="rounded-xl border-slate-200"
              />
              <div className="mt-3 p-3 bg-white rounded-lg border border-slate-200 flex items-center gap-3">
                <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                  <UserCheck className="w-5 h-5 shrink-0" />
                </div>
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

          {/* Right Column: Leadership & Enterprise Overview */}
          <div className="lg:col-span-7 space-y-6">
            <div className="w-16 h-1 purple-orange-line" />

            <SectionHeader
              align="left"
              pill="Leadership & Direction"
              pillVariant="orange"
              title={`Driven by Quality & Field Reliability under ${companyData.owner.name}`}
              className="mb-6"
            />

            <div className="space-y-4 text-slate-700 text-base leading-relaxed">
              <p>
                <strong className="text-slate-900">Next Power System</strong> is headed by <strong className="text-slate-900">{companyData.owner.name}</strong>, establishing an enterprise framework designed to deliver high-availability technical services and tailored solutions across diverse industrial sectors.
              </p>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 font-mono flex items-start gap-3">
                <ShieldAlert className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
                <span>
                  <strong className="text-slate-900">Client Note:</strong> Detailed company background, establishment history, milestone achievements, and product specifications will be finalized upon complete client documentation.
                </span>
              </div>

              <p>
                From telecom tower PIU panel maintenance audits to electric scooter conversions and UPS manufacturing, Next Power System places customer satisfaction, timely service execution, and engineering rigor at the center of every project.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Button href="/about" variant="primary" size="md">
                Learn About Our Leadership
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
              <Button href="/contact" variant="secondary" size="md">
                Contact Office
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
