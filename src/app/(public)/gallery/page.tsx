import React from "react";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/Container";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { EnquiryCTASection } from "@/components/sections/EnquiryCTASection";

export const metadata = {
  title: "Media Gallery | Next Power System",
  description:
    "Interactive visual gallery showcasing media items across telecom PIU panel services, EV conversion, UPS systems, and garments.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        pill="Media & Documentation"
        pillVariant="cyan"
        title="Project & Operations Media Gallery"
        description="Explore visual media placeholders categorized across our four core business divisions."
        breadcrumbs={[{ label: "Gallery" }]}
      />

      <section className="py-16 sm:py-20 bg-white text-slate-900 border-b border-slate-200/90">
        <Container size="xl">
          <GalleryGrid />
        </Container>
      </section>

      <EnquiryCTASection />
    </>
  );
}
