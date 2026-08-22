import { HeroSlide } from "@/data/heroData";
import { AdminRole } from "@/types/admin";

export interface HomepageContentData {
  hero: {
    eyebrow: string;
    heading: string;
    description: string;
    primaryCtaLabel: string;
    primaryCtaHref: string;
    secondaryCtaLabel: string;
    secondaryCtaHref: string;
    slides: HeroSlide[];
  };
  divisionsOverview: {
    eyebrow: string;
    heading: string;
    description: string;
  };
  aboutPreview: {
    eyebrow: string;
    heading: string;
    description: string;
    ownerName: string;
    ownerTitle: string;
    ownerImageRef: string;
    ctaLabel: string;
    ctaHref: string;
  };
  whyChooseUs: {
    eyebrow: string;
    heading: string;
    pillars: Array<{
      id: string;
      title: string;
      description: string;
      iconName: string;
      displayOrder: number;
      active: boolean;
    }>;
  };
  featuredSolutions: {
    eyebrow: string;
    heading: string;
    description: string;
    solutions: Array<{
      id: string;
      title: string;
      description: string;
      divisionId: string;
      imageRef: string;
      href: string;
      displayOrder: number;
      active: boolean;
    }>;
  };
  ctaSection: {
    eyebrow: string;
    heading: string;
    description: string;
    ctaLabel: string;
    ctaHref: string;
  };
}

export interface AboutPageContentData {
  intro: {
    eyebrow: string;
    heading: string;
    description: string;
    mainImageRef: string;
  };
  overview: {
    title: string;
    description: string;
  };
  vision: {
    heading: string;
    description: string;
    active: boolean;
  };
  mission: {
    heading: string;
    description: string;
    active: boolean;
  };
  leadership: {
    ownerName: string;
    designation: string;
    biography: string;
    profileImageRef: string;
  };
}

export type DivisionStatus = "published" | "draft" | "archived";

export interface BusinessDivisionCMS {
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
  accent: "telecom" | "ev" | "ups" | "garments";
  badge?: string;
  ctaLabel: string;
  displayOrder: number;
  status: DivisionStatus;
  keyHighlights: string[];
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
  displayOrder: number;
  active: boolean;
  isCta?: boolean;
  children?: NavigationSubItemCMS[];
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
    isUnconfirmedNotice: boolean;
    googleMapsUrl?: string;
    googleMapsEmbedUrl?: string;
  };
  social: {
    linkedin: string;
    instagram: string;
    facebook: string;
    youtube: string;
  };
}

export interface TelecomUnitCMS {
  id: string;
  code: "PMU" | "PU" | "PSU" | "ACPDB" | "IPU" | string;
  name: string;
  accent: "blue" | "cyan" | "emerald" | "orange" | "purple";
  shortDescription: string;
  detailedDescription: string;
  imageRef: string;
  displayOrder: number;
  status: DivisionStatus;
}

export interface TelecomServiceCMS {
  id: string;
  name: string;
  category: string;
  shortDescription: string;
  detailedDescription: string;
  imageRef: string;
  iconName: string;
  displayOrder: number;
  featured: boolean;
  status: DivisionStatus;
  ctaText?: string;
  ctaLink?: string;
}

export interface EVConversionContentData {
  overview: {
    heading: string;
    description: string;
    statement: string;
    summary: string;
    mainImageRef: string;
    ctaText: string;
    ctaLink: string;
    status: DivisionStatus;
  };
  processSteps: EVProcessStepCMS[];
  specifications: EVSpecificationCMS[];
}

export interface EVProcessStepCMS {
  id: string;
  stepNumber: number;
  title: string;
  description: string;
  imageRef: string;
  displayOrder: number;
  active: boolean;
}

export interface EVSpecificationCMS {
  id: string;
  label: string;
  value: string;
  statusNotice: "pending_client_data" | "confirmed";
  displayOrder: number;
}

export interface UPSContentData {
  overview: {
    heading: string;
    description: string;
    summary: string;
    mainImageRef: string;
    ctaText: string;
    ctaLink: string;
    status: DivisionStatus;
  };
  products: UPSProductCMS[];
  applications: UPSApplicationCMS[];
  specifications: UPSSpecificationCMS[];
}

export interface UPSProductCMS {
  id: string;
  name: string;
  modelName: string;
  categoryPlaceholder: string;
  shortDescription: string;
  detailedDescription: string;
  imageRef: string;
  specNotice: string;
  displayOrder: number;
  featured: boolean;
  status: DivisionStatus;
}

export interface UPSApplicationCMS {
  id: string;
  title: string;
  description: string;
  imageRef: string;
  iconName: string;
  displayOrder: number;
  active: boolean;
}

export interface UPSSpecificationCMS {
  id: string;
  label: string;
  value: string;
  statusNotice: "pending_client_data" | "confirmed";
  displayOrder: number;
}

export interface GarmentProductCMS {
  id: string;
  name: string;
  category: string;
  description: string;
  images: string[];
  availableSizes: string[];
  availableColors: string[];
  fabric: string;
  priceOptional?: string;
  availabilityOptional?: string;
  featured: boolean;
  displayOrder: number;
  status: DivisionStatus;
}

export interface GarmentCategoryCMS {
  id: string;
  name: string;
  description: string;
  imageRef: string;
  displayOrder: number;
  active: boolean;
}

export type MediaCategory =
  | "all"
  | "corporate"
  | "telecom"
  | "ev"
  | "ups"
  | "garments"
  | "homepage"
  | "about"
  | "other";

export interface MediaAsset {
  id: string;
  fileName: string;
  publicId?: string;
  url: string;
  secureUrl: string;
  width?: number;
  height?: number;
  format?: string;
  bytes?: number;
  altText: string;
  title: string;
  description?: string;
  category: Exclude<MediaCategory, "all">;
  createdAt: string;
  uploadedBy: string;
  status: "published" | "archived";
}

export interface GalleryItemCMS {
  id: string;
  mediaId?: string;
  mediaUrl: string;
  title: string;
  description: string;
  category: "telecom" | "ev" | "ups" | "garments" | "corporate";
  categoryLabel: string;
  altText: string;
  displayOrder: number;
  featured: boolean;
  status: DivisionStatus;
}

export interface MediaReferenceCheck {
  isReferenced: boolean;
  referenceCount: number;
  references: Array<{
    type: string;
    title: string;
  }>;
}

export type EnquiryStatus = "new" | "contacted" | "in_progress" | "resolved" | "archived";
export type EnquiryPriority = "low" | "normal" | "high" | "urgent";
export type BusinessDivisionKey = "telecom" | "ev" | "ups" | "garments" | "general";

export interface EnquiryNote {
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
  division: BusinessDivisionKey;
  divisionLabel: string;
  subject?: string;
  message: string;
  status: EnquiryStatus;
  priority: EnquiryPriority;
  source: string;
  createdAt: string;
  updatedAt: string;
  contactedAt?: string;
  resolvedAt?: string;
  assignedTo?: string;
  internalNotes: EnquiryNote[];
}

export interface EnquiryFilterParams {
  search?: string;
  status?: string;
  division?: string;
  priority?: string;
  page?: number;
  limit?: number;
}

export interface EnquiryCounts {
  total: number;
  newCount: number;
  inProgressCount: number;
  highPriorityCount: number;
}

export interface SEOSettingsItem {
  pageKey: string;
  pageName: string;
  title: string;
  description: string;
  canonicalPath: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  robotsIndex: boolean;
  robotsFollow: boolean;
  updatedAt: string;
}

// PHASE 7 — ADMIN USERS, ROLES & PERMISSIONS TYPES

export type AdminUserStatus = "active" | "inactive";

export interface AdminUserRecord {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  roleTitle: string;
  status: AdminUserStatus;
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
