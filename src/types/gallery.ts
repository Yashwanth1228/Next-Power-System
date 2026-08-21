export type GalleryCategory = "all" | "telecom" | "ev" | "ups" | "garments" | "corporate";

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "all">;
  categoryLabel: string;
  description: string;
  image: string;
  alt: string;
  isPlaceholder?: boolean;
  featured?: boolean;
}
