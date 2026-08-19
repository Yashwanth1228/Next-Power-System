export type DivisionAccent = "telecom" | "ev" | "ups" | "garments";

export interface BusinessDivision {
  id: string;
  slug: string;
  numberTag: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  href: string;
  iconName: string;
  image: string;
  imageAlt: string;
  accent: DivisionAccent;
  badge?: string;
  ctaLabel: string;
  keyHighlights: string[];
}
