import { HeroSlide } from "@/data/heroData";
import { AdminRole } from "@/types/admin";
export type { FAQSectionContent, FAQItem, FAQCategory } from "@/types/faq";

export type MediaCategory = "telecom" | "ev" | "ups" | "garments" | "corporate" | "other" | "all" | string;
export type DivisionStatus = "published" | "draft" | "archived" | string;
export type GarmentProductStatus = "published" | "draft" | "archived" | string;
export type GalleryItemStatus = "published" | "draft" | "archived" | string;
export type UPSProductCMS = any;

export interface HomepageContentData {
  hero?: any;
  divisionsOverview?: any;
  aboutPreview?: any;
  whyChooseUs?: any;
  featuredSolutions?: any;
  ctaSection?: any;
  [key: string]: any;
}

export interface AboutPageContentData {
  hero?: any;
  intro?: any;
  overview?: any;
  vision?: any;
  mission?: any;
  leadership?: any;
  divisionsOverview?: any;
  philosophy?: any;
  visionMission?: any;
  cta?: any;
  [key: string]: any;
}

export interface BusinessDivisionCMS {
  id: string;
  key?: string;
  slug?: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  numberTag?: string;
  accent?: any;
  badgeText?: string;
  heroImageRef?: string;
  href?: string;
  ctaLabel?: string;
  iconName?: string;
  image?: string;
  keyHighlights?: string[];
  displayOrder: number;
  active?: boolean;
  status?: any;
  [key: string]: any;
}

export interface NavigationSubItemCMS {
  id: string;
  title: string;
  href: string;
  description: string;
  iconName: string;
  displayOrder: number;
  active: boolean;
}

export interface NavigationItemCMS {
  id: string;
  title: string;
  href: string;
  isExternal?: boolean;
  subItems?: NavigationSubItemCMS[];
  children?: NavigationSubItemCMS[];
  displayOrder: number;
  active: boolean;
}

export interface SiteSettingsCMS {
  company: {
    name: string;
    ownerName: string;
    ownerTitle: string;
    tagline: string;
    logoRef: string;
    faviconRef: string;
  };
  contact: {
    email: string;
    phone: string;
    address: string;
    workingHours: string;
    isUnconfirmedNotice?: boolean;
    googleMapsUrl?: string;
    googleMapsEmbedUrl?: string;
  };
  social: {
    linkedin?: string;
    instagram?: string;
    facebook?: string;
    youtube?: string;
  };
}

export interface TelecomUnitCMS {
  id: string;
  code: string;
  name: string;
  accent: string;
  shortDescription: string;
  detailedDescription: string;
  imageRef: string;
  displayOrder: number;
  status: any;
}

export interface TelecomServiceCMS {
  id: string;
  name: string;
  description?: string;
  iconName: string;
  imageRef?: string;
  category?: string;
  shortDescription?: string;
  detailedDescription?: string;
  ctaText?: string;
  ctaLink?: string;
  featured?: boolean;
  displayOrder: number;
  status: any;
}

export interface EVConversionContentData {
  hero?: any;
  overview?: any;
  conceptSteps?: any;
  processSteps?: any;
  components?: any;
  advantages?: any;
  specificationsNotice?: any;
  specifications?: any;
  cta?: any;
  [key: string]: any;
}

export interface UPSContentData {
  hero?: any;
  overview?: any;
  manufacturing?: any;
  categoryItems?: any;
  products?: any;
  applications?: any;
  protectionConcepts?: any;
  specificationsNotice?: any;
  specifications?: any;
  cta?: any;
  [key: string]: any;
}

export interface GarmentProductCMS {
  id: string;
  title?: string;
  name?: string;
  category: string;
  categoryLabel?: string;
  description: string;
  imageRef?: string;
  images?: string[];
  altText?: string;
  features?: string[];
  availableSizes?: string[];
  availableColors?: string[];
  fabric?: string;
  priceOptional?: string;
  availabilityOptional?: string;
  featured?: boolean;
  displayOrder: number;
  status: any;
}

export interface GarmentCategoryCMS {
  id: string;
  name: string;
  slug: string;
  description: string;
  displayOrder: number;
}

export interface MediaAsset {
  id: string;
  fileName: string;
  publicId?: string;
  url: string;
  secureUrl: string;
  width?: number;
  height?: number;
  format: string;
  bytes: number;
  altText: string;
  title: string;
  description?: string;
  category: any;
  createdAt: string;
  uploadedBy: string;
  status: any;
}

export interface GalleryItemCMS {
  id: string;
  mediaId?: string;
  mediaUrl?: string;
  title: string;
  category: any;
  categoryLabel: string;
  description: string;
  imageRef?: string;
  altText: string;
  displayOrder: number;
  featured: boolean;
  status: any;
}

export interface MediaReferenceCheck {
  inUse?: boolean;
  isReferenced?: boolean;
  count?: number;
  referenceCount?: number;
  references?: Array<any>;
  usageLocations?: Array<any>;
}

export type BusinessDivisionKey = "telecom" | "ev" | "ups" | "garments" | "general";
export type EnquiryStatus = "new" | "in_progress" | "resolved" | "archived" | "contacted" | string;
export type EnquiryPriority = "low" | "medium" | "high" | "normal" | "urgent" | string;

export interface EnquiryInternalNote {
  id: string;
  text: string;
  createdBy: string;
  createdAt: string;
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  division: any;
  divisionLabel?: string;
  subject?: string;
  message: string;
  status: any;
  priority: any;
  source?: string;
  contactedAt?: string;
  resolvedAt?: string;
  assignedTo?: string;
  notes?: string;
  internalNotes?: any;
  createdAt: string;
  updatedAt: string;
}

export interface EnquiryFilterParams {
  division?: any;
  status?: any;
  priority?: any;
  search?: string;
  page?: number;
  limit?: number;
}

export interface EnquiryCounts {
  all?: number;
  total?: number;
  new?: number;
  newCount?: number;
  in_progress?: number;
  inProgressCount?: number;
  resolved?: number;
  resolvedCount?: number;
  archived?: number;
  archivedCount?: number;
  contacted?: number;
  contactedCount?: number;
  highPriorityCount?: number;
}

export interface SEOSettingsItem {
  id?: string;
  pageKey: string;
  routePath?: string;
  canonicalPath?: string;
  pageName: string;
  title?: string;
  metaTitle?: string;
  description?: string;
  metaDescription?: string;
  ogTitle: string;
  ogDescription: string;
  ogImage?: string;
  ogImageRef?: string;
  canonicalUrl?: string;
  robotsIndex?: boolean;
  robotsFollow?: boolean;
  noIndex?: boolean;
  updatedAt: string;
}

export type AdminUserStatus = "active" | "inactive" | "suspended" | string;

export interface AdminUserRecord {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  roleTitle?: string;
  status: any;
  passwordHash?: string;
  createdAt: string;
  updatedAt: string;
  lastLoginAt?: string;
}

export interface ActivityLogEntry {
  id: string;
  actorName: string;
  actorRole: AdminRole;
  action: string;
  entityType: string;
  entityTitle: string;
  timestamp: string;
}
