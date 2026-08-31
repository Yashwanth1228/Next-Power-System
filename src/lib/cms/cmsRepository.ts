import {
  HomepageContentData,
  AboutPageContentData,
  BusinessDivisionCMS,
  NavigationItemCMS,
  SiteSettingsCMS,
  TelecomUnitCMS,
  TelecomServiceCMS,
  EVConversionContentData,
  UPSContentData,
  GarmentProductCMS,
  GarmentCategoryCMS,
  MediaAsset,
  GalleryItemCMS,
  MediaReferenceCheck,
  Enquiry,
  EnquiryFilterParams,
  EnquiryCounts,
  EnquiryStatus,
  EnquiryPriority,
  BusinessDivisionKey,
  SEOSettingsItem,
  AdminUserRecord,
  ActivityLogEntry,
  AdminUserStatus,
  FAQSectionContent,
  FAQItem,
} from "./cmsTypes";
import { AdminRole } from "@/types/admin";
import { getMongoDb, getEnquiriesCollection } from "@/lib/mongodb";
import { sanitizeAdminUser } from "@/lib/auth";
import { hashPassword } from "@/lib/password";
import { companyData } from "@/data/companyData";
import { heroSlidesData } from "@/data/heroData";
import { businessDivisions } from "@/data/divisionsData";
import { navigationLinks } from "@/data/navigationData";
import { piuUnitsData, telecomServicesList } from "@/data/telecomData";
import { evOverviewData, evConceptSteps, evSpecificationsList } from "@/data/evData";
import { upsOverviewData, upsCategoryItems, upsProtectionConcepts, upsSpecificationsList } from "@/data/upsData";
import { garmentCollectionItems } from "@/data/garmentsData";
import { galleryItemsData } from "@/data/galleryData";
import { defaultFAQData } from "@/data/faqData";

// Initial Seeded Defaults for Phase 1 & Phase 2
const defaultHomepageContent: HomepageContentData = {
  hero: {
    eyebrow: "INTEGRATED TECHNICAL & ENGINEERING SOLUTIONS",
    heading: "Delivering Technical Excellence Across Specialized Power & Services",
    description:
      "Next Power System (Proprietor: Dhanraj R.N.) provides telecom PIU panel engineering, petrol-to-electric scooter conversions, UPS power system manufacturing, and custom tailored garments.",
    primaryCtaLabel: "Explore Divisions",
    primaryCtaHref: "#divisions",
    secondaryCtaLabel: "Contact Operations",
    secondaryCtaHref: "/contact",
    slides: [...heroSlidesData],
  },
  divisionsOverview: {
    eyebrow: "FOUR CORE BUSINESS DIVISIONS",
    heading: "Engineered Solutions Built for Reliability & Uptime",
    description:
      "A unified commitment to quality across telecom tower panel field support, EV retrofit engineering, backup power manufacturing, and precision apparel.",
  },
  aboutPreview: {
    eyebrow: "FOUNDER & CORPORATE LEADERSHIP",
    heading: "Guided by Technical Rigor & Service Dedication",
    description:
      "Under the leadership of Dhanraj R.N., Next Power System delivers client-focused execution across telecom PIU infrastructure, EV mobility conversions, custom UPS builds, and tailored garments.",
    ownerName: "Dhanraj R.N.",
    ownerTitle: "Founder & Proprietor",
    ownerImageRef: "/images/dhanraj-leadership.jpg",
    ctaLabel: "Learn About Next Power System",
    ctaHref: "/about",
  },
  whyChooseUs: {
    eyebrow: "OPERATIONAL PILLARS",
    heading: "Why Organizations Partner with Next Power System",
    pillars: [
      {
        id: "technical-approach",
        title: "Technical Approach",
        description: "Standardized inspection routines, component verification, and field engineering standards.",
        iconName: "ShieldCheck",
        displayOrder: 1,
        active: true,
      },
      {
        id: "service-focus",
        title: "Service Focus",
        description: "Direct commitment to uptime, emergency dispatch, and client operational requirements.",
        iconName: "Wrench",
        displayOrder: 2,
        active: true,
      },
      {
        id: "multi-domain",
        title: "Multi-Domain Expertise",
        description: "Specialized capability spanning telecom PIU panels, EV retrofitting, UPS assembly, and garments.",
        iconName: "Layers",
        displayOrder: 3,
        active: true,
      },
      {
        id: "customer-support",
        title: "Customer-Centric Support",
        description: "Responsive communication and dedicated account coordination for every project.",
        iconName: "Clock",
        displayOrder: 4,
        active: true,
      },
    ],
  },
  featuredSolutions: {
    eyebrow: "FEATURED CAPABILITIES",
    heading: "Key Operational Highlights Across Pillars",
    description: "Explore selected engineering capabilities across Next Power System's core business units.",
    solutions: [
      {
        id: "telecom-piu-audit",
        title: "Telecom Tower PIU Panel Audits",
        description: "Field inspection, diagnostic testing, and maintenance routines for PMU, PU, PSU, ACPDB, and IPU units.",
        divisionId: "telecom-services",
        imageRef: "/images/hero-telecom.jpg",
        href: "/telecom-services",
        displayOrder: 1,
        active: true,
      },
      {
        id: "ev-retrofit-kit",
        title: "Petrol Scooter EV Conversion",
        description: "Engine removal and fitment of high-torque electric motor and battery pack retrofit systems.",
        divisionId: "ev-conversion",
        imageRef: "/images/hero-ev.jpg",
        href: "/ev-conversion",
        displayOrder: 2,
        active: true,
      },
      {
        id: "ups-commercial-build",
        title: "Commercial UPS Assembly & Supply",
        description: "Custom built uninterrupted power supply units engineered for industrial backup reliability.",
        divisionId: "ups-solutions",
        imageRef: "/images/hero-ups.jpg",
        href: "/ups-solutions",
        displayOrder: 3,
        active: true,
      },
    ],
  },
  ctaSection: {
    eyebrow: "GET STARTED WITH NEXT POWER SYSTEM",
    heading: "Ready to Discuss Your Technical Requirements?",
    description: "Contact our technical team for telecom panel support, EV conversion consultations, or UPS manufacturing inquiries.",
    ctaLabel: "Contact Operations",
    ctaHref: "/contact",
  },
};

const defaultAboutPageContent: AboutPageContentData = {
  intro: {
    eyebrow: "ABOUT NEXT POWER SYSTEM",
    heading: "Delivering Engineering Rigor & Multi-Domain Value",
    description:
      "Next Power System is a multi-disciplinary business operating in telecom tower PIU panel maintenance, EV scooter conversion, UPS manufacturing, and tailored garments.",
    mainImageRef: "/images/dhanraj-leadership.jpg",
  },
  overview: {
    title: "Corporate Overview & Operational Focus",
    description:
      "Under the leadership of Dhanraj R.N., Next Power System focuses on high-precision field services and quality manufacturing, upholding strict standards across all business lines.",
  },
  vision: {
    heading: "Our Vision",
    description:
      "To be a trusted partner in technical power infrastructure, sustainable mobility conversions, power manufacturing, and precision apparel.",
    active: true,
  },
  mission: {
    heading: "Our Mission",
    description:
      "To deliver engineered reliability, responsive service execution, and dedicated quality across every project we undertake.",
    active: true,
  },
  leadership: {
    ownerName: "Dhanraj R.N.",
    designation: "Founder & Proprietor",
    biography:
      "Dhanraj R.N. leads Next Power System with a focus on service excellence, technical precision, and customer satisfaction across telecom infrastructure, EV mobility, power supply manufacturing, and custom garments.",
    profileImageRef: "/images/dhanraj-leadership.jpg",
  },
};

const defaultDivisionsCMS: BusinessDivisionCMS[] = businessDivisions.map((div, idx) => ({
  ...div,
  displayOrder: idx + 1,
  status: "published" as const,
}));

const defaultNavigationCMS: NavigationItemCMS[] = navigationLinks.map((nav, idx) => ({
  id: `nav-${idx + 1}`,
  title: nav.title,
  href: nav.href,
  displayOrder: idx + 1,
  active: true,
  children: nav.children
    ? nav.children.map((sub, sIdx) => ({
        id: `nav-${idx + 1}-sub-${sIdx + 1}`,
        title: sub.title,
        href: sub.href,
        description: sub.description,
        iconName: sub.iconName,
        displayOrder: sIdx + 1,
        active: true,
      }))
    : undefined,
}));

const defaultSiteSettingsCMS: SiteSettingsCMS = {
  company: {
    name: companyData.name,
    ownerName: companyData.owner.name,
    ownerTitle: companyData.owner.title,
    tagline: companyData.tagline,
    logoRef: "/images/logo.png",
    faviconRef: "/favicon.ico",
  },
  contact: {
    email: companyData.contactPlaceholder.email,
    phone: companyData.contactPlaceholder.phone,
    address: companyData.contactPlaceholder.address,
    workingHours: companyData.contactPlaceholder.workingHours,
    isUnconfirmedNotice: true,
    googleMapsUrl: "",
    googleMapsEmbedUrl: "",
  },
  social: {
    linkedin: "https://linkedin.com",
    instagram: "",
    facebook: "https://facebook.com",
    youtube: "",
  },
};

const defaultTelecomUnits: TelecomUnitCMS[] = piuUnitsData.map((unit, idx) => ({
  id: unit.id,
  code: unit.code,
  name: unit.name,
  accent: unit.accent,
  shortDescription: unit.description,
  detailedDescription: `Full technical service & field verification routine for ${unit.code} (${unit.name}) panels.`,
  imageRef: "/images/hero-telecom.jpg",
  displayOrder: idx + 1,
  status: "published" as const,
}));

const defaultTelecomServices: TelecomServiceCMS[] = telecomServicesList.map((service, idx) => ({
  id: service.id,
  name: service.name,
  category: service.category || "service_offering",
  shortDescription: service.description,
  detailedDescription: `${service.description} Administered by trained field engineers with comprehensive audit documentation.`,
  imageRef: "/images/hero-telecom.jpg",
  iconName: "Wrench",
  displayOrder: idx + 1,
  featured: idx < 3,
  status: "published" as const,
  ctaText: "Request Telecom Service",
  ctaLink: "/contact",
}));

const defaultEVContent: EVConversionContentData = {
  overview: {
    heading: "Transforming Petrol Scooters for Electric Mobility",
    description: evOverviewData.description,
    statement: evOverviewData.statement,
    summary: evOverviewData.summary,
    mainImageRef: "/images/hero-ev.jpg",
    ctaText: "Discuss EV Conversion",
    ctaLink: "/contact",
    status: "published" as const,
  },
  processSteps: evConceptSteps.map((step) => ({
    id: `ev-step-${step.stepNumber}`,
    stepNumber: step.stepNumber,
    title: step.title,
    description: step.description,
    imageRef: "/images/hero-ev.jpg",
    displayOrder: step.stepNumber,
    active: true,
  })),
  specifications: evSpecificationsList.map((spec, idx) => ({
    id: `ev-spec-${idx + 1}`,
    label: spec.label,
    value: spec.value,
    statusNotice: spec.status,
    displayOrder: idx + 1,
  })),
};

const defaultUPSContent: UPSContentData = {
  overview: {
    heading: "UPS Solutions for Reliable Power Protection",
    description: upsOverviewData.description,
    summary: upsOverviewData.summary,
    mainImageRef: "/images/hero-ups.jpg",
    ctaText: "Discuss UPS Requirement",
    ctaLink: "/contact",
    status: "published" as const,
  },
  products: upsCategoryItems.map((prod, idx) => ({
    id: prod.id,
    name: prod.name,
    modelName: `NPS-UPS-0${idx + 1}`,
    categoryPlaceholder: prod.categoryPlaceholder,
    shortDescription: prod.description,
    detailedDescription: `${prod.description} ${prod.specNotice}`,
    imageRef: "/images/hero-ups.jpg",
    specNotice: prod.specNotice,
    displayOrder: idx + 1,
    featured: true,
    status: "published" as const,
  })),
  applications: upsProtectionConcepts.map((app, idx) => ({
    id: `ups-app-${idx + 1}`,
    title: app.title,
    description: app.description,
    imageRef: "/images/hero-ups.jpg",
    iconName: app.icon,
    displayOrder: idx + 1,
    active: true,
  })),
  specifications: upsSpecificationsList.map((spec, idx) => ({
    id: `ups-spec-${idx + 1}`,
    label: spec.label,
    value: spec.value,
    statusNotice: spec.status,
    displayOrder: idx + 1,
  })),
};

const defaultGarmentProducts: GarmentProductCMS[] = garmentCollectionItems.map((item, idx) => ({
  id: item.id,
  name: item.title,
  category: item.categoryPlaceholder,
  description: item.description,
  images: [item.image || "/images/hero-garments.jpg"],
  availableSizes: ["Custom Tailored", "Standard Sizes Available"],
  availableColors: ["Custom Selection"],
  fabric: "Client Choice / Premium Fabrics",
  priceOptional: "Price quote available upon requirement details",
  availabilityOptional: "Custom Craftsmanship Order",
  featured: true,
  displayOrder: idx + 1,
  status: "published" as const,
}));

const defaultGarmentCategories: GarmentCategoryCMS[] = [];

const defaultMediaAssets: MediaAsset[] = [
  {
    id: "media-telecom-hero",
    fileName: "hero-telecom.jpg",
    url: "/images/hero-telecom.jpg",
    secureUrl: "/images/hero-telecom.jpg",
    width: 1200,
    height: 800,
    format: "jpg",
    bytes: 245000,
    altText: "Telecom PIU Panel Maintenance and Field Engineering",
    title: "Telecom Tower Infrastructure",
    description: "Power Interface Unit panel engineering showcase image.",
    category: "telecom",
    createdAt: "2026-01-01T00:00:00Z",
    uploadedBy: "Dhanraj R.N.",
    status: "published",
  },
  {
    id: "media-ev-hero",
    fileName: "hero-ev.jpg",
    url: "/images/hero-ev.jpg",
    secureUrl: "/images/hero-ev.jpg",
    width: 1200,
    height: 800,
    format: "jpg",
    bytes: 260000,
    altText: "Electric Scooter Retrofit and Motor Fitting Showcase",
    title: "EV Scooter Conversion Retrofit",
    description: "Petrol to electric scooter powertrain swap showcase.",
    category: "ev",
    createdAt: "2026-01-01T00:00:00Z",
    uploadedBy: "Dhanraj R.N.",
    status: "published",
  },
  {
    id: "media-ups-hero",
    fileName: "hero-ups.jpg",
    url: "/images/hero-ups.jpg",
    secureUrl: "/images/hero-ups.jpg",
    width: 1200,
    height: 800,
    format: "jpg",
    bytes: 230000,
    altText: "Uninterrupted Power Supply (UPS) Unit Assembly and Sales",
    title: "UPS Power Backup System Manufacturing",
    description: "Commercial and industrial UPS manufacturing showcase.",
    category: "ups",
    createdAt: "2026-01-01T00:00:00Z",
    uploadedBy: "Dhanraj R.N.",
    status: "published",
  },
  {
    id: "media-garments-hero",
    fileName: "hero-garments.jpg",
    url: "/images/hero-garments.jpg",
    secureUrl: "/images/hero-garments.jpg",
    width: 1200,
    height: 800,
    format: "jpg",
    bytes: 210000,
    altText: "Tailored Garments and Custom Apparel Craftsmanship",
    title: "Tailored Garments Collection Showcase",
    description: "Precision-crafted garments tailored to specifications.",
    category: "garments",
    createdAt: "2026-01-01T00:00:00Z",
    uploadedBy: "Dhanraj R.N.",
    status: "published",
  },
  {
    id: "media-dhanraj-leadership",
    fileName: "dhanraj-leadership.jpg",
    url: "/images/dhanraj-leadership.jpg",
    secureUrl: "/images/dhanraj-leadership.jpg",
    width: 1200,
    height: 800,
    format: "jpg",
    bytes: 195000,
    altText: "Dhanraj R.N. - Founder & Proprietor of Next Power System",
    title: "Dhanraj R.N. Corporate Leadership",
    description: "Official portrait of Founder & Proprietor Dhanraj R.N.",
    category: "corporate",
    createdAt: "2026-01-01T00:00:00Z",
    uploadedBy: "Dhanraj R.N.",
    status: "published",
  },
];

const defaultGalleryItems: GalleryItemCMS[] = galleryItemsData.map((item, idx) => ({
  id: item.id,
  mediaId: item.id.includes("telecom")
    ? "media-telecom-hero"
    : item.id.includes("ev")
    ? "media-ev-hero"
    : item.id.includes("ups")
    ? "media-ups-hero"
    : item.id.includes("garments")
    ? "media-garments-hero"
    : "media-dhanraj-leadership",
  mediaUrl: item.image,
  title: item.title,
  description: item.description,
  category: item.category as "telecom" | "ev" | "ups" | "garments" | "corporate",
  categoryLabel: item.categoryLabel,
  altText: item.alt,
  displayOrder: idx + 1,
  featured: item.featured || false,
  status: "published" as const,
}));

const defaultEnquiries: Enquiry[] = [
  {
    id: "enq-101",
    name: "Rahul Sharma",
    email: "rahul.sharma@telecominfra.in",
    phone: "+91 98765 43210",
    company: "Indus Tower Operators",
    division: "telecom",
    divisionLabel: "Telecom Services",
    subject: "PMU & ACPDB Panel Preventative Audit Request",
    message: "We require preventative maintenance audits for 12 tower site PIU panels in our regional network.",
    status: "new",
    priority: "high",
    source: "Website Contact Form",
    createdAt: "2026-08-20T10:30:00Z",
    updatedAt: "2026-08-20T10:30:00Z",
    internalNotes: [
      {
        id: "note-1",
        text: "Initial inquiry submitted via website. High priority due to 12 site volume.",
        createdBy: "System",
        createdAt: "2026-08-20T10:30:00Z",
      },
    ],
  },
  {
    id: "enq-102",
    name: "Anita Desai",
    email: "anita.desai@mobilitytech.org",
    phone: "+91 98123 45678",
    company: "Desai Urban Mobility",
    division: "ev",
    divisionLabel: "EV Scooter Conversion",
    subject: "Fleet Petrol Scooter Electric Retrofit Inquiry",
    message: "Inquiring about petrol-to-electric conversion options and motor integration procedure for 5 delivery scooters.",
    status: "contacted",
    priority: "normal",
    source: "Website Contact Form",
    createdAt: "2026-08-19T14:15:00Z",
    updatedAt: "2026-08-19T16:00:00Z",
    contactedAt: "2026-08-19T16:00:00Z",
    assignedTo: "Dhanraj R.N.",
    internalNotes: [
      {
        id: "note-2",
        text: "Contacted customer by phone to discuss motor specs and battery fitment requirements.",
        createdBy: "Dhanraj R.N.",
        createdAt: "2026-08-19T16:00:00Z",
      },
    ],
  },
  {
    id: "enq-103",
    name: "Kiran Kumar",
    email: "kiran@powercorp.com",
    phone: "+91 99000 11223",
    company: "PowerCorp Industrial",
    division: "ups",
    divisionLabel: "UPS Solutions",
    subject: "Commercial Backup UPS System Procurement",
    message: "We need custom manufactured UPS units for critical power backup at our manufacturing facility.",
    status: "in_progress",
    priority: "high",
    source: "Website Contact Form",
    createdAt: "2026-08-18T11:00:00Z",
    updatedAt: "2026-08-18T15:20:00Z",
    contactedAt: "2026-08-18T12:00:00Z",
    assignedTo: "Dhanraj R.N.",
    internalNotes: [
      {
        id: "note-3",
        text: "Technical requirements document sent to customer.",
        createdBy: "Dhanraj R.N.",
        createdAt: "2026-08-18T15:20:00Z",
      },
    ],
  },
];

const defaultSEOSettings: SEOSettingsItem[] = [
  {
    pageKey: "home",
    pageName: "Homepage",
    title: "Next Power System — Integrated Engineering & Power Solutions",
    description: "Next Power System (Proprietor: Dhanraj R.N.) provides telecom PIU panel engineering, petrol-to-electric scooter conversions, UPS power system manufacturing, and custom tailored garments.",
    canonicalPath: "/",
    ogTitle: "Next Power System — Technical & Engineering Solutions",
    ogDescription: "Enterprise solutions in telecom PIU panel audits, clean EV conversions, UPS power manufacturing, and custom garments.",
    ogImage: "/images/hero-telecom.jpg",
    robotsIndex: true,
    robotsFollow: true,
    updatedAt: "2026-08-21T00:00:00Z",
  },
  {
    pageKey: "about",
    pageName: "About Us",
    title: "About Us | Next Power System — Leadership & Operations",
    description: "Learn about Next Power System leadership under Founder & Proprietor Dhanraj R.N., operating across telecom infrastructure, EV scooter conversion, UPS power, and custom garments.",
    canonicalPath: "/about",
    ogTitle: "About Next Power System — Leadership & Service Dedication",
    ogDescription: "Multi-disciplinary engineering operations led by Dhanraj R.N.",
    ogImage: "/images/dhanraj-leadership.jpg",
    robotsIndex: true,
    robotsFollow: true,
    updatedAt: "2026-08-21T00:00:00Z",
  },
  {
    pageKey: "telecom",
    pageName: "Telecom Services",
    title: "Telecom Tower PIU Panel Maintenance Services | Next Power System",
    description: "Field maintenance, component verification, and engineering audits for Telecom PIU panels (PMU, PU, PSU, ACPDB, IPU) led by Next Power System.",
    canonicalPath: "/telecom-services",
    ogTitle: "Telecom PIU Panel Maintenance & Technical Audits",
    ogDescription: "Preventative field service and inspection routines for telecom power interface units.",
    ogImage: "/images/hero-telecom.jpg",
    robotsIndex: true,
    robotsFollow: true,
    updatedAt: "2026-08-21T00:00:00Z",
  },
  {
    pageKey: "ev",
    pageName: "EV Conversion",
    title: "Petrol Scooter EV Conversion Services | Next Power System",
    description: "Convert existing petrol scooters to electric powertrain mobility with motor integration and battery fitment engineered by Next Power System.",
    canonicalPath: "/ev-conversion",
    ogTitle: "Petrol Scooter to Electric Conversion Services",
    ogDescription: "Clean electric scooter powertrain retrofit and conversion solutions.",
    ogImage: "/images/hero-ev.jpg",
    robotsIndex: true,
    robotsFollow: true,
    updatedAt: "2026-08-21T00:00:00Z",
  },
  {
    pageKey: "ups",
    pageName: "UPS Solutions",
    title: "UPS Power Backup System Manufacturing & Sales | Next Power System",
    description: "Commercial and industrial Uninterrupted Power Supply (UPS) assembly, power backup systems, and customized manufacturing by Next Power System.",
    canonicalPath: "/ups-solutions",
    ogTitle: "UPS System Manufacturing & Industrial Power Backup",
    ogDescription: "Customized UPS units for commercial and critical application power protection.",
    ogImage: "/images/hero-ups.jpg",
    robotsIndex: true,
    robotsFollow: true,
    updatedAt: "2026-08-21T00:00:00Z",
  },
  {
    pageKey: "garments",
    pageName: "Tailored Garments",
    title: "Custom Tailored Garments & Apparel Services | Next Power System",
    description: "Precision custom tailored garments and corporate apparel solutions manufactured to specifications by Next Power System.",
    canonicalPath: "/garments",
    ogTitle: "Tailored Garments & Custom Apparel Craftsmanship",
    ogDescription: "Custom tailored garments crafted with quality materials and technical precision.",
    ogImage: "/images/hero-garments.jpg",
    robotsIndex: true,
    robotsFollow: true,
    updatedAt: "2026-08-21T00:00:00Z",
  },
  {
    pageKey: "gallery",
    pageName: "Project Gallery",
    title: "Project & Operations Gallery | Next Power System",
    description: "Explore official visual media showcasing Next Power System operations across telecom PIU maintenance, EV retrofits, UPS manufacturing, and garments.",
    canonicalPath: "/gallery",
    ogTitle: "Next Power System — Project Operations Showcase Gallery",
    ogDescription: "Visual gallery of telecom, EV conversion, UPS power, and garment projects.",
    ogImage: "/images/hero-telecom.jpg",
    robotsIndex: true,
    robotsFollow: true,
    updatedAt: "2026-08-21T00:00:00Z",
  },
  {
    pageKey: "contact",
    pageName: "Contact Us",
    title: "Contact Operations & Leadership | Next Power System",
    description: "Get in touch with Next Power System for telecom PIU maintenance, EV scooter conversion inquiries, UPS manufacturing, or tailored garments.",
    canonicalPath: "/contact",
    ogTitle: "Contact Next Power System — Operations & Consultations",
    ogDescription: "Discuss your technical requirements or commercial questions directly with our team.",
    ogImage: "/images/hero-telecom.jpg",
    robotsIndex: true,
    robotsFollow: true,
    updatedAt: "2026-08-21T00:00:00Z",
  },
];

// Initial bcrypt hash for seeded admin accounts ("Admin@NextPower2026")
const DEFAULT_ADMIN_HASH = "$2b$10$80noiglQCZkQZGmJrSzKWuaJUR9yh7KFjVPxGbcbR2omP98oipfZK";

const defaultAdminUsers: AdminUserRecord[] = [
  {
    id: "admin-dhanraj-01",
    name: "Dhanraj R.N.",
    email: "admin@nextpowersystem.com",
    role: "SUPER_ADMIN",
    roleTitle: "Owner & Super Admin",
    status: "active",
    passwordHash: DEFAULT_ADMIN_HASH,
    createdAt: "2026-01-01T00:00:00Z",
    updatedAt: "2026-01-01T00:00:00Z",
    lastLoginAt: "2026-08-21T22:00:00Z",
  },
  {
    id: "admin-content-02",
    name: "Technical Content Specialist",
    email: "content@nextpowersystem.com",
    role: "CONTENT_MANAGER",
    roleTitle: "Website Content Editor",
    status: "active",
    passwordHash: DEFAULT_ADMIN_HASH,
    createdAt: "2026-02-15T00:00:00Z",
    updatedAt: "2026-02-15T00:00:00Z",
    lastLoginAt: "2026-08-20T14:30:00Z",
  },
  {
    id: "admin-enquiry-03",
    name: "Support & Enquiry Coordinator",
    email: "enquiries@nextpowersystem.com",
    role: "ENQUIRY_MANAGER",
    roleTitle: "Client Enquiry Manager",
    status: "active",
    passwordHash: DEFAULT_ADMIN_HASH,
    createdAt: "2026-03-01T00:00:00Z",
    updatedAt: "2026-03-01T00:00:00Z",
    lastLoginAt: "2026-08-21T11:15:00Z",
  },
  {
    id: "admin-media-04",
    name: "Media & Asset Manager",
    email: "media@nextpowersystem.com",
    role: "MEDIA_MANAGER",
    roleTitle: "Media Library Curator",
    status: "active",
    passwordHash: DEFAULT_ADMIN_HASH,
    createdAt: "2026-03-10T00:00:00Z",
    updatedAt: "2026-03-10T00:00:00Z",
    lastLoginAt: "2026-08-19T09:45:00Z",
  },
];

const defaultActivityLogs: ActivityLogEntry[] = [
  {
    id: "act-1",
    actorName: "Dhanraj R.N.",
    actorRole: "SUPER_ADMIN",
    action: "Updated Page SEO Metadata",
    entityType: "SEO Settings",
    entityTitle: "Homepage",
    timestamp: "2026-08-21T21:30:00Z",
  },
  {
    id: "act-2",
    actorName: "Support & Enquiry Coordinator",
    actorRole: "ENQUIRY_MANAGER",
    action: "Updated Status to CONTACTED",
    entityType: "Enquiry",
    entityTitle: "Rahul Sharma (Indus Tower)",
    timestamp: "2026-08-21T19:15:00Z",
  },
  {
    id: "act-3",
    actorName: "Media & Asset Manager",
    actorRole: "MEDIA_MANAGER",
    action: "Uploaded Media Asset",
    entityType: "Media Asset",
    entityTitle: "hero-telecom.jpg",
    timestamp: "2026-08-20T16:00:00Z",
  },
];

const defaultFAQSectionContent: FAQSectionContent = {
  ...defaultFAQData,
  items: [...defaultFAQData.items],
};

// In-Memory Repository Fallback Stores
let currentHomepageStore: HomepageContentData = JSON.parse(JSON.stringify(defaultHomepageContent));
let currentAboutStore: AboutPageContentData = JSON.parse(JSON.stringify(defaultAboutPageContent));
let currentDivisionsStore: BusinessDivisionCMS[] = JSON.parse(JSON.stringify(defaultDivisionsCMS));
let currentNavigationStore: NavigationItemCMS[] = JSON.parse(JSON.stringify(defaultNavigationCMS));
let currentSiteSettingsStore: SiteSettingsCMS = JSON.parse(JSON.stringify(defaultSiteSettingsCMS));

let currentTelecomUnitsStore: TelecomUnitCMS[] = JSON.parse(JSON.stringify(defaultTelecomUnits));
let currentTelecomServicesStore: TelecomServiceCMS[] = JSON.parse(JSON.stringify(defaultTelecomServices));
let currentEVContentStore: EVConversionContentData = JSON.parse(JSON.stringify(defaultEVContent));
let currentUPSContentStore: UPSContentData = JSON.parse(JSON.stringify(defaultUPSContent));
let currentGarmentProductsStore: GarmentProductCMS[] = JSON.parse(JSON.stringify(defaultGarmentProducts));
let currentGarmentCategoriesStore: GarmentCategoryCMS[] = JSON.parse(JSON.stringify(defaultGarmentCategories));

let currentMediaAssetsStore: MediaAsset[] = JSON.parse(JSON.stringify(defaultMediaAssets));
let currentGalleryItemsStore: GalleryItemCMS[] = JSON.parse(JSON.stringify(defaultGalleryItems));

let currentEnquiriesStore: Enquiry[] = JSON.parse(JSON.stringify(defaultEnquiries));
let currentSEOSettingsStore: SEOSettingsItem[] = JSON.parse(JSON.stringify(defaultSEOSettings));

let currentAdminUsersStore: AdminUserRecord[] = JSON.parse(JSON.stringify(defaultAdminUsers));
let currentActivityLogsStore: ActivityLogEntry[] = JSON.parse(JSON.stringify(defaultActivityLogs));
let currentFAQSectionStore: FAQSectionContent = JSON.parse(JSON.stringify(defaultFAQSectionContent));

// MongoDB Atlas Single-Document Collection Helper ("cms_content")
async function getCMSDocument<T>(key: string, defaultVal: T): Promise<T> {
  try {
    const db = await getMongoDb();
    if (db) {
      const col = db.collection("cms_content");
      const doc = await col.findOne({ key });
      if (doc && doc.data !== undefined) {
        return doc.data as T;
      }
      // Seed once into MongoDB Atlas if missing
      await col.updateOne(
        { key },
        { $set: { key, data: defaultVal, updatedAt: new Date().toISOString() } },
        { upsert: true }
      );
      return defaultVal;
    }
  } catch (err) {
    console.error(`[CMS Repository] MongoDB get error for key '${key}':`, err);
  }
  return defaultVal;
}

async function saveCMSDocument<T>(key: string, data: T): Promise<T> {
  try {
    const db = await getMongoDb();
    if (db) {
      const col = db.collection("cms_content");
      await col.updateOne(
        { key },
        { $set: { key, data, updatedAt: new Date().toISOString() } },
        { upsert: true }
      );
      console.log(`[CMS Repository] Successfully saved key '${key}' to MongoDB Atlas.`);
    }
  } catch (err) {
    console.error(`[CMS Repository] MongoDB save error for key '${key}':`, err);
  }
  return data;
}

async function getGalleryItemsDB(): Promise<GalleryItemCMS[]> {
  try {
    const db = await getMongoDb();
    if (db) {
      const col = db.collection<GalleryItemCMS>("cms_gallery");
      const items = await col.find({}).sort({ displayOrder: 1 }).toArray();
      if (items.length > 0) {
        return items.map(({ _id, ...rest }: any) => rest as GalleryItemCMS);
      }
      const itemsToInsert = defaultGalleryItems.map((item) => ({ ...item }));
      await col.insertMany(itemsToInsert as any);
      return defaultGalleryItems;
    }
  } catch (err) {
    console.error("[CMS] MongoDB getGalleryItemsDB error:", err);
  }
  return currentGalleryItemsStore;
}

async function saveGalleryItemsDB(items: GalleryItemCMS[]): Promise<GalleryItemCMS[]> {
  try {
    const db = await getMongoDb();
    if (db) {
      const col = db.collection("cms_gallery");
      await col.deleteMany({});
      if (items.length > 0) {
        await col.insertMany(items.map((item) => ({ ...item })));
      }
      console.log(`[CMS] Persisted ${items.length} gallery items to MongoDB Atlas.`);
    }
  } catch (err) {
    console.error("[CMS] MongoDB saveGalleryItemsDB error:", err);
  }
  currentGalleryItemsStore = [...items];
  return items;
}

async function getMediaAssetsDB(): Promise<MediaAsset[]> {
  try {
    const db = await getMongoDb();
    if (db) {
      const col = db.collection<MediaAsset>("cms_media");
      const assets = await col.find({}).sort({ createdAt: -1 }).toArray();
      if (assets.length > 0) {
        return assets.map(({ _id, ...rest }: any) => rest as MediaAsset);
      }
      const assetsToInsert = defaultMediaAssets.map((asset) => ({ ...asset }));
      await col.insertMany(assetsToInsert as any);
      return defaultMediaAssets;
    }
  } catch (err) {
    console.error("[CMS] MongoDB getMediaAssetsDB error:", err);
  }
  return currentMediaAssetsStore;
}

async function saveMediaAssetDB(asset: MediaAsset): Promise<MediaAsset> {
  try {
    const db = await getMongoDb();
    if (db) {
      const col = db.collection("cms_media");
      await col.updateOne({ id: asset.id }, { $set: { ...asset } }, { upsert: true });
    }
  } catch (err) {
    console.error("[CMS] MongoDB saveMediaAssetDB error:", err);
  }
  currentMediaAssetsStore = [asset, ...currentMediaAssetsStore.filter((m) => m.id !== asset.id)];
  return asset;
}

async function deleteMediaAssetDB(id: string): Promise<void> {
  try {
    const db = await getMongoDb();
    if (db) {
      const col = db.collection("cms_media");
      await col.deleteOne({ id });
    }
  } catch (err) {
    console.error("[CMS] MongoDB deleteMediaAssetDB error:", err);
  }
  currentMediaAssetsStore = currentMediaAssetsStore.filter((m) => m.id !== id);
}

async function getAdminUsersDBInternal(): Promise<AdminUserRecord[]> {
  try {
    const db = await getMongoDb();
    if (db) {
      const col = db.collection<AdminUserRecord>("admin_users");
      const users = await col.find({}).toArray();
      if (users.length > 0) {
        return users.map(({ _id, ...rest }: any) => ({
          ...rest,
          passwordHash: rest.passwordHash || DEFAULT_ADMIN_HASH,
        }) as AdminUserRecord);
      }
      await col.insertMany(defaultAdminUsers as any);
      return defaultAdminUsers;
    }
  } catch (err) {
    console.error("[CMS] MongoDB getAdminUsersDBInternal error:", err);
  }
  return currentAdminUsersStore;
}

async function saveAdminUsersDB(users: AdminUserRecord[]): Promise<AdminUserRecord[]> {
  try {
    const db = await getMongoDb();
    if (db) {
      const col = db.collection("admin_users");
      await col.deleteMany({});
      if (users.length > 0) {
        await col.insertMany(users.map((u) => ({ ...u })));
      }
    }
  } catch (err) {
    console.error("[CMS] MongoDB saveAdminUsersDB error:", err);
  }
  currentAdminUsersStore = [...users];
  return users;
}

async function getActivityLogsDB(): Promise<ActivityLogEntry[]> {
  try {
    const db = await getMongoDb();
    if (db) {
      const col = db.collection<ActivityLogEntry>("admin_activity");
      const logs = await col.find({}).sort({ timestamp: -1 }).toArray();
      if (logs.length > 0) {
        return logs.map(({ _id, ...rest }: any) => rest as ActivityLogEntry);
      }
      await col.insertMany(defaultActivityLogs as any);
      return defaultActivityLogs;
    }
  } catch (err) {
    console.error("[CMS] MongoDB getActivityLogsDB error:", err);
  }
  return currentActivityLogsStore;
}

async function logActivityDB(entry: ActivityLogEntry): Promise<ActivityLogEntry> {
  try {
    const db = await getMongoDb();
    if (db) {
      const col = db.collection("admin_activity");
      await col.insertOne({ ...entry });
    }
  } catch (err) {
    console.error("[CMS] MongoDB logActivityDB error:", err);
  }
  currentActivityLogsStore = [entry, ...currentActivityLogsStore.slice(0, 49)];
  return entry;
}

export const ContentRepository = {
  // Homepage Content
  getHomepageContent: async (): Promise<HomepageContentData> => {
    const data = await getCMSDocument<HomepageContentData>("homepage", defaultHomepageContent);
    const faq = await getCMSDocument<FAQSectionContent>("faq", defaultFAQSectionContent);
    currentHomepageStore = data;
    currentFAQSectionStore = faq;
    return { ...data, faqSection: faq };
  },
  updateHomepageContent: async (data: HomepageContentData): Promise<HomepageContentData> => {
    const { faqSection, ...rest } = data;
    currentHomepageStore = { ...currentHomepageStore, ...rest };
    await saveCMSDocument("homepage", currentHomepageStore);
    if (faqSection) {
      currentFAQSectionStore = { ...currentFAQSectionStore, ...faqSection };
      await saveCMSDocument("faq", currentFAQSectionStore);
    }
    return { ...currentHomepageStore, faqSection: currentFAQSectionStore };
  },

  // About Content
  getAboutContent: async (): Promise<AboutPageContentData> => {
    const data = await getCMSDocument<AboutPageContentData>("about", defaultAboutPageContent);
    currentAboutStore = data;
    return data;
  },
  updateAboutContent: async (data: AboutPageContentData): Promise<AboutPageContentData> => {
    currentAboutStore = { ...data };
    await saveCMSDocument("about", currentAboutStore);
    return currentAboutStore;
  },

  // Business Divisions
  getDivisions: async (): Promise<BusinessDivisionCMS[]> => {
    const data = await getCMSDocument<BusinessDivisionCMS[]>("divisions", defaultDivisionsCMS);
    currentDivisionsStore = data;
    return data;
  },
  getDivisionById: async (id: string): Promise<BusinessDivisionCMS | undefined> => {
    const list = await ContentRepository.getDivisions();
    return list.find((d) => d.id === id || d.slug === id);
  },
  updateDivision: async (id: string, updated: Partial<BusinessDivisionCMS>): Promise<BusinessDivisionCMS> => {
    const list = await ContentRepository.getDivisions();
    const updatedList = list.map((d) => (d.id === id || d.slug === id ? { ...d, ...updated } : d));
    currentDivisionsStore = updatedList;
    await saveCMSDocument("divisions", updatedList);
    return updatedList.find((d) => d.id === id || d.slug === id) || (updated as BusinessDivisionCMS);
  },
  saveDivisionsList: async (list: BusinessDivisionCMS[]): Promise<BusinessDivisionCMS[]> => {
    currentDivisionsStore = [...list];
    await saveCMSDocument("divisions", currentDivisionsStore);
    return currentDivisionsStore;
  },

  // Navigation Links
  getNavigation: async (): Promise<NavigationItemCMS[]> => {
    const data = await getCMSDocument<NavigationItemCMS[]>("navigation", defaultNavigationCMS);
    currentNavigationStore = data;
    return data;
  },
  updateNavigation: async (list: NavigationItemCMS[]): Promise<NavigationItemCMS[]> => {
    currentNavigationStore = [...list];
    await saveCMSDocument("navigation", currentNavigationStore);
    return currentNavigationStore;
  },

  // Site Settings
  getSiteSettings: async (): Promise<SiteSettingsCMS> => {
    const data = await getCMSDocument<SiteSettingsCMS>("site", defaultSiteSettingsCMS);
    currentSiteSettingsStore = data;
    return data;
  },
  updateSiteSettings: async (data: SiteSettingsCMS): Promise<SiteSettingsCMS> => {
    currentSiteSettingsStore = { ...data };
    await saveCMSDocument("site", currentSiteSettingsStore);
    return currentSiteSettingsStore;
  },

  // Telecom Services
  getTelecomUnits: async (): Promise<TelecomUnitCMS[]> => {
    const units = await getCMSDocument<TelecomUnitCMS[]>("telecom_units", defaultTelecomUnits);
    currentTelecomUnitsStore = units;
    return units;
  },
  saveTelecomUnits: async (units: TelecomUnitCMS[]): Promise<TelecomUnitCMS[]> => {
    currentTelecomUnitsStore = [...units];
    await saveCMSDocument("telecom_units", currentTelecomUnitsStore);
    return currentTelecomUnitsStore;
  },
  getTelecomServices: async (): Promise<TelecomServiceCMS[]> => {
    const services = await getCMSDocument<TelecomServiceCMS[]>("telecom_services", defaultTelecomServices);
    currentTelecomServicesStore = services;
    return services;
  },
  saveTelecomServices: async (services: TelecomServiceCMS[]): Promise<TelecomServiceCMS[]> => {
    currentTelecomServicesStore = [...services];
    await saveCMSDocument("telecom_services", currentTelecomServicesStore);
    return currentTelecomServicesStore;
  },

  // EV Conversion Content
  getEVContent: async (): Promise<EVConversionContentData> => {
    const data = await getCMSDocument<EVConversionContentData>("ev", defaultEVContent);
    currentEVContentStore = data;
    return data;
  },
  updateEVContent: async (data: EVConversionContentData): Promise<EVConversionContentData> => {
    currentEVContentStore = { ...data };
    await saveCMSDocument("ev", currentEVContentStore);
    return currentEVContentStore;
  },

  // UPS Solutions Content
  getUPSContent: async (): Promise<UPSContentData> => {
    const data = await getCMSDocument<UPSContentData>("ups", defaultUPSContent);
    currentUPSContentStore = data;
    return data;
  },
  updateUPSContent: async (data: UPSContentData): Promise<UPSContentData> => {
    currentUPSContentStore = { ...data };
    await saveCMSDocument("ups", currentUPSContentStore);
    return currentUPSContentStore;
  },

  // Tailored Garments Content
  getGarmentProducts: async (): Promise<GarmentProductCMS[]> => {
    const products = await getCMSDocument<GarmentProductCMS[]>("garment_products", defaultGarmentProducts);
    currentGarmentProductsStore = products;
    return products;
  },
  saveGarmentProducts: async (products: GarmentProductCMS[]): Promise<GarmentProductCMS[]> => {
    currentGarmentProductsStore = [...products];
    await saveCMSDocument("garment_products", currentGarmentProductsStore);
    return currentGarmentProductsStore;
  },
  getGarmentCategories: async (): Promise<GarmentCategoryCMS[]> => {
    const categories = await getCMSDocument<GarmentCategoryCMS[]>("garment_categories", defaultGarmentCategories);
    currentGarmentCategoriesStore = categories;
    return categories;
  },
  saveGarmentCategories: async (categories: GarmentCategoryCMS[]): Promise<GarmentCategoryCMS[]> => {
    currentGarmentCategoriesStore = [...categories];
    await saveCMSDocument("garment_categories", currentGarmentCategoriesStore);
    return currentGarmentCategoriesStore;
  },

  // Media Library
  getMediaAssets: async (): Promise<MediaAsset[]> => {
    return getMediaAssetsDB();
  },
  getMediaById: async (id: string): Promise<MediaAsset | undefined> => {
    const assets = await getMediaAssetsDB();
    return assets.find((m) => m.id === id);
  },
  addMediaAsset: async (asset: MediaAsset): Promise<MediaAsset> => {
    return saveMediaAssetDB(asset);
  },
  updateMediaAsset: async (id: string, updated: Partial<MediaAsset>): Promise<MediaAsset> => {
    const assets = await getMediaAssetsDB();
    const target = assets.find((m) => m.id === id);
    const updatedAsset = { ...(target || ({} as MediaAsset)), ...updated, id };
    return saveMediaAssetDB(updatedAsset);
  },
  archiveMediaAsset: async (id: string): Promise<MediaAsset> => {
    return ContentRepository.updateMediaAsset(id, { status: "archived" });
  },
  checkMediaReferences: (mediaIdOrUrl: string): MediaReferenceCheck => {
    const refs: Array<{ type: string; title: string }> = [];
    const target = currentMediaAssetsStore.find((m) => m.id === mediaIdOrUrl || m.url === mediaIdOrUrl);
    const targetUrl = target ? target.url : mediaIdOrUrl;
    const targetId = target ? target.id : mediaIdOrUrl;

    const matches = (refUrl?: string) => refUrl && (refUrl === targetUrl || refUrl === targetId);

    currentGalleryItemsStore.forEach((g) => {
      if (matches(g.mediaUrl) || g.mediaId === targetId) {
        refs.push({ type: "Gallery Item", title: g.title });
      }
    });

    currentHomepageStore.hero.slides.forEach((s: any) => {
      if (matches(s.imageUrl)) {
        refs.push({ type: "Homepage Hero Slide", title: s.title });
      }
    });

    if (matches(currentAboutStore.intro.mainImageRef)) {
      refs.push({ type: "About Page Main Image", title: currentAboutStore.intro.heading });
    }
    if (matches(currentAboutStore.leadership.profileImageRef)) {
      refs.push({ type: "About Leadership Portrait", title: currentAboutStore.leadership.ownerName });
    }

    currentTelecomUnitsStore.forEach((u) => {
      if (matches(u.imageRef)) refs.push({ type: "Telecom PIU Unit", title: u.name });
    });
    currentTelecomServicesStore.forEach((s) => {
      if (matches(s.imageRef)) refs.push({ type: "Telecom Service", title: s.name });
    });

    if (currentEVContentStore?.overview?.mainImageRef && matches(currentEVContentStore.overview.mainImageRef)) {
      refs.push({ type: "EV Conversion Overview Image", title: currentEVContentStore.overview.heading || "EV Overview" });
    }

    if (currentUPSContentStore?.overview?.mainImageRef && matches(currentUPSContentStore.overview.mainImageRef)) {
      refs.push({ type: "UPS Solutions Overview Image", title: currentUPSContentStore.overview.heading || "UPS Overview" });
    }
    (currentUPSContentStore.products || []).forEach((p: any) => {
      if (matches(p.imageRef)) refs.push({ type: "UPS Product", title: p.name || p.title || "Product" });
    });

    currentGarmentProductsStore.forEach((gp: any) => {
      if ((gp.images || []).some((img: any) => matches(img))) {
        refs.push({ type: "Garments Product", title: gp.name || gp.title || "Garment" });
      }
    });

    return {
      isReferenced: refs.length > 0,
      referenceCount: refs.length,
      references: refs,
      inUse: refs.length > 0,
      count: refs.length,
      usageLocations: refs.map((r) => ({ component: r.type, field: "imageRef", title: r.title })),
    };
  },
  deleteMediaAsset: async (id: string): Promise<{ success: boolean; message: string }> => {
    const check = ContentRepository.checkMediaReferences(id);
    if (check.isReferenced || check.inUse) {
      const refName = check.references?.[0]?.title || check.usageLocations?.[0]?.title || "Component";
      return {
        success: false,
        message: `Cannot delete asset: Referenced in ${check.referenceCount || check.count} places (${refName}). Please archive instead.`,
      };
    }
    await deleteMediaAssetDB(id);
    return { success: true, message: "Media asset deleted successfully." };
  },

  // Project Gallery
  getGalleryItems: async (): Promise<GalleryItemCMS[]> => getGalleryItemsDB(),
  getPublishedGalleryItems: async (): Promise<GalleryItemCMS[]> => {
    const items = await getGalleryItemsDB();
    return items.filter((item) => item.status === "published").sort((a, b) => a.displayOrder - b.displayOrder);
  },
  saveGalleryItems: async (items: GalleryItemCMS[]): Promise<GalleryItemCMS[]> => saveGalleryItemsDB(items),

  // Customer Enquiries
  getEnquiries: async (
    params: EnquiryFilterParams = {}
  ): Promise<{ items: Enquiry[]; total: number; page: number; totalPages: number }> => {
    const { search, status, division, priority, page = 1, limit = 20 } = params;

    try {
      const collection = await getEnquiriesCollection();
      if (collection) {
        const filter: any = {};
        if (status && status !== "all") filter.status = status;
        if (division && division !== "all") filter.division = division;
        if (priority && priority !== "all") filter.priority = priority;

        if (search) {
          const q = search.trim();
          const regex = new RegExp(q, "i");
          filter.$or = [
            { name: regex },
            { email: regex },
            { phone: regex },
            { company: regex },
            { subject: regex },
            { message: regex },
          ];
        }

        const total = await collection.countDocuments(filter);
        const totalPages = Math.ceil(total / limit) || 1;
        const skip = (page - 1) * limit;

        const docs = await collection
          .find(filter)
          .sort({ createdAt: -1 })
          .skip(skip)
          .limit(limit)
          .toArray();

        const items: Enquiry[] = docs.map((doc: any) => {
          const { _id, ...rest } = doc;
          return { ...rest, id: rest.id || String(_id) };
        });

        return { items, total, page, totalPages };
      }
    } catch (err) {
      console.error("[CMS] MongoDB getEnquiries error, falling back to memory:", err);
    }

    let filtered = [...currentEnquiriesStore];
    if (status && status !== "all") filtered = filtered.filter((e) => e.status === status);
    if (division && division !== "all") filtered = filtered.filter((e) => e.division === division);
    if (priority && priority !== "all") filtered = filtered.filter((e) => e.priority === priority);
    if (search) {
      const q = search.toLowerCase();
      filtered = filtered.filter(
        (e) =>
          e.name.toLowerCase().includes(q) ||
          e.email.toLowerCase().includes(q) ||
          e.phone.toLowerCase().includes(q) ||
          (e.company && e.company.toLowerCase().includes(q)) ||
          (e.subject && e.subject.toLowerCase().includes(q))
      );
    }

    filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    const total = filtered.length;
    const totalPages = Math.ceil(total / limit) || 1;
    const startIndex = (page - 1) * limit;
    const paginatedItems = filtered.slice(startIndex, startIndex + limit);

    return { items: paginatedItems, total, page, totalPages };
  },

  getEnquiryById: async (id: string): Promise<Enquiry | undefined> => {
    try {
      const collection = await getEnquiriesCollection();
      if (collection) {
        const doc = await collection.findOne({ id });
        if (doc) {
          const { _id, ...rest } = doc as any;
          return { ...rest, id: rest.id || String(_id) };
        }
      }
    } catch (err) {
      console.error("[CMS] MongoDB getEnquiryById error:", err);
    }
    return currentEnquiriesStore.find((e) => e.id === id);
  },

  createEnquiry: async (input: {
    name: string;
    email: string;
    phone: string;
    company?: string;
    division: BusinessDivisionKey;
    subject?: string;
    message: string;
  }): Promise<Enquiry> => {
    const divisionLabels: Record<BusinessDivisionKey, string> = {
      telecom: "Telecom Services",
      ev: "EV Scooter Conversion",
      ups: "UPS Solutions",
      garments: "Tailored Garments",
      general: "General Enquiry",
    };

    const newEnquiry: Enquiry = {
      id: `enq-${Date.now()}`,
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      phone: input.phone.trim(),
      company: input.company ? input.company.trim() : undefined,
      division: input.division,
      divisionLabel: divisionLabels[input.division] || "General Enquiry",
      subject: input.subject ? input.subject.trim() : undefined,
      message: input.message.trim(),
      status: "new",
      priority: "normal",
      source: "Website Contact Form",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      internalNotes: [],
    };

    currentEnquiriesStore = [newEnquiry, ...currentEnquiriesStore];

    try {
      const collection = await getEnquiriesCollection();
      if (collection) {
        await collection.insertOne({ ...newEnquiry });
        console.log(`[CMS] Persisted new enquiry ${newEnquiry.id} to MongoDB Atlas.`);
      }
    } catch (err) {
      console.error("[CMS] Failed to insert enquiry to MongoDB Atlas:", err);
    }

    return newEnquiry;
  },

  updateEnquiryStatus: async (id: string, newStatus: EnquiryStatus): Promise<Enquiry | undefined> => {
    const now = new Date().toISOString();
    const updateFields: any = { status: newStatus, updatedAt: now };

    if (newStatus === "contacted") updateFields.contactedAt = now;
    if (newStatus === "resolved") updateFields.resolvedAt = now;

    currentEnquiriesStore = currentEnquiriesStore.map((e) => (e.id === id ? { ...e, ...updateFields } : e));

    try {
      const collection = await getEnquiriesCollection();
      if (collection) {
        await collection.updateOne({ id }, { $set: updateFields });
      }
    } catch (err) {
      console.error("[CMS] MongoDB updateEnquiryStatus error:", err);
    }

    return currentEnquiriesStore.find((e) => e.id === id);
  },

  updateEnquiryPriority: async (id: string, priority: EnquiryPriority): Promise<Enquiry | undefined> => {
    const now = new Date().toISOString();
    currentEnquiriesStore = currentEnquiriesStore.map((e) => (e.id === id ? { ...e, priority, updatedAt: now } : e));

    try {
      const collection = await getEnquiriesCollection();
      if (collection) {
        await collection.updateOne({ id }, { $set: { priority, updatedAt: now } });
      }
    } catch (err) {
      console.error("[CMS] MongoDB updateEnquiryPriority error:", err);
    }

    return currentEnquiriesStore.find((e) => e.id === id);
  },

  addEnquiryNote: async (id: string, text: string, author: string): Promise<Enquiry | undefined> => {
    const now = new Date().toISOString();
    const note = {
      id: `note-${Date.now()}`,
      text: text.trim(),
      createdBy: author,
      createdAt: now,
    };

    let updatedEnquiry: Enquiry | undefined;
    currentEnquiriesStore = currentEnquiriesStore.map((e) => {
      if (e.id === id) {
        updatedEnquiry = { ...e, internalNotes: [...(e.internalNotes || []), note], updatedAt: now };
        return updatedEnquiry;
      }
      return e;
    });

    try {
      const collection = await getEnquiriesCollection();
      if (collection && updatedEnquiry) {
        await collection.updateOne({ id }, { $set: { internalNotes: updatedEnquiry.internalNotes, updatedAt: now } });
      }
    } catch (err) {
      console.error("[CMS] MongoDB addEnquiryNote error:", err);
    }

    return updatedEnquiry;
  },

  archiveEnquiry: async (id: string): Promise<Enquiry | undefined> => {
    return ContentRepository.updateEnquiryStatus(id, "archived");
  },

  getEnquiryCounts: async (): Promise<EnquiryCounts> => {
    try {
      const collection = await getEnquiriesCollection();
      if (collection) {
        const total = await collection.countDocuments({});
        const newCount = await collection.countDocuments({ status: "new" });
        const inProgressCount = await collection.countDocuments({
          status: { $in: ["in_progress", "contacted"] },
        });
        const highPriorityCount = await collection.countDocuments({
          priority: { $in: ["high", "urgent"] },
          status: { $nin: ["resolved", "archived"] },
        });

        return { total, newCount, inProgressCount, highPriorityCount };
      }
    } catch (err) {
      console.error("[CMS] MongoDB getEnquiryCounts error:", err);
    }

    const total = currentEnquiriesStore.length;
    const newCount = currentEnquiriesStore.filter((e) => e.status === "new").length;
    const inProgressCount = currentEnquiriesStore.filter(
      (e) => e.status === "in_progress" || e.status === "contacted"
    ).length;
    const highPriorityCount = currentEnquiriesStore.filter(
      (e) => (e.priority === "high" || e.priority === "urgent") && e.status !== "resolved" && e.status !== "archived"
    ).length;

    return { total, newCount, inProgressCount, highPriorityCount };
  },

  // SEO Settings
  getSEOSettings: async (): Promise<SEOSettingsItem[]> => {
    const data = await getCMSDocument<SEOSettingsItem[]>("seo", defaultSEOSettings);
    currentSEOSettingsStore = data;
    return data;
  },
  getSEOSettingByPageKey: async (pageKey: string): Promise<SEOSettingsItem | undefined> => {
    const list = await ContentRepository.getSEOSettings();
    return list.find((item) => item.pageKey === pageKey);
  },
  updateSEOSetting: async (pageKey: string, updated: Partial<SEOSettingsItem>): Promise<SEOSettingsItem> => {
    const list = await ContentRepository.getSEOSettings();
    const now = new Date().toISOString();
    const updatedList = list.map((item) => (item.pageKey === pageKey ? { ...item, ...updated, updatedAt: now } : item));
    await saveCMSDocument("seo", updatedList);
    currentSEOSettingsStore = updatedList;
    return (
      updatedList.find((item) => item.pageKey === pageKey) ||
      ({ pageKey, ...updated, updatedAt: now } as SEOSettingsItem)
    );
  },

  // Admin Users
  getAdminUsers: async (): Promise<AdminUserRecord[]> => {
    const users = await getAdminUsersDBInternal();
    return users.map((u) => sanitizeAdminUser(u) as AdminUserRecord);
  },
  getAdminUserByEmail: async (email: string): Promise<AdminUserRecord | undefined> => {
    const cleanEmail = email.trim().toLowerCase();
    const users = await getAdminUsersDBInternal();
    return users.find((u) => u.email.trim().toLowerCase() === cleanEmail);
  },
  getAdminUserById: async (id: string): Promise<AdminUserRecord | undefined> => {
    const users = await getAdminUsersDBInternal();
    const target = users.find((u) => u.id === id);
    return target ? (sanitizeAdminUser(target) as AdminUserRecord) : undefined;
  },
  createAdminUser: async (input: {
    name: string;
    email: string;
    password: string;
    role: AdminRole;
    status: AdminUserStatus;
  }): Promise<{ success: boolean; message: string; data?: AdminUserRecord }> => {
    const users = await getAdminUsersDBInternal();
    const cleanEmail = input.email.trim().toLowerCase();
    const existing = users.find((u) => u.email.trim().toLowerCase() === cleanEmail);
    if (existing) {
      return { success: false, message: "An account with this email already exists." };
    }

    if (!input.password || input.password.length < 8) {
      return { success: false, message: "Password must be at least 8 characters in length." };
    }

    const passwordHash = await hashPassword(input.password);

    const roleTitles: Record<AdminRole, string> = {
      SUPER_ADMIN: "Owner & Super Admin",
      CONTENT_MANAGER: "Website Content Editor",
      ENQUIRY_MANAGER: "Client Enquiry Manager",
      MEDIA_MANAGER: "Media Library Curator",
    };

    const now = new Date().toISOString();
    const newUser: AdminUserRecord = {
      id: `admin-usr-${Date.now()}`,
      name: input.name.trim(),
      email: cleanEmail,
      role: input.role,
      roleTitle: roleTitles[input.role] || input.role,
      status: input.status,
      passwordHash,
      createdAt: now,
      updatedAt: now,
    };

    const updatedUsers = [newUser, ...users];
    await saveAdminUsersDB(updatedUsers);
    await ContentRepository.logActivity({
      actorName: "System",
      actorRole: "SUPER_ADMIN",
      action: "Created Admin User Account",
      entityType: "AdminUser",
      entityTitle: `${newUser.name} (${newUser.role})`,
    });

    return {
      success: true,
      message: `Admin account for ${newUser.name} created successfully.`,
      data: sanitizeAdminUser(newUser) as AdminUserRecord,
    };
  },

  updateAdminPassword: async (
    id: string,
    newPasswordHash: string
  ): Promise<{ success: boolean; message: string }> => {
    const users = await getAdminUsersDBInternal();
    const target = users.find((u) => u.id === id);
    if (!target) return { success: false, message: "User account not found." };

    const now = new Date().toISOString();
    const updatedUsers = users.map((u) =>
      u.id === id ? { ...u, passwordHash: newPasswordHash, updatedAt: now } : u
    );

    await saveAdminUsersDB(updatedUsers);
    return { success: true, message: "Password changed successfully." };
  },

  updateAdminLastLogin: async (id: string): Promise<void> => {
    try {
      const users = await getAdminUsersDBInternal();
      const now = new Date().toISOString();
      const updatedUsers = users.map((u) => (u.id === id ? { ...u, lastLoginAt: now } : u));
      await saveAdminUsersDB(updatedUsers);
    } catch (err) {
      console.error("[CMS] updateAdminLastLogin error:", err);
    }
  },

  updateAdminUser: async (
    id: string,
    updates: Partial<AdminUserRecord>,
    requesterId?: string
  ): Promise<{ success: boolean; message: string; data?: AdminUserRecord }> => {
    const users = await getAdminUsersDBInternal();
    const target = users.find((u) => u.id === id);
    if (!target) return { success: false, message: "User account not found." };

    if (requesterId && requesterId === id) {
      if (updates.status === "inactive") {
        return { success: false, message: "Security Warning: You cannot deactivate your own administrative account." };
      }
      if (updates.role && updates.role !== "SUPER_ADMIN" && target.role === "SUPER_ADMIN") {
        return { success: false, message: "Security Warning: You cannot remove your own Super Admin role." };
      }
    }

    if (target.role === "SUPER_ADMIN") {
      const activeSuperAdmins = users.filter((u) => u.role === "SUPER_ADMIN" && u.status === "active");
      const isDemotingOrDeactivating =
        (updates.status === "inactive" && target.status === "active") ||
        (updates.role && updates.role !== "SUPER_ADMIN");

      if (activeSuperAdmins.length <= 1 && isDemotingOrDeactivating) {
        return {
          success: false,
          message: "System Safety Action: At least one active Super Admin account must remain in the CMS.",
        };
      }
    }

    const roleTitles: Record<AdminRole, string> = {
      SUPER_ADMIN: "Owner & Super Admin",
      CONTENT_MANAGER: "Website Content Editor",
      ENQUIRY_MANAGER: "Client Enquiry Manager",
      MEDIA_MANAGER: "Media Library Curator",
    };

    const now = new Date().toISOString();
    const updatedUsers = users.map((u) => {
      if (u.id === id) {
        return {
          ...u,
          ...updates,
          roleTitle: updates.role ? roleTitles[updates.role] : u.roleTitle,
          updatedAt: now,
        };
      }
      return u;
    });

    await saveAdminUsersDB(updatedUsers);
    const updatedUser = updatedUsers.find((u) => u.id === id);

    await ContentRepository.logActivity({
      actorName: "Super Admin",
      actorRole: "SUPER_ADMIN",
      action: "Updated Admin Account Details",
      entityType: "AdminUser",
      entityTitle: `${target.name} (${updates.role || target.role})`,
    });

    return {
      success: true,
      message: `Account details updated for ${target.name}.`,
      data: updatedUser ? (sanitizeAdminUser(updatedUser) as AdminUserRecord) : undefined,
    };
  },

  toggleAdminUserStatus: async (id: string, requesterId?: string): Promise<{ success: boolean; message: string; data?: AdminUserRecord }> => {
    const users = await getAdminUsersDBInternal();
    const target = users.find((u) => u.id === id);
    if (!target) return { success: false, message: "User account not found." };
    const newStatus: AdminUserStatus = target.status === "active" ? "inactive" : "active";
    return ContentRepository.updateAdminUser(id, { status: newStatus }, requesterId);
  },

  // Activity Logs
  getActivityLogs: async (): Promise<ActivityLogEntry[]> => getActivityLogsDB(),
  logActivity: async (entry: {
    actorName: string;
    actorRole: AdminRole;
    action: string;
    entityType: string;
    entityTitle: string;
  }): Promise<ActivityLogEntry> => {
    const newEntry: ActivityLogEntry = {
      ...entry,
      id: `act-${Date.now()}`,
      timestamp: new Date().toISOString(),
    };
    return logActivityDB(newEntry);
  },

  // FAQ Section
  getFAQSection: async (): Promise<FAQSectionContent> => {
    const data = await getCMSDocument<FAQSectionContent>("faq", defaultFAQSectionContent);
    currentFAQSectionStore = data;
    return data;
  },

  updateFAQSection: async (updatedData: Partial<FAQSectionContent>): Promise<FAQSectionContent> => {
    const current = await ContentRepository.getFAQSection();
    currentFAQSectionStore = {
      ...current,
      ...updatedData,
      items: updatedData.items ? [...updatedData.items] : current.items,
    };
    await saveCMSDocument("faq", currentFAQSectionStore);
    return { ...currentFAQSectionStore };
  },

  createFAQItem: async (itemData: Omit<FAQItem, "id">): Promise<FAQItem> => {
    const current = await ContentRepository.getFAQSection();
    const newItem: FAQItem = {
      ...itemData,
      id: `faq-${Date.now()}`,
    };
    currentFAQSectionStore = { ...current, items: [...current.items, newItem] };
    await saveCMSDocument("faq", currentFAQSectionStore);
    return newItem;
  },

  updateFAQItem: async (id: string, updatedData: Partial<FAQItem>): Promise<FAQItem | null> => {
    const current = await ContentRepository.getFAQSection();
    const idx = current.items.findIndex((p: FAQItem) => p.id === id);
    if (idx === -1) return null;
    const updatedItems = [...current.items];
    updatedItems[idx] = {
      ...updatedItems[idx],
      ...updatedData,
    };
    currentFAQSectionStore = { ...current, items: updatedItems };
    await saveCMSDocument("faq", currentFAQSectionStore);
    return { ...currentFAQSectionStore.items[idx] };
  },

  deleteFAQItem: async (id: string): Promise<boolean> => {
    const current = await ContentRepository.getFAQSection();
    const initialLen = current.items.length;
    const filtered = current.items.filter((p: FAQItem) => p.id !== id);
    if (filtered.length === initialLen) return false;
    currentFAQSectionStore = { ...current, items: filtered };
    await saveCMSDocument("faq", currentFAQSectionStore);
    return true;
  },
};
