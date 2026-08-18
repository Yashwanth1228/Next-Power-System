"use client";

import React, { useState } from "react";
import { piuUnitsData, telecomServicesList } from "@/data/telecomData";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { Radio, Zap, BatteryCharging, Scissors, Check, ArrowRight } from "lucide-react";

export const FeaturedSolutionsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"telecom" | "ev" | "ups" | "garments">("telecom");

  const tabs = [
    { id: "telecom", label: "Telecom PIU Services", icon: Radio },
    { id: "ev", label: "EV Conversion", icon: Zap },
    { id: "ups", label: "UPS Systems", icon: BatteryCharging },
    { id: "garments", label: "Tailored Garments", icon: Scissors },
  ] as const;

  return (
    <section className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <Container size="xl">
        <SectionHeader
          pill="Technical Solutions"
          title="Featured Services & Product Capabilities"
          description="Explore our specialized offerings engineered for industrial telecom power, clean mobility conversions, power protection, and tailored garments."
        />

        {/* Tab Selection Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600",
                  isActive
                    ? "bg-blue-900 text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                )}
              >
                <Icon className={cn("w-4 h-4", isActive ? "text-blue-300" : "text-slate-500")} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Display */}
        {activeTab === "telecom" && (
          <div className="space-y-8">
            <div className="p-4 bg-blue-50/60 border border-blue-200/80 rounded-xl flex items-center justify-between flex-wrap gap-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  PIU (Power Interface Unit) Specialized Panels & Field Support
                </h3>
                <p className="text-xs text-slate-600 mt-0.5">
                  Complete technical maintenance, audits, and unit spares supply for telecom towers.
                </p>
              </div>
              <Button href="/telecom-services" variant="primary" size="sm">
                View All PIU Services
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            </div>

            {/* PIU Units Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {piuUnitsData.map((unit) => (
                <Card key={unit.id} className="bg-slate-50 border-slate-200">
                  <CardHeader className="p-4">
                    <div className="text-xs font-mono font-bold text-blue-700 bg-blue-100 inline-block px-2 py-0.5 rounded w-fit mb-2">
                      {unit.code}
                    </div>
                    <CardTitle className="text-sm font-bold">{unit.name}</CardTitle>
                    <CardDescription className="text-xs mt-1 text-slate-600 line-clamp-3">
                      {unit.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>

            {/* Telecom Field Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {telecomServicesList.slice(0, 4).map((service) => (
                <Card key={service.id} className="bg-white border-slate-200">
                  <CardHeader className="p-4">
                    <div className="w-7 h-7 rounded bg-blue-50 text-blue-600 flex items-center justify-center mb-2">
                      <Check className="w-4 h-4" />
                    </div>
                    <CardTitle className="text-sm font-bold text-slate-900">
                      {service.name}
                    </CardTitle>
                    <CardDescription className="text-xs mt-1 text-slate-600">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === "ev" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-200">
            <div className="space-y-4">
              <Badge variant="ev" className="uppercase">Clean Electric Mobility</Badge>
              <h3 className="text-2xl font-bold text-slate-900">
                Petrol Scooter to Battery/Electric Scooter Conversion
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We engineered custom retrofit conversion services that transform conventional petrol scooters into eco-friendly electric vehicles by integrating electric motors and battery packs.
              </p>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Petrol powertrain removal & electric motor fitment</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Battery pack integration & power wiring setup</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Technical feasibility inspection & conversion consultation</span>
                </li>
              </ul>
              <div className="pt-2">
                <Button href="/ev-conversion" variant="primary" size="md">
                  Inquire EV Conversion
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>

            <div className="bg-slate-900 rounded-xl p-6 text-white border border-slate-800 space-y-3">
              <span className="text-xs font-mono text-emerald-400">Notice on Specifications</span>
              <p className="text-xs text-slate-300 leading-relaxed">
                Detailed technical specifications (motor power rating, battery capacity, range per charge, and conversion pricing) will be published following official client verification.
              </p>
            </div>
          </div>
        )}

        {activeTab === "ups" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-200">
            <div className="space-y-4">
              <Badge variant="cyan" className="uppercase">Power Engineering</Badge>
              <h3 className="text-2xl font-bold text-slate-900">
                UPS Manufacturing & Industrial Sales
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Next Power System manufactures and supplies Uninterrupted Power Supply (UPS) units designed to safeguard critical commercial operations and sensitive technical infrastructure.
              </p>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-sky-600" />
                  <span>Custom commercial & industrial UPS assembly</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-sky-600" />
                  <span>Direct sales and power protection engineering</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-sky-600" />
                  <span>Supply, testing & ongoing field maintenance support</span>
                </li>
              </ul>
              <div className="pt-2">
                <Button href="/ups-solutions" variant="primary" size="md">
                  Explore UPS Solutions
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>

            <div className="bg-slate-900 rounded-xl p-6 text-white border border-slate-800 space-y-3">
              <span className="text-xs font-mono text-sky-400">Model Specifications Notice</span>
              <p className="text-xs text-slate-300 leading-relaxed">
                Exact UPS capacities, battery bank options, warranty terms, and pricing details will be updated once client technical data sheets are confirmed.
              </p>
            </div>
          </div>
        )}

        {activeTab === "garments" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-slate-50 p-6 sm:p-8 rounded-2xl border border-slate-200">
            <div className="space-y-4">
              <Badge variant="default" className="uppercase">Apparel Division</Badge>
              <h3 className="text-2xl font-bold text-slate-900">
                Tailored Garments & Apparel Solutions
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Dedicated garment division delivering customized apparel crafted to client specifications with emphasis on material quality and precise fitting.
              </p>
              <ul className="space-y-2 text-sm text-slate-700">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-slate-700" />
                  <span>Custom garment tailoring to order</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-slate-700" />
                  <span>Fabric selection & fitting precision</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-slate-700" />
                  <span>Commercial & specialized apparel orders</span>
                </li>
              </ul>
              <div className="pt-2">
                <Button href="/garments" variant="primary" size="md">
                  Inquire Garments
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>

            <div className="bg-slate-900 rounded-xl p-6 text-white border border-slate-800 space-y-3">
              <span className="text-xs font-mono text-slate-400">Catalog Information</span>
              <p className="text-xs text-slate-300 leading-relaxed">
                Specific garment categories, wholesale/retail options, and catalog listings will be published after client confirmation.
              </p>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
};
