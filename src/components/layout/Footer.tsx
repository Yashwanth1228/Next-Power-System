import React from "react";
import Link from "next/link";
import { companyData } from "@/data/companyData";
import { businessDivisions } from "@/data/divisionsData";
import { Container } from "@/components/ui/Container";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { title: "Home", href: "/" },
    { title: "About Us", href: "/about" },
    { title: "Project Gallery", href: "/gallery" },
    { title: "Contact Us", href: "/contact" },
  ];

  return (
    <footer className="bg-[#08090D] text-slate-300 border-t border-slate-800/80">
      <Container size="xl" className="py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Column 1: Company Profile */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-white rounded-xl shadow-md inline-block">
                <img
                  src="/images/logo.png"
                  alt="Next Power System — Delivering Value Through Service Excellence"
                  className="h-12 w-auto object-contain"
                />
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              {companyData.tagline}. Multi-business enterprise providing field engineering, power solutions, custom mobility conversions, and apparel tailoring.
            </p>

            <div className="pt-2 text-xs text-slate-400 font-mono">
              Enterprise Ownership: <span className="text-slate-200 font-semibold">{companyData.owner.name}</span> ({companyData.owner.title})
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="hover:text-orange-400 text-slate-400 transition-colors flex items-center gap-1 group"
                  >
                    <span>{link.title}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-orange-400" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Business Divisions */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
              Business Divisions
            </h3>
            <ul className="space-y-2 text-sm">
              {businessDivisions.map((division) => (
                <li key={division.id}>
                  <Link
                    href={division.href}
                    className="hover:text-orange-400 text-slate-400 transition-colors flex items-center gap-1 group"
                  >
                    <span>{division.title}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-orange-400" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Corporate Enquiries */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
              Corporate Enquiries
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                <span>{companyData.contactPlaceholder.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-purple-400 shrink-0" />
                <a
                  href={`mailto:${companyData.contactPlaceholder.email}`}
                  className="hover:text-white transition-colors"
                >
                  {companyData.contactPlaceholder.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
                <a
                  href={`tel:${companyData.contactPlaceholder.phone}`}
                  className="hover:text-white transition-colors"
                >
                  {companyData.contactPlaceholder.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {currentYear} Next Power System. All rights reserved. Registered Enterprise.
          </div>

          <div className="flex items-center gap-6">
            <Link href="/contact" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <Link href="/contact" className="hover:text-slate-300 transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
};
