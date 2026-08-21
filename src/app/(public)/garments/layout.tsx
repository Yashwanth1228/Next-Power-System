import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Custom Tailored Garments & Apparel Services | Next Power System",
  description:
    "Precision custom tailored garments and corporate apparel solutions manufactured to specifications by Next Power System.",
  alternates: {
    canonical: `${siteConfig.url}/garments`,
  },
  openGraph: {
    title: "Tailored Garments & Custom Apparel Craftsmanship",
    description: "Custom tailored garments crafted with quality materials and technical precision.",
    url: `${siteConfig.url}/garments`,
    images: [{ url: "/images/hero-garments.jpg", width: 1200, height: 800, alt: "Tailored Garments" }],
  },
};

export default function GarmentsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
