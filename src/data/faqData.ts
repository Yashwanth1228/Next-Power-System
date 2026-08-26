import { FAQSectionContent } from "@/types/faq";

export const defaultFAQData: FAQSectionContent = {
  enabled: true,
  eyebrow: "QUESTIONS & ANSWERS",
  title: "Frequently Asked Questions",
  description:
    "Find clear answers to common questions about Next Power System's telecom field services, EV scooter conversions, UPS power backup manufacturing, and tailored garments.",
  ctaLabel: "Still Have Questions? Get in Touch",
  ctaHref: "/contact",
  items: [
    {
      id: "faq-1",
      question: "What core services does Next Power System provide?",
      answer:
        "Next Power System (Proprietor: Dhanraj R.N.) operates across four specialized divisions: Telecom Tower PIU Panel Field Services, Petrol-to-Electric Scooter Conversions, UPS Power System Manufacturing & Supply, and Tailored Garments.",
      category: "General",
      displayOrder: 1,
      active: true,
    },
    {
      id: "faq-2",
      question: "What telecom infrastructure services are offered for mobile tower sites?",
      answer:
        "We provide field engineering audits, scheduled preventive maintenance routines, fault troubleshooting, and replacement spares for Power Interface Units (PIU), including PMU, PU, PSU, ACPDB, and IPU panels.",
      category: "Telecom Services",
      displayOrder: 2,
      active: true,
    },
    {
      id: "faq-3",
      question: "How does the petrol scooter to electric conversion service work?",
      answer:
        "Our electric conversion process retrofits traditional petrol two-wheelers by removing petrol engine components and integrating electric motors, battery storage packs, digital controllers, and electrical harnesses onto existing frames.",
      category: "EV Conversion",
      displayOrder: 3,
      active: true,
    },
    {
      id: "faq-4",
      question: "Does Next Power System manufacture and supply commercial UPS systems?",
      answer:
        "Yes. We assemble and supply Uninterrupted Power Supply (UPS) units engineered for commercial and industrial applications to maintain continuous electrical protection and power backup.",
      category: "UPS Solutions",
      displayOrder: 4,
      active: true,
    },
    {
      id: "faq-5",
      question: "What custom apparel services are provided by the garments division?",
      answer:
        "Our garments division crafts tailored apparel according to client specifications, order volumes, and custom fabric preferences.",
      category: "Tailored Garments",
      displayOrder: 5,
      active: true,
    },
    {
      id: "faq-6",
      question: "How can I inquire about a service or request a consultation?",
      answer:
        "You can submit your technical requirement or service inquiry through the direct consultation form on our Contact page. Our team will review your inquiry and follow up promptly.",
      category: "Contact & Support",
      displayOrder: 6,
      active: true,
    },
  ],
};
