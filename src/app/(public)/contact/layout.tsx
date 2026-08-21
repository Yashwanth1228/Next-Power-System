import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Operations & Leadership | Next Power System",
  description:
    "Get in touch with Next Power System for telecom PIU maintenance, EV scooter conversion inquiries, UPS manufacturing, or tailored garments.",
  alternates: {
    canonical: `${siteConfig.url}/contact`,
  },
  openGraph: {
    title: "Contact Next Power System — Operations & Consultations",
    description: "Discuss your technical requirements or commercial questions directly with our team.",
    url: `${siteConfig.url}/contact`,
    images: [{ url: "/images/hero-telecom.jpg", width: 1200, height: 800, alt: "Contact Next Power System" }],
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
