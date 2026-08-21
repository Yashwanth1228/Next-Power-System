import React from "react";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { EnquiryCTASection } from "@/components/sections/EnquiryCTASection";

export const metadata = {
  title: "Next Power System | Media Gallery",
  description:
    "A visual look at Next Power System's telecom services, EV conversion, UPS solutions, tailored garments, and corporate activities.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        pill="OUR GALLERY"
        pillVariant="cyan"
        title="Inside Next Power System"
        description="Explore visual media across our four core business divisions: Telecom Services, EV Scooter Conversion, UPS Solutions, and Tailored Garments."
        breadcrumbs={[{ label: "Gallery" }]}
      />

      <section className="py-16 sm:py-24 bg-white text-slate-900 border-b border-slate-200/90">
        <Container size="xl">
          <GalleryGrid />
        </Container>
      </section>

      <EnquiryCTASection />
    </>
  );
}
