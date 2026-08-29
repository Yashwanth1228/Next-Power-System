import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { ContentRepository } from "@/lib/cms/cmsRepository";
import { HeroSection } from "@/components/sections/HeroSection";
import { BusinessDivisionsSection } from "@/components/sections/BusinessDivisionsSection";
import { AboutPreviewSection } from "@/components/sections/AboutPreviewSection";
import { TelecomHomeSection } from "@/components/sections/TelecomHomeSection";
import { EVHomeSection } from "@/components/sections/EVHomeSection";
import { UPSHomeSection } from "@/components/sections/UPSHomeSection";
import { GarmentsHomeSection } from "@/components/sections/GarmentsHomeSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { EnquiryCTASection } from "@/components/sections/EnquiryCTASection";

export const metadata: Metadata = {
  title: "Next Power System — Telecom, EV Conversion, UPS & Garments",
  description:
    "Next Power System (Proprietor: Dhanraj R.N.) provides telecom PIU panel engineering, petrol-to-electric scooter conversions, custom UPS power manufacturing, and tailored garments.",
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    title: "Next Power System — Telecom, EV Conversion, UPS & Garments",
    description:
      "Integrated technical solutions across telecom PIU field engineering, clean EV conversions, UPS power system manufacturing, and custom garments.",
    url: siteConfig.url,
    images: [{ url: "/images/hero-telecom.jpg", width: 1200, height: 800, alt: "Next Power System" }],
  },
};

export default async function HomePage() {
  const faqSectionData = await ContentRepository.getFAQSection();

  return (
    <main>
      <HeroSection />
      <BusinessDivisionsSection />
      <AboutPreviewSection />
      <TelecomHomeSection />
      <EVHomeSection />
      <UPSHomeSection />
      <GarmentsHomeSection />
      <WhyChooseUsSection />
      <FAQSection content={faqSectionData} />
      <EnquiryCTASection />
    </main>
  );
}
