export type FAQCategory =
  | "General"
  | "Telecom Services"
  | "EV Conversion"
  | "UPS Solutions"
  | "Tailored Garments"
  | "Contact & Support";

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: FAQCategory | string;
  displayOrder: number;
  active: boolean;
}

export interface FAQSectionContent {
  enabled: boolean;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  items: FAQItem[];
}
