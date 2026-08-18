import { NavItem } from "@/types/navigation";

export const navigationLinks: NavItem[] = [
  { title: "Home", href: "/" },
  { title: "About", href: "/about" },
  {
    title: "Solutions",
    href: "#",
    children: [
      {
        title: "Telecom Services",
        href: "/telecom-services",
        description: "PIU units (PMU, PU, PSU, ACPDB, IPU) & tower maintenance audits",
        iconName: "Radio",
      },
      {
        title: "EV Conversion",
        href: "/ev-conversion",
        description: "Petrol scooter to battery/electric scooter retrofit solutions",
        iconName: "Zap",
      },
      {
        title: "UPS Solutions",
        href: "/ups-solutions",
        description: "Custom UPS manufacturing and industrial power sales",
        iconName: "BatteryCharging",
      },
      {
        title: "Tailored Garments",
        href: "/garments",
        description: "Precision-crafted garments tailored to specifications",
        iconName: "Scissors",
      },
    ],
  },
  { title: "Gallery", href: "/gallery" },
  { title: "Contact", href: "/contact" },
];
