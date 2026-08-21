export interface UPSProductItem {
  id: string;
  name: string;
  categoryPlaceholder: string;
  description: string;
  specNotice: string;
}

export interface UPSSpecificationField {
  label: string;
  value: string;
  status: "pending_client_data" | "confirmed";
}

export const upsPageHeroData = {
  eyebrow: "UPS SOLUTIONS DIVISION",
  title: "UPS Solutions for Reliable Power Protection",
  description:
    "Next Power System engineers, manufactures, and supplies Uninterrupted Power Supply (UPS) systems designed to maintain continuous electrical operation for critical equipment.",
  image: "/images/hero-ups.jpg",
  imageAlt: "UPS System Power Backup Infrastructure",
};

export const upsOverviewData = {
  badge: "POWER CONTINUITY SOLUTIONS",
  statement: "Power Protection Built for Operational Continuity.",
  summary:
    "Next Power System manufactures and supplies Uninterrupted Power Supply (UPS) systems to meet backup power requirements across commercial and industrial applications.",
  description:
    "Our UPS division focuses on building power backup equipment and supplying UPS units tailored to customer requirements. We provide power backup infrastructure designed to maintain operational continuity during power grid fluctuations or outages.",
  scopeIndicators: [
    { label: "01 UPS MANUFACTURING", sublabel: "In-House Assembly & Quality" },
    { label: "02 COMMERCIAL SALES", sublabel: "Direct System Supply" },
  ],
};

export const upsManufacturingData = {
  badge: "MANUFACTURING CAPABILITY",
  title: "UPS Manufacturing & Assembly Division",
  description:
    "Next Power System operates an in-house assembly and integration process for building Uninterrupted Power Supply (UPS) systems. Our technical team integrates power electronics, transformer assemblies, and enclosure housing to build reliable UPS units.",
  highlights: [
    "Integrated power electronics & circuit assembly",
    "Pre-delivery electrical performance testing",
    "Customized enclosure & mounting setups",
  ],
};

export const upsCategoryItems: UPSProductItem[] = [
  {
    id: "ups-category-1",
    name: "UPS Power Systems",
    categoryPlaceholder: "Manufactured System",
    description: "Uninterrupted power supply units built and assembled for critical power protection.",
    specNotice: "Capacity & datasheet pending client confirmation.",
  },
  {
    id: "ups-category-2",
    name: "Backup Power Solutions",
    categoryPlaceholder: "Commercial Supply",
    description: "Power backup system configurations supplied to client power requirements.",
    specNotice: "Capacity & datasheet pending client confirmation.",
  },
  {
    id: "ups-category-3",
    name: "Battery Power Backup Systems",
    categoryPlaceholder: "Power Storage Unit",
    description: "Integrated battery backup power units for equipment continuity.",
    specNotice: "Capacity & datasheet pending client confirmation.",
  },
];

export const upsSpecificationsList: UPSSpecificationField[] = [
  { label: "Rated Capacity (kVA / VA)", value: "Details to be updated by Next Power System", status: "pending_client_data" },
  { label: "UPS System Topology", value: "Details to be updated by Next Power System", status: "pending_client_data" },
  { label: "Input Voltage Range", value: "Details to be updated by Next Power System", status: "pending_client_data" },
  { label: "Output Voltage & Frequency", value: "Details to be updated by Next Power System", status: "pending_client_data" },
  { label: "Battery Configuration", value: "Details to be updated by Next Power System", status: "pending_client_data" },
  { label: "System Efficiency", value: "Details to be updated by Next Power System", status: "pending_client_data" },
  { label: "Estimated Backup Runtime", value: "Details to be updated by Next Power System", status: "pending_client_data" },
  { label: "Warranty & Support Terms", value: "Details to be updated by Next Power System", status: "pending_client_data" },
];

export const upsProtectionConcepts = [
  {
    title: "Power Continuity",
    description: "Helps maintain continuous electrical power during grid supply interruptions.",
    icon: "Zap",
  },
  {
    title: "Electrical Protection",
    description: "Buffers connected equipment from utility power fluctuations and outages.",
    icon: "ShieldCheck",
  },
  {
    title: "Equipment Support",
    description: "Provides backup electrical power storage for essential machinery and devices.",
    icon: "BatteryCharging",
  },
  {
    title: "Operational Reliability",
    description: "Built and tested to ensure dependable backup power performance.",
    icon: "CheckCircle2",
  },
];

export const upsCtaData = {
  eyebrow: "CONNECT WITH OUR POWER ENGINEERS",
  title: "Looking for a UPS Solution?",
  description:
    "Connect with Next Power System to discuss your backup power requirement or explore our UPS manufacturing and supply capabilities.",
  primaryButtonLabel: "Get in Touch",
  secondaryButtonLabel: "Discuss Requirement",
};

export const upsData = {
  title: upsPageHeroData.title,
  tagline: "Uninterrupted Power Solutions",
  description: upsOverviewData.description,
  placeholdersNotice:
    "Official UPS models, capacities (kVA/VA), technical data sheets, battery options, warranty terms, and pricing details are pending client confirmation.",
  items: upsCategoryItems,
};
