import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { BusinessDivisionsSection } from "@/components/sections/BusinessDivisionsSection";
import { AboutPreviewSection } from "@/components/sections/AboutPreviewSection";
import { TelecomHomeSection } from "@/components/sections/TelecomHomeSection";
import { EVHomeSection } from "@/components/sections/EVHomeSection";
import { UPSHomeSection } from "@/components/sections/UPSHomeSection";
import { GarmentsHomeSection } from "@/components/sections/GarmentsHomeSection";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { LeadershipSection } from "@/components/sections/LeadershipSection";
import { EnquiryCTASection } from "@/components/sections/EnquiryCTASection";

export const metadata = {
  title: "Next Power System | Telecom, EV, UPS & Garments",
  description:
    "Next Power System (Owner: Dhanraj R.N.) provides telecom PIU services, electric scooter conversion, UPS systems, and tailored garments.",
};

export default function HomePage() {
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
      <LeadershipSection />
      <EnquiryCTASection />
    </main>
  );
}
