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

// INITIAL SEEDED DEFAULTS FOR PHASE 7 — ADMIN USERS & RBAC
const defaultAdminUsers: AdminUserRecord[] = [
  {
    id: "admin-dhanraj-01",
    name: "Dhanraj R.N.",
    email: "admin@nextpowersystem.com",
    role: "SUPER_ADMIN",
    roleTitle: "Owner & Super Admin",
    status: "active",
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

// In-Memory Repository Storage
let currentHomepageStore: HomepageContentData = JSON.parse(JSON.stringify(defaultHomepageContent));
let currentAboutStore: AboutPageContentData = JSON.parse(JSON.stringify(defaultAboutPageContent));
let currentDivisionsStore: BusinessDivisionCMS[] = JSON.parse(JSON.stringify(defaultDivisionsCMS));
let currentNavigationStore: NavigationItemCMS[] = JSON.parse(JSON.stringify(defaultNavigationCMS));
let currentSiteSettingsStore: SiteSettingsCMS = JSON.parse(JSON.stringify(defaultSiteSettingsCMS));

// Phase 3 Stores
let currentTelecomUnitsStore: TelecomUnitCMS[] = JSON.parse(JSON.stringify(defaultTelecomUnits));
let currentTelecomServicesStore: TelecomServiceCMS[] = JSON.parse(JSON.stringify(defaultTelecomServices));
let currentEVContentStore: EVConversionContentData = JSON.parse(JSON.stringify(defaultEVContent));
let currentUPSContentStore: UPSContentData = JSON.parse(JSON.stringify(defaultUPSContent));
let currentGarmentProductsStore: GarmentProductCMS[] = JSON.parse(JSON.stringify(defaultGarmentProducts));
let currentGarmentCategoriesStore: GarmentCategoryCMS[] = JSON.parse(JSON.stringify(defaultGarmentCategories));

// Phase 4 Stores
let currentMediaAssetsStore: MediaAsset[] = JSON.parse(JSON.stringify(defaultMediaAssets));
let currentGalleryItemsStore: GalleryItemCMS[] = JSON.parse(JSON.stringify(defaultGalleryItems));

// Phase 5 Store
let currentEnquiriesStore: Enquiry[] = JSON.parse(JSON.stringify(defaultEnquiries));

// Phase 6 Store
let currentSEOSettingsStore: SEOSettingsItem[] = JSON.parse(JSON.stringify(defaultSEOSettings));

// Phase 7 Store
let currentAdminUsersStore: AdminUserRecord[] = JSON.parse(JSON.stringify(defaultAdminUsers));
let currentActivityLogsStore: ActivityLogEntry[] = JSON.parse(JSON.stringify(defaultActivityLogs));

export const ContentRepository = {
  // Phase 1 & 2 Methods
  getHomepageContent: (): HomepageContentData => ({
    ...currentHomepageStore,
    faqSection: { ...currentFAQSectionStore, items: [...currentFAQSectionStore.items] },
  }),
  updateHomepageContent: (data: HomepageContentData): HomepageContentData => {
    const { faqSection, ...rest } = data;
    currentHomepageStore = { ...rest };
    if (faqSection) {
      currentFAQSectionStore = {
        ...currentFAQSectionStore,
        ...faqSection,
        items: faqSection.items ? [...faqSection.items] : currentFAQSectionStore.items,
      };
    }
    return {
      ...currentHomepageStore,
      faqSection: { ...currentFAQSectionStore, items: [...currentFAQSectionStore.items] },
    };
  },

  getAboutContent: (): AboutPageContentData => currentAboutStore,
  updateAboutContent: (data: AboutPageContentData): AboutPageContentData => {
    currentAboutStore = { ...data };
    return currentAboutStore;
  },

  getDivisions: (): BusinessDivisionCMS[] => currentDivisionsStore,
  getDivisionById: (id: string): BusinessDivisionCMS | undefined =>
    currentDivisionsStore.find((d) => d.id === id || d.slug === id),
  updateDivision: (id: string, updated: Partial<BusinessDivisionCMS>): BusinessDivisionCMS => {
    currentDivisionsStore = currentDivisionsStore.map((d) =>
      d.id === id || d.slug === id ? { ...d, ...updated } : d
    );
    return currentDivisionsStore.find((d) => d.id === id || d.slug === id) || (updated as BusinessDivisionCMS);
  },
  saveDivisionsList: (list: BusinessDivisionCMS[]): BusinessDivisionCMS[] => {
    currentDivisionsStore = [...list];
    return currentDivisionsStore;
  },

  getNavigation: (): NavigationItemCMS[] => currentNavigationStore,
  updateNavigation: (list: NavigationItemCMS[]): NavigationItemCMS[] => {
    currentNavigationStore = [...list];
    return currentNavigationStore;
  },

  getSiteSettings: (): SiteSettingsCMS => currentSiteSettingsStore,
  updateSiteSettings: (data: SiteSettingsCMS): SiteSettingsCMS => {
    currentSiteSettingsStore = { ...data };
    return currentSiteSettingsStore;
  },

  // PHASE 3 METHODS
  getTelecomUnits: (): TelecomUnitCMS[] => currentTelecomUnitsStore,
  saveTelecomUnits: (units: TelecomUnitCMS[]): TelecomUnitCMS[] => {
    currentTelecomUnitsStore = [...units];
    return currentTelecomUnitsStore;
  },
  getTelecomServices: (): TelecomServiceCMS[] => currentTelecomServicesStore,
  saveTelecomServices: (services: TelecomServiceCMS[]): TelecomServiceCMS[] => {
    currentTelecomServicesStore = [...services];
    return currentTelecomServicesStore;
  },

  getEVContent: (): EVConversionContentData => currentEVContentStore,
  updateEVContent: (data: EVConversionContentData): EVConversionContentData => {
    currentEVContentStore = { ...data };
    return currentEVContentStore;
  },

  getUPSContent: (): UPSContentData => currentUPSContentStore,
  updateUPSContent: (data: UPSContentData): UPSContentData => {
    currentUPSContentStore = { ...data };
    return currentUPSContentStore;
  },

  getGarmentProducts: (): GarmentProductCMS[] => currentGarmentProductsStore,
  saveGarmentProducts: (products: GarmentProductCMS[]): GarmentProductCMS[] => {
    currentGarmentProductsStore = [...products];
    return currentGarmentProductsStore;
  },
  getGarmentCategories: (): GarmentCategoryCMS[] => currentGarmentCategoriesStore,
  saveGarmentCategories: (categories: GarmentCategoryCMS[]): GarmentCategoryCMS[] => {
    currentGarmentCategoriesStore = [...categories];
    return currentGarmentCategoriesStore;
  },

  // PHASE 4 METHODS
  getMediaAssets: (): MediaAsset[] => currentMediaAssetsStore,
  getMediaById: (id: string): MediaAsset | undefined =>
    currentMediaAssetsStore.find((m) => m.id === id),
  addMediaAsset: (asset: MediaAsset): MediaAsset => {
    currentMediaAssetsStore = [asset, ...currentMediaAssetsStore];
    return asset;
  },
  updateMediaAsset: (id: string, updated: Partial<MediaAsset>): MediaAsset => {
    currentMediaAssetsStore = currentMediaAssetsStore.map((m) =>
      m.id === id ? { ...m, ...updated } : m
    );
    return currentMediaAssetsStore.find((m) => m.id === id) || (updated as MediaAsset);
  },
  archiveMediaAsset: (id: string): MediaAsset => {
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

  deleteMediaAsset: (id: string): { success: boolean; message: string } => {
    const check = ContentRepository.checkMediaReferences(id);
    if (check.isReferenced || check.inUse) {
      const refName = check.references?.[0]?.title || check.usageLocations?.[0]?.title || "Component";
      return {
        success: false,
        message: `Cannot delete asset: Referenced in ${check.referenceCount || check.count} places (${refName}). Please archive instead.`,
      };
    }

    currentMediaAssetsStore = currentMediaAssetsStore.filter((m) => m.id !== id);
    return { success: true, message: "Media asset deleted successfully." };
  },

  getGalleryItems: (): GalleryItemCMS[] => currentGalleryItemsStore,
  getPublishedGalleryItems: (): GalleryItemCMS[] =>
    currentGalleryItemsStore
      .filter((item) => item.status === "published")
      .sort((a, b) => a.displayOrder - b.displayOrder),
  saveGalleryItems: (items: GalleryItemCMS[]): GalleryItemCMS[] => {
    currentGalleryItemsStore = [...items];
    return currentGalleryItemsStore;
  },

  // PHASE 5 METHODS
  getEnquiries: (params: EnquiryFilterParams = {}): { items: Enquiry[]; total: number; page: number; totalPages: number } => {
    const { search, status, division, priority, page = 1, limit = 20 } = params;

    let filtered = [...currentEnquiriesStore];

    if (status && status !== "all") {
      filtered = filtered.filter((e) => e.status === status);
    }

    if (division && division !== "all") {
      filtered = filtered.filter((e) => e.division === division);
    }

    if (priority && priority !== "all") {
      filtered = filtered.filter((e) => e.priority === priority);
    }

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

    return {
      items: paginatedItems,
      total,
      page,
      totalPages,
    };
  },

  getEnquiryById: (id: string): Enquiry | undefined => currentEnquiriesStore.find((e) => e.id === id),

  createEnquiry: (input: {
    name: string;
    email: string;
    phone: string;
    company?: string;
    division: BusinessDivisionKey;
    subject?: string;
    message: string;
  }): Enquiry => {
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
    return newEnquiry;
  },

  updateEnquiryStatus: (id: string, newStatus: EnquiryStatus): Enquiry | undefined => {
    const now = new Date().toISOString();
    currentEnquiriesStore = currentEnquiriesStore.map((e) => {
      if (e.id === id) {
        const updated: Enquiry = {
          ...e,
          status: newStatus,
          updatedAt: now,
        };

        if (newStatus === "contacted" && !e.contactedAt) {
          updated.contactedAt = now;
        }

        if (newStatus === "resolved" && !e.resolvedAt) {
          updated.resolvedAt = now;
        }

        return updated;
      }
      return e;
    });

    return currentEnquiriesStore.find((e) => e.id === id);
  },

  updateEnquiryPriority: (id: string, priority: EnquiryPriority): Enquiry | undefined => {
    const now = new Date().toISOString();
    currentEnquiriesStore = currentEnquiriesStore.map((e) =>
      e.id === id ? { ...e, priority, updatedAt: now } : e
    );
    return currentEnquiriesStore.find((e) => e.id === id);
  },

  addEnquiryNote: (id: string, text: string, author: string): Enquiry | undefined => {
    const now = new Date().toISOString();
    const note = {
      id: `note-${Date.now()}`,
      text: text.trim(),
      createdBy: author,
      createdAt: now,
    };

    currentEnquiriesStore = currentEnquiriesStore.map((e) =>
      e.id === id
        ? { ...e, internalNotes: [...e.internalNotes, note], updatedAt: now }
        : e
    );

    return currentEnquiriesStore.find((e) => e.id === id);
  },

  archiveEnquiry: (id: string): Enquiry | undefined => {
    return ContentRepository.updateEnquiryStatus(id, "archived");
  },

  getEnquiryCounts: (): EnquiryCounts => {
    const total = currentEnquiriesStore.length;
    const newCount = currentEnquiriesStore.filter((e) => e.status === "new").length;
    const inProgressCount = currentEnquiriesStore.filter(
      (e) => e.status === "in_progress" || e.status === "contacted"
    ).length;
    const highPriorityCount = currentEnquiriesStore.filter(
      (e) => (e.priority === "high" || e.priority === "urgent") && e.status !== "resolved" && e.status !== "archived"
    ).length;

    return {
      total,
      newCount,
      inProgressCount,
      highPriorityCount,
    };
  },

  // PHASE 6 METHODS
  getSEOSettings: (): SEOSettingsItem[] => currentSEOSettingsStore,
  getSEOSettingByPageKey: (pageKey: string): SEOSettingsItem | undefined =>
    currentSEOSettingsStore.find((item) => item.pageKey === pageKey),
  updateSEOSetting: (pageKey: string, updated: Partial<SEOSettingsItem>): SEOSettingsItem => {
    const now = new Date().toISOString();
    currentSEOSettingsStore = currentSEOSettingsStore.map((item) =>
      item.pageKey === pageKey ? { ...item, ...updated, updatedAt: now } : item
    );
    return (
      currentSEOSettingsStore.find((item) => item.pageKey === pageKey) ||
      ({ pageKey, ...updated, updatedAt: now } as SEOSettingsItem)
    );
  },

  // PHASE 7 — ADMIN USERS & RBAC METHODS
  getAdminUsers: (): AdminUserRecord[] => currentAdminUsersStore,
  getAdminUserById: (id: string): AdminUserRecord | undefined =>
    currentAdminUsersStore.find((u) => u.id === id),
  
  createAdminUser: (input: {
    name: string;
    email: string;
    role: AdminRole;
    status: AdminUserStatus;
  }): { success: boolean; message: string; data?: AdminUserRecord } => {
    const cleanEmail = input.email.trim().toLowerCase();
    const existing = currentAdminUsersStore.find((u) => u.email.toLowerCase() === cleanEmail);
    if (existing) {
      return { success: false, message: `An admin user with email '${cleanEmail}' already exists.` };
    }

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
      createdAt: now,
      updatedAt: now,
    };

    currentAdminUsersStore = [newUser, ...currentAdminUsersStore];
    ContentRepository.logActivity({
      actorName: "System",
      actorRole: "SUPER_ADMIN",
      action: "Created Admin User Account",
      entityType: "AdminUser",
      entityTitle: `${newUser.name} (${newUser.role})`,
    });

    return { success: true, message: `Admin account for ${newUser.name} created successfully.`, data: newUser };
  },

  updateAdminUser: (
    id: string,
    updates: Partial<AdminUserRecord>,
    requesterId?: string
  ): { success: boolean; message: string; data?: AdminUserRecord } => {
    const target = currentAdminUsersStore.find((u) => u.id === id);
    if (!target) return { success: false, message: "User account not found." };

    // GUARDRAIL 1: Self-Protection (Prevent removing own Super Admin role or deactivating self)
    if (requesterId && requesterId === id) {
      if (updates.status === "inactive") {
        return { success: false, message: "Security Warning: You cannot deactivate your own administrative account." };
      }
      if (updates.role && updates.role !== "SUPER_ADMIN" && target.role === "SUPER_ADMIN") {
        return { success: false, message: "Security Warning: You cannot remove your own Super Admin role." };
      }
    }

    // GUARDRAIL 2: Prevent leaving zero active Super Admins
    if (target.role === "SUPER_ADMIN") {
      const activeSuperAdmins = currentAdminUsersStore.filter((u) => u.role === "SUPER_ADMIN" && u.status === "active");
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
    currentAdminUsersStore = currentAdminUsersStore.map((u) => {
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

    const updatedUser = currentAdminUsersStore.find((u) => u.id === id);

    ContentRepository.logActivity({
      actorName: "Super Admin",
      actorRole: "SUPER_ADMIN",
      action: "Updated Admin Account Details",
      entityType: "AdminUser",
      entityTitle: `${target.name} (${updates.role || target.role})`,
    });

    return { success: true, message: `Account details updated for ${target.name}.`, data: updatedUser };
  },

  toggleAdminUserStatus: (id: string, requesterId?: string): { success: boolean; message: string; data?: AdminUserRecord } => {
    const target = currentAdminUsersStore.find((u) => u.id === id);
    if (!target) return { success: false, message: "User account not found." };
    const newStatus: AdminUserStatus = target.status === "active" ? "inactive" : "active";
    return ContentRepository.updateAdminUser(id, { status: newStatus }, requesterId);
  },

  // ACTIVITY LOGS
  getActivityLogs: (): ActivityLogEntry[] => currentActivityLogsStore,
  logActivity: (entry: {
    actorName: string;
    actorRole: AdminRole;
    action: string;
    entityType: string;
    entityTitle: string;
  }): ActivityLogEntry => {
    const newEntry: ActivityLogEntry = {
      id: `act-${Date.now()}`,
      actorName: entry.actorName,
      actorRole: entry.actorRole,
      action: entry.action,
      entityType: entry.entityType,
      entityTitle: entry.entityTitle,
      timestamp: new Date().toISOString(),
    };

    currentActivityLogsStore = [newEntry, ...currentActivityLogsStore.slice(0, 49)];
    return newEntry;
  },

  getFAQSection: (): FAQSectionContent => {
    return {
      ...currentFAQSectionStore,
      items: [...currentFAQSectionStore.items],
    };
  },

  updateFAQSection: (updatedData: Partial<FAQSectionContent>): FAQSectionContent => {
    currentFAQSectionStore = {
      ...currentFAQSectionStore,
      ...updatedData,
      items: updatedData.items ? [...updatedData.items] : currentFAQSectionStore.items,
    };
    return { ...currentFAQSectionStore };
  },

  createFAQItem: (itemData: Omit<FAQItem, "id">): FAQItem => {
    const newItem: FAQItem = {
      ...itemData,
      id: `faq-${Date.now()}`,
    };
    currentFAQSectionStore.items.push(newItem);
    return newItem;
  },

  updateFAQItem: (id: string, updatedData: Partial<FAQItem>): FAQItem | null => {
    const idx = currentFAQSectionStore.items.findIndex((p: FAQItem) => p.id === id);
    if (idx === -1) return null;
    currentFAQSectionStore.items[idx] = {
      ...currentFAQSectionStore.items[idx],
      ...updatedData,
    };
    return { ...currentFAQSectionStore.items[idx] };
  },

  deleteFAQItem: (id: string): boolean => {
    const initialLen = currentFAQSectionStore.items.length;
    currentFAQSectionStore.items = currentFAQSectionStore.items.filter((p: FAQItem) => p.id !== id);
    return currentFAQSectionStore.items.length < initialLen;
  },
};

let currentFAQSectionStore: FAQSectionContent = {
  ...defaultFAQData,
  items: [...defaultFAQData.items],
};
