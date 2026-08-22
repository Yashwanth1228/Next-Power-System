export interface CompanyInfo {
  name: string;
  tagline: string;
  owner: {
    name: string;
    title: string;
  };
  contactPlaceholder: {
    email: string;
    phone: string;
    address: string;
    workingHours: string;
    googleMapsUrl?: string;
    googleMapsEmbedUrl?: string;
  };
  socialPlaceholders: {
    platform: string;
    url: string;
  }[];
}
