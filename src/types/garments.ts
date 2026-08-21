export interface GarmentCollectionItem {
  id: string;
  title: string;
  categoryPlaceholder: string;
  description: string;
  image?: string;
}

export interface GarmentJourneyStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface GarmentsOverviewData {
  title: string;
  tagline: string;
  description: string;
  notice: string;
  items: GarmentCollectionItem[];
}
