import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Next Power System — Integrated Engineering & Power Solutions",
    template: "%s | Next Power System",
  },
  description:
    "Next Power System (Owner: Dhanraj R.N.) operates across telecom tower PIU panel services, EV scooter conversion, UPS power manufacturing, and tailored garments.",
  keywords: [
    "Next Power System",
    "Dhanraj R.N.",
    "Telecom PIU Services",
    "PMU Power Management Unit",
    "PU Power Unit",
    "PSU Power Sharing Unit",
    "ACPDB AC Power Distribution Board",
    "IPU Interface Power Unit",
    "EV Scooter Conversion",
    "Electric Scooter Retrofit",
    "UPS Manufacturing",
    "Tailored Garments",
  ],
  authors: [{ name: "Next Power System" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nextpowersystem.com",
    title: "Next Power System — Technical & Engineering Solutions",
    description:
      "Enterprise solutions in telecom PIU panel audits, clean EV conversions, UPS power manufacturing, and custom garments.",
    siteName: "Next Power System",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900">
        <Navbar />
        <div className="flex-1 w-full">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
