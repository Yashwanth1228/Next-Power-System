import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Project & Operations Gallery | Next Power System",
  description:
    "Explore official visual media showcasing Next Power System operations across telecom PIU maintenance, EV retrofits, UPS manufacturing, and garments.",
  alternates: {
    canonical: `${siteConfig.url}/gallery`,
  },
  openGraph: {
    title: "Next Power System — Project Operations Showcase Gallery",
    description: "Visual gallery of telecom, EV conversion, UPS power, and garment projects.",
    url: `${siteConfig.url}/gallery`,
    images: [{ url: "/images/hero-telecom.jpg", width: 1200, height: 800, alt: "Next Power System Gallery" }],
  },
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
