import React from "react";
import { companyData } from "@/data/companyData";
import { ContentRepository } from "@/lib/cms/cmsRepository";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ContactForm } from "@/components/common/ContactForm";
import { Mail, Phone, MapPin, Clock, ExternalLink, Navigation } from "lucide-react";

export const metadata = {
  title: "Contact Us | Next Power System",
  description:
    "Get in touch with Next Power System for telecom PIU panel maintenance, EV conversion inquiries, UPS systems, or tailored garments.",
};

export default async function ContactPage() {
  const siteSettings = await ContentRepository.getSiteSettings();
  const contactInfo = siteSettings?.contact || companyData.contactPlaceholder;

  const mapsUrl = contactInfo.googleMapsUrl?.trim();
  const embedUrl = contactInfo.googleMapsEmbedUrl?.trim();

  // Validate URLs to prevent arbitrary unsafe protocols
  const isSafeMapsUrl = mapsUrl && mapsUrl.startsWith("https://");
  const isSafeEmbedUrl = embedUrl && embedUrl.startsWith("https://");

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
                  Founder / Proprietor: <strong className="text-slate-900">{siteSettings?.company?.ownerName || companyData.owner.name}</strong>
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
                        {contactInfo.address || companyData.contactPlaceholder.address}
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
                        href={`mailto:${contactInfo.email || companyData.contactPlaceholder.email}`}
                        className="text-sm font-semibold text-purple-600 hover:underline mt-0.5 block"
                      >
                        {contactInfo.email || companyData.contactPlaceholder.email}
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
                        href={`tel:${contactInfo.phone || companyData.contactPlaceholder.phone}`}
                        className="text-sm font-semibold text-cyan-700 hover:underline mt-0.5 block"
                      >
                        {contactInfo.phone || companyData.contactPlaceholder.phone}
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
                        {contactInfo.workingHours || companyData.contactPlaceholder.workingHours}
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

          {/* GOOGLE MAPS LOCATION SECTION */}
          <div className="mt-16 pt-12 border-t border-slate-200 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-orange-600">
                  Location & Directions
                </span>
                <h3 className="text-2xl font-bold text-slate-900">
                  Visit Our Location
                </h3>
              </div>

              {isSafeMapsUrl && (
                <Button
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="md"
                  className="inline-flex items-center gap-2 rounded-xl font-semibold shadow-md"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Get Directions</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </Button>
              )}
            </div>

            {/* Interactive Embed Map or Neutral Location Status */}
            {isSafeEmbedUrl ? (
              <div className="w-full aspect-[16/9] sm:aspect-[21/9] rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden bg-slate-100 relative">
                <iframe
                  src={embedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Next Power System Google Maps Location"
                  className="w-full h-full"
                />
              </div>
            ) : isSafeMapsUrl ? (
              <Card className="p-8 bg-white border-slate-200 shadow-sm text-center space-y-4 rounded-3xl">
                <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-200 text-orange-600 flex items-center justify-center mx-auto">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="space-y-1 max-w-md mx-auto">
                  <div className="text-base font-bold text-slate-900">
                    Next Power System Location Link Available
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed font-mono">
                    Click below to open company location directions directly in Google Maps.
                  </p>
                </div>
                <div className="pt-2">
                  <Button
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="primary"
                    size="md"
                    className="inline-flex items-center gap-2 rounded-xl font-semibold"
                  >
                    <Navigation className="w-4 h-4" />
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                  </Button>
                </div>
              </Card>
            ) : (
              <Card className="p-8 bg-white border-slate-200/90 shadow-2xs text-center space-y-3 rounded-3xl">
                <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-500 flex items-center justify-center mx-auto">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="text-sm font-bold text-slate-800">
                  Google Maps Location Status
                </div>
                <p className="text-xs text-slate-500 font-mono max-w-md mx-auto">
                  Official Google Maps location link will be configured by Next Power System via the Admin CMS.
                </p>
              </Card>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
