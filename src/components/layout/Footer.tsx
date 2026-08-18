import React from "react";
import Link from "next/link";
import { companyData } from "@/data/companyData";
import { businessDivisions } from "@/data/divisionsData";
import { piuUnitsData } from "@/data/telecomData";
import { Container } from "@/components/ui/Container";
import { Mail, Phone, MapPin, Shield, ArrowUpRight } from "lucide-react";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#08090D] text-slate-300 border-t border-slate-800/80">
      <Container size="xl" className="py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Column 1: Company Profile */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-orange-600 flex items-center justify-center text-white font-extrabold text-lg shadow-md">
                NP
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-xl text-white tracking-tight leading-none">
                  NEXT POWER
                </span>
                <span className="text-[10px] font-mono font-semibold text-orange-400 tracking-widest uppercase mt-0.5">
                  SYSTEM
                </span>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              {companyData.tagline}. Multi-business enterprise providing field engineering, power solutions, custom mobility conversions, and apparel tailoring.
            </p>

            <div className="pt-2 text-xs text-slate-400 font-mono">
              Enterprise Ownership: <span className="text-slate-200 font-semibold">{companyData.owner.name}</span> ({companyData.owner.title})
            </div>
          </div>

          {/* Column 2: Business Divisions */}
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

          {/* Column 3: Telecom PIU Units */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">
              Telecom PIU Units
            </h3>
            <ul className="space-y-2 text-sm">
              {piuUnitsData.map((unit) => (
                <li key={unit.id} className="flex items-center justify-between text-slate-400">
                  <Link href="/telecom-services" className="hover:text-cyan-400 transition-colors">
                    {unit.name}
                  </Link>
                  <span className="text-[10px] font-mono bg-[#111827] text-cyan-400 border border-cyan-900/60 px-1.5 py-0.5 rounded">
                    {unit.code}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Placeholder */}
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
            <Link href="/admin" className="hover:text-slate-300 transition-colors flex items-center gap-1">
              <Shield className="w-3 h-3 text-orange-400" />
              <span>Admin Portal</span>
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
};
