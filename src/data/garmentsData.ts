import { GarmentCollectionItem, GarmentJourneyStep, GarmentsOverviewData } from "@/types/garments";

export const garmentsPageHeroData = {
  eyebrow: "APPAREL DIVISION",
  title: "Tailored Clothing, Made for You",
  description:
    "Next Power System offers tailored clothing crafted to client specifications across our dedicated apparel business division.",
  image: "/images/hero-garments.jpg",
  imageAlt: "Tailored Clothing and Apparel Collection",
};

export const garmentsOverviewData = {
  badge: "TAILORED APPAREL DIVISION",
  statement: "Tailored Apparel Built with Personal Attention.",
  summary:
    "Next Power System operates a garments business division dedicated to selling tailored clothes crafted according to client preferences.",
  description:
    "Our apparel section focuses on providing tailored clothing solutions. Whether for individual tailored orders or specific client requirements, we maintain a focus on delivering finished garments prepared with care.",
  indicators: [
    { label: "TAILORING", sublabel: "Client Order Selection" },
    { label: "PREPARATION", sublabel: "Garment Crafting" },
    { label: "FINISHED APPAREL", sublabel: "Completed Tailored Garment" },
  ],
};

export const garmentCollectionItems: GarmentCollectionItem[] = [
  {
    id: "garment-shell-1",
    title: "Tailored Apparel Collection 01",
    categoryPlaceholder: "Tailored Garment",
    description: "Custom tailored clothing crafted according to client specifications.",
    image: "/images/hero-garments.jpg",
  },
  {
    id: "garment-shell-2",
    title: "Tailored Apparel Collection 02",
    categoryPlaceholder: "Apparel Line",
    description: "Tailored garment product offering from Next Power System.",
    image: "/images/hero-garments.jpg",
  },
  {
    id: "garment-shell-3",
    title: "Tailored Apparel Collection 03",
    categoryPlaceholder: "Custom Clothing",
    description: "Tailored apparel item prepared for client orders.",
    image: "/images/hero-garments.jpg",
  },
];

export const garmentJourneySteps: GarmentJourneyStep[] = [
  {
    stepNumber: 1,
    title: "Selection & Requirement",
    description: "Discussing client preferences and garment requirement details.",
  },
  {
    stepNumber: 2,
    title: "Garment Planning",
    description: "Preparing style specs and organizing garment crafting parameters.",
  },
  {
    stepNumber: 3,
    title: "Tailoring Preparation",
    description: "Setting up fabric cutting and structural assembly layout.",
  },
  {
    stepNumber: 4,
    title: "Stitching & Assembly",
    description: "Executing precise tailoring, stitching, and component assembly.",
  },
  {
    stepNumber: 5,
    title: "Finished Delivery",
    description: "Final quality inspection, pressing, and client garment delivery.",
  },
];

export const garmentsCraftsmanshipData = {
  badge: "GARMENT CRAFTSMANSHIP",
  title: "From Fabric to Finished Garment",
  description:
    "Our garments division approaches clothing creation with structured tailoring procedures, focusing on delivering clean, well-finished apparel for every client order.",
  highlights: [
    "Dedicated tailored clothing production line",
    "Attentive stitching & finishing verification",
    "Custom order handling based on client requirements",
  ],
};

export const garmentsCtaData = {
  eyebrow: "CONNECT WITH OUR GARMENTS TEAM",
  title: "Looking for Tailored Clothing?",
  description:
    "Connect with Next Power System to discuss your tailored garment requirements or explore our apparel division offerings.",
  primaryButtonLabel: "Get in Touch",
  secondaryButtonLabel: "Discuss Requirements",
};

export const garmentsData: GarmentsOverviewData = {
  title: garmentsPageHeroData.title,
  tagline: "Custom Clothing Offerings",
  description: garmentsOverviewData.description,
  notice:
    "Specific garment categories, product lines, fabric options, size listings, and pricing will be published upon client catalog confirmation.",
  items: garmentCollectionItems,
};
