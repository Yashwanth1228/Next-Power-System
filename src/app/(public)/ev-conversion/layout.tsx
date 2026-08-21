import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Petrol Scooter EV Conversion Services | Next Power System",
  description:
    "Convert existing petrol scooters to electric powertrain mobility with motor integration and battery fitment engineered by Next Power System.",
  alternates: {
    canonical: `${siteConfig.url}/ev-conversion`,
  },
  openGraph: {
    title: "Petrol Scooter to Electric Conversion Services",
    description: "Clean electric scooter powertrain retrofit and conversion solutions.",
    url: `${siteConfig.url}/ev-conversion`,
    images: [{ url: "/images/hero-ev.jpg", width: 1200, height: 800, alt: "EV Scooter Conversion" }],
  },
};

export default function EVLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
