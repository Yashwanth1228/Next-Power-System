import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us | Next Power System — Leadership & Operations",
  description:
    "Learn about Next Power System leadership under Founder & Proprietor Dhanraj R.N., operating across telecom infrastructure, EV scooter conversion, UPS power, and custom garments.",
  alternates: {
    canonical: `${siteConfig.url}/about`,
  },
  openGraph: {
    title: "About Next Power System — Leadership & Service Dedication",
    description: "Multi-disciplinary engineering operations led by Dhanraj R.N.",
    url: `${siteConfig.url}/about`,
    images: [{ url: "/images/dhanraj-leadership.jpg", width: 1200, height: 800, alt: "Dhanraj R.N. Leadership" }],
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
