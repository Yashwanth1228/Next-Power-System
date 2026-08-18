import { TelecomServiceItem } from "@/types/service";

export const piuUnitsData: TelecomServiceItem[] = [
  {
    id: "pmu",
    code: "PMU",
    name: "Power Management Unit",
    category: "piu_unit",
    description: "Centralized monitoring and power management interface for mobile tower installations.",
  },
  {
    id: "pu",
    code: "PU",
    name: "Power Unit",
    category: "piu_unit",
    description: "Primary electrical power supply unit engineered for reliable tower operation.",
  },
  {
    id: "psu",
    code: "PSU",
    name: "Power Sharing Unit",
    category: "piu_unit",
    description: "Intelligent load management and power distribution unit across multi-tenant telecom towers.",
  },
  {
    id: "acpdb",
    code: "ACPDB",
    name: "AC Power Distribution Board",
    category: "piu_unit",
    description: "High-capacity AC power distribution panel with protective surge and circuit management.",
  },
  {
    id: "ipu",
    code: "IPU",
    name: "Interface Power Unit",
    category: "piu_unit",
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
