import React from "react";
import { companyData } from "@/data/companyData";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { ContactForm } from "@/components/common/ContactForm";
import { Mail, Phone, MapPin, Clock } from "lucide-react";

export const metadata = {
  title: "Contact Us | Next Power System",
  description:
    "Get in touch with Next Power System for telecom PIU panel maintenance, EV conversion inquiries, UPS systems, or tailored garments.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        pill="Direct Communication"
        pillVariant="orange"
        title="Contact Next Power System"
        description="Discuss your service requirements, technical inquiries, or commercial questions with our team."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="py-16 bg-[#F8FAFC] text-slate-900 border-b border-slate-200 tech-grid-light">
        <Container size="xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Contact Information Cards */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-orange-600">
                  Head Office & Operations
                </span>
                <h2 className="text-2xl font-bold text-slate-900">
                  Leadership Contact & Support
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed font-mono">
                  Founder / Proprietor: <strong className="text-slate-900">{companyData.owner.name}</strong>
                </p>
              </div>

              <div className="space-y-4">
                <Card className="p-4 bg-white border-slate-200 shadow-sm">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-orange-50 border border-orange-200 text-orange-600 rounded-lg shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                        Registered Address
                      </div>
                      <div className="text-sm font-semibold text-slate-900 mt-0.5">
                        {companyData.contactPlaceholder.address}
                      </div>
                    </div>
                  </div>
                </Card>

                <Card className="p-4 bg-white border-slate-200 shadow-sm">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-purple-50 border border-purple-200 text-purple-600 rounded-lg shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                        Email Inquiry
                      </div>
                      <a
                        href={`mailto:${companyData.contactPlaceholder.email}`}
                        className="text-sm font-semibold text-purple-600 hover:underline mt-0.5 block"
                      >
                        {companyData.contactPlaceholder.email}
                      </a>
                    </div>
                  </div>
                </Card>

                <Card className="p-4 bg-white border-slate-200 shadow-sm">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-cyan-50 border border-cyan-200 text-cyan-600 rounded-lg shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                        Phone Contact
                      </div>
                      <a
                        href={`tel:${companyData.contactPlaceholder.phone}`}
                        className="text-sm font-semibold text-cyan-700 hover:underline mt-0.5 block"
                      >
                        {companyData.contactPlaceholder.phone}
                      </a>
                    </div>
                  </div>
                </Card>

                <Card className="p-4 bg-white border-slate-200 shadow-sm">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-slate-100 border border-slate-200 text-slate-600 rounded-lg shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                        Working Hours
                      </div>
                      <div className="text-sm font-semibold text-slate-800 mt-0.5 font-mono">
                        {companyData.contactPlaceholder.workingHours}
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>

            {/* Client-side Validated Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
