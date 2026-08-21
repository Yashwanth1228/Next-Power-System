import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Telecom Tower PIU Panel Maintenance Services | Next Power System",
  description:
    "Field maintenance, component verification, and engineering audits for Telecom PIU panels (PMU, PU, PSU, ACPDB, IPU) led by Next Power System.",
  alternates: {
    canonical: `${siteConfig.url}/telecom-services`,
  },
  openGraph: {
    title: "Telecom PIU Panel Maintenance & Technical Audits",
    description: "Preventative field service and inspection routines for telecom power interface units.",
    url: `${siteConfig.url}/telecom-services`,
    images: [{ url: "/images/hero-telecom.jpg", width: 1200, height: 800, alt: "Telecom PIU Panel Maintenance" }],
  },
};

export default function TelecomLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
