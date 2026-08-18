export interface HeroSlide {
  id: string;
  divisionId: string;
  eyebrow: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  accent: "telecom" | "ev" | "ups" | "garments";
  badgeVariant: "cyan" | "ev" | "orange" | "purple";
  ctaLabel: string;
  ctaHref: string;
  chips: Array<{ label: string; iconName: string }>;
}

export const heroSlidesData: HeroSlide[] = [
  {
    id: "telecom",
    divisionId: "telecom-services",
    eyebrow: "TELECOM INFRASTRUCTURE DIVISION",
    title: "Powering Technical Reliability for Telecom Towers",
    description:
      "Field engineering, planned inspection visits, and panel maintenance services for PMU, PU, PSU, ACPDB, and IPU units across mobile tower infrastructure.",
    imageUrl: "/images/hero-telecom.jpg",
    imageAlt: "Telecom PIU Panel Maintenance and Field Engineering",
    accent: "telecom",
    badgeVariant: "cyan",
    ctaLabel: "Explore Telecom Services",
    ctaHref: "/telecom-services",
    chips: [
      { label: "PMU & IPU Units", iconName: "Radio" },
      { label: "Preventive Audits", iconName: "ShieldCheck" },
      { label: "Engineered Spares", iconName: "Wrench" },
    ],
  },
  {
    id: "ev",
    divisionId: "ev-conversion",
    eyebrow: "CLEAN MOBILITY RETROFIT",
    title: "Petrol Scooter to Electric Scooter Conversion",
    description:
      "Transforming petrol two-wheelers into battery/electric scooters by retrofitting an electric motor, battery pack, and power controller.",
    imageUrl: "/images/hero-ev.jpg",
    imageAlt: "Electric Scooter Retrofit and Motor Fitting Showcase",
    accent: "ev",
    badgeVariant: "ev",
    ctaLabel: "Explore EV Conversion",
    ctaHref: "/ev-conversion",
    chips: [
      { label: "Engine Removal", iconName: "Zap" },
      { label: "Electric Motor Fitment", iconName: "Cpu" },
      { label: "Battery Pack Setup", iconName: "BatteryCharging" },
    ],
  },
  {
    id: "ups",
    divisionId: "ups-solutions",
    eyebrow: "BACKUP POWER MANUFACTURING",
    title: "UPS Systems Built for Industrial & Commercial Needs",
    description:
      "Assembling, building, and supplying Uninterrupted Power Supply (UPS) systems to meet client backup power and operational requirements.",
    imageUrl: "/images/hero-ups.jpg",
    imageAlt: "Uninterrupted Power Supply (UPS) Unit Assembly and Sales",
    accent: "ups",
    badgeVariant: "orange",
    ctaLabel: "Explore UPS Solutions",
    ctaHref: "/ups-solutions",
    chips: [
      { label: "In-House Assembly", iconName: "Zap" },
      { label: "Quality Verification", iconName: "CheckCircle2" },
      { label: "Direct Supply", iconName: "Building2" },
    ],
  },
  {
    id: "garments",
    divisionId: "garments",
    eyebrow: "PRECISION APPAREL DIVISION",
    title: "Tailored Clothing & Custom Apparel Solutions",
    description:
      "Crafting and selling tailored garments made to client specifications with professional finishing and quality materials.",
    imageUrl: "/images/hero-garments.jpg",
    imageAlt: "Tailored Garments and Custom Apparel Craftsmanship",
    accent: "garments",
    badgeVariant: "purple",
    ctaLabel: "Explore Tailored Garments",
    ctaHref: "/garments",
    chips: [
      { label: "Custom Fitment", iconName: "Scissors" },
      { label: "Client Specifications", iconName: "FileCheck" },
      { label: "Quality Finishing", iconName: "Sparkles" },
    ],
  },
];
