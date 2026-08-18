export interface UPSProductItem {
  id: string;
  name: string;
  categoryPlaceholder: string;
  description: string;
  specNotice: string;
}

export interface UPSOverviewData {
  title: string;
  tagline: string;
  description: string;
  placeholdersNotice: string;
  items: UPSProductItem[];
}
