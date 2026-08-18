export interface GarmentCollectionItem {
  id: string;
  title: string;
  categoryPlaceholder: string;
  description: string;
}

export interface GarmentsOverviewData {
  title: string;
  tagline: string;
  description: string;
  notice: string;
  items: GarmentCollectionItem[];
}
