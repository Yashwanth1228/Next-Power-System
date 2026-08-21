import { TelecomServiceItem } from "@/types/service";

export interface TelecomPiuUnit {
  id: string;
  code: string;
  name: string;
  accent: "blue" | "cyan" | "emerald" | "orange" | "purple";
  description: string;
}

export interface TelecomWorkflowStep {
  stepNumber: number;
  title: string;
  description: string;
}

export const telecomPageHeroData = {
  eyebrow: "TELECOM DIVISION",
  title: "Telecom Infrastructure Support & Technical Services",
  description:
    "Next Power System provides specialized field engineering, preventive maintenance contracts, trained engineer troubleshooting, panel performance health audits, and spares supply for PIU (Power Interface Unit) panels across telecom tower sites.",
  image: "/images/hero-telecom.jpg",
  imageAlt: "Telecom Infrastructure Power Interface Unit Panel Engineering",
};

export const telecomOverviewData = {
  badge: "FIELD ENGINEERING EXCELLENCE",
  title: "Specialized Field Technical Support for Telecom Tower Infrastructure",
  summary:
    "Next Power System delivers dedicated technical services to maintain seamless power availability for critical mobile network infrastructure.",
  description:
    "Our field engineering services encompass comprehensive inspection visits, diagnostic fault troubleshooting, structured preventive maintenance contracts (SLAs), and genuine spares supply for Power Interface Units (PIU). We work directly with site operations teams to minimize power breakdown downtime and preserve equipment reliability.",
  indicators: [
    { label: "01 PIU PANEL ENGINEERING", sublabel: "Unit Support & Maintenance" },
    { label: "02 TROUBLESHOOTING", sublabel: "Trained Engineer Diagnostics" },
    { label: "03 PREVENTIVE MAINTENANCE", sublabel: "Scheduled Inspection Visits" },
    { label: "04 SPARES SUPPLY", sublabel: "Genuine Components & Spares" },
  ],
};

export const piuUnitsData: TelecomPiuUnit[] = [
  {
    id: "pmu",
    code: "PMU",
    name: "Power Management Unit",
    accent: "blue",
    description: "Centralized monitoring and power management interface for mobile tower installations.",
  },
  {
    id: "pu",
    code: "PU",
    name: "Power Unit",
    accent: "cyan",
    description: "Primary electrical power supply unit engineered for reliable tower operation.",
  },
  {
    id: "psu",
    code: "PSU",
    name: "Power Sharing Unit",
    accent: "emerald",
    description: "Intelligent load management and power distribution unit across multi-tenant telecom towers.",
  },
  {
    id: "acpdb",
    code: "ACPDB",
    name: "AC Power Distribution Board",
    accent: "orange",
    description: "High-capacity AC power distribution panel with protective surge and circuit management.",
  },
  {
    id: "ipu",
    code: "IPU",
    name: "Interface Power Unit",
    accent: "purple",
    description: "Signal and power interfacing unit for seamless telecom shelter integration.",
  },
];

export const telecomServicesList: TelecomServiceItem[] = [
  {
    id: "preventive-maintenance",
    name: "Preventive Maintenance Contracts & Services",
    category: "service_offering",
    description: "Structured maintenance SLA contracts to prevent operational downtime and extend panel lifespan.",
  },
  {
    id: "inspection-visits",
    name: "Planned Inspection & Maintenance Visits",
    category: "service_offering",
    description: "Scheduled field visits by trained engineers for comprehensive physical and electrical verification.",
  },
  {
    id: "troubleshooting",
    name: "Troubleshooting by Trained Engineers",
    category: "service_offering",
    description: "Expert diagnostic fault resolution for complex PIU panel anomalies and electrical faults.",
  },
  {
    id: "performance-audits",
    name: "Panel Performance Audits",
    category: "service_offering",
    description: "Quantitative power efficiency and load distribution evaluation for active telecom sites.",
  },
  {
    id: "emergency-breakdown",
    name: "Emergency Breakdown Response",
    category: "service_offering",
    description: "Rapid deployment engineering team for immediate breakdown resolution and site restoration.",
  },
  {
    id: "guidance-operation",
    name: "Guidance for Panel Maintenance & Operation",
    category: "service_offering",
    description: "Technical advisory and operational protocols for site technicians and infrastructure teams.",
  },
  {
    id: "health-check",
    name: "Comprehensive Panel Health-Check Audits",
    category: "service_offering",
    description: "Full spectrum diagnostic audits covering insulation, thermography, circuit protection, and unit load status.",
  },
  {
    id: "spares-supply",
    name: "Supply of Spares & Consumables for PIU Units",
    category: "service_offering",
    description: "Genuine replacement parts, components, and consumable supplies for all PIU power units.",
  },
];

export const telecomWorkflowData: TelecomWorkflowStep[] = [
  {
    stepNumber: 1,
    title: "Site Inspection Visit",
    description: "Trained engineers conduct thorough physical and electrical inspections of PIU panel assemblies.",
  },
  {
    stepNumber: 2,
    title: "Diagnostic Assessment",
    description: "Comprehensive panel health audits evaluating power load, thermography, and circuit integrity.",
  },
  {
    stepNumber: 3,
    title: "Technical Troubleshooting",
    description: "Immediate fault resolution, component repair, or genuine spares replacement for active units.",
  },
  {
    stepNumber: 4,
    title: "Verification & Audit Report",
    description: "Post-service operational testing and transparent health-check documentation for site records.",
  },
  {
    stepNumber: 5,
    title: "Preventive SLA Support",
    description: "Ongoing scheduled preventive maintenance routines to ensure continuous uninterrupted operation.",
  },
];

export const telecomCtaData = {
  eyebrow: "CONNECT WITH OUR TELECOM ENGINEERS",
  title: "Looking for Telecom Service Support?",
  description:
    "Contact Next Power System to discuss preventive maintenance contracts, panel health audits, or emergency technical support for your tower infrastructure.",
  primaryButtonLabel: "Get in Touch",
  secondaryButtonLabel: "Contact Support",
};
