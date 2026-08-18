import React from "react";
import { companyData } from "@/data/companyData";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import { UserCheck, ShieldCheck } from "lucide-react";

export const LeadershipSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-white text-slate-900 border-b border-slate-200">
      <Container size="xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-slate-50 p-3 border border-slate-200 shadow-xl">
              <div className="w-full h-1.5 rounded-t-lg bg-gradient-to-r from-purple-600 via-orange-500 to-amber-500 mb-3" />
              <ImagePlaceholder
                src="/images/dhanraj-leadership.jpg"
                label={`${companyData.owner.name}`}
                sublabel="Founder / Proprietor Leadership Photo"
                aspectRatio="portrait"
                className="rounded-xl border-slate-200"
              />
              <div className="mt-3 p-3 bg-white rounded-lg border border-slate-200 flex items-center gap-3">
                <div className="p-2 bg-orange-50 text-orange-600 rounded-lg">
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

          <div className="lg:col-span-7 space-y-6">
            <SectionHeader
              align="left"
              pill="Leadership Spotlight"
              pillVariant="purple"
              title={`Enterprise Direction under ${companyData.owner.name}`}
              description={`Next Power System is led by ${companyData.owner.name} (${companyData.owner.title}), directing business activities across telecom PIU panel services, electric scooter conversion, UPS power manufacturing, and tailored garments.`}
              className="mb-0"
            />

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 font-mono leading-relaxed space-y-2">
              <div className="flex items-center gap-1.5 font-bold text-slate-900">
                <ShieldCheck className="w-4 h-4 text-orange-600" />
                <span>Leadership Profile Placeholder</span>
              </div>
              <p>
                Detailed background information, leadership milestones, and historical background for {companyData.owner.name} will be added upon client confirmation.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
