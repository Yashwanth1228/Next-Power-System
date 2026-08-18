export type GalleryCategory = "all" | "telecom" | "ev" | "ups" | "garments";

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  categoryLabel: string;
  description: string;
  mediaPlaceholderLabel: string;
}
