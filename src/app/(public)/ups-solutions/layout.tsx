import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "UPS Power Backup System Manufacturing & Sales | Next Power System",
  description:
    "Commercial and industrial Uninterrupted Power Supply (UPS) assembly, power backup systems, and customized manufacturing by Next Power System.",
  alternates: {
    canonical: `${siteConfig.url}/ups-solutions`,
  },
  openGraph: {
    title: "UPS System Manufacturing & Industrial Power Backup",
    description: "Customized UPS units for commercial and critical application power protection.",
    url: `${siteConfig.url}/ups-solutions`,
    images: [{ url: "/images/hero-ups.jpg", width: 1200, height: 800, alt: "UPS Solutions" }],
  },
};

export default function UPSLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
