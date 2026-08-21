export interface EVConversionStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface EVComponentItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: "Zap" | "BatteryCharging";
  highlights: string[];
}

export interface EVSpecificationField {
  label: string;
  value: string;
  status: "pending_client_data" | "confirmed";
}

export const evPageHeroData = {
  eyebrow: "EV CONVERSION DIVISION",
  title: "Transforming Petrol Scooters for Electric Mobility",
  description:
    "Next Power System provides petrol scooter to battery/electric scooter conversion by integrating an electric motor and battery system onto existing two-wheeler platforms.",
  image: "/images/hero-ev.jpg",
  imageAlt: "Petrol Scooter to Electric Scooter Conversion Retrofit",
};

export const evOverviewData = {
  badge: "CLEAN MOBILITY RETROFIT",
  statement: "One Scooter Platform. A Clean Electric Power System.",
  summary:
    "Conventional petrol scooters can be retrofitted into battery-powered electric scooters by replacing internal combustion engine components with an electric motor and battery assembly.",
  description:
    "This conversion process enables existing petrol scooter owners to transition to clean electric mobility. Next Power System focuses on integrating electric motors, battery packs, and power controllers to deliver a functional battery-operated scooter setup.",
  conceptFlow: [
    { label: "PETROL SCOOTER", sublabel: "Original Vehicle Chassis" },
    { label: "ENGINE DISASSEMBLY", sublabel: "Powertrain Removal" },
    { label: "MOTOR & BATTERY", sublabel: "Electric System Fitment" },
    { label: "ELECTRIC MOBILITY", sublabel: "Battery Scooter Setup" },
  ],
};

export const evConceptSteps: EVConversionStep[] = [
  {
    stepNumber: 1,
    title: "Scooter Assessment",
    description: "Evaluating petrol scooter chassis suitability and structural mounting condition.",
  },
  {
    stepNumber: 2,
    title: "Retrofit Planning",
    description: "Planning component placement for electric motor, battery pack, and controller.",
  },
  {
    stepNumber: 3,
    title: "Engine Disassembly",
    description: "Removing petrol engine, fuel tank, exhaust, and related mechanical assemblies.",
  },
  {
    stepNumber: 4,
    title: "Motor Integration",
    description: "Mounting the electric motor and configuring power transmission setup.",
  },
  {
    stepNumber: 5,
    title: "Battery & Wiring Setup",
    description: "Fitting the battery pack, motor controller, throttle control, and power wiring.",
  },
  {
    stepNumber: 6,
    title: "Functional Testing",
    description: "Verifying electrical connectivity, throttle response, and battery charging operation.",
  },
];

export const evComponentsData: EVComponentItem[] = [
  {
    id: "electric-motor",
    title: "Electric Motor System",
    subtitle: "Propulsion & Power Transmission Component",
    description:
      "Replaces the conventional internal combustion engine to deliver electric propulsion directly to the wheel assembly.",
    iconName: "Zap",
    highlights: [
      "Mounted to scooter chassis mounting points",
      "Driven by electronic motor controller unit",
      "Direct electrical propulsion response",
    ],
  },
  {
    id: "battery-system",
    title: "Battery System & Controller",
    subtitle: "Energy Storage & Power Management",
    description:
      "Stores electrical energy and manages power delivery to the electric motor during scooter operation.",
    iconName: "BatteryCharging",
    highlights: [
      "Replaces conventional petrol fuel storage",
      "Powers motor controller & electrical harness",
      "Rechargeable battery power source",
    ],
  },
];

export const evSpecificationsList: EVSpecificationField[] = [
  { label: "Motor Power Rating", value: "Details to be provided by Next Power System", status: "pending_client_data" },
  { label: "Battery Capacity", value: "Details to be provided by Next Power System", status: "pending_client_data" },
  { label: "Battery Pack Type", value: "Details to be provided by Next Power System", status: "pending_client_data" },
  { label: "Controller System", value: "Details to be provided by Next Power System", status: "pending_client_data" },
  { label: "Charging System", value: "Details to be provided by Next Power System", status: "pending_client_data" },
  { label: "Expected Range", value: "Details to be provided by Next Power System", status: "pending_client_data" },
  { label: "Supported Scooter Models", value: "Details to be provided by Next Power System", status: "pending_client_data" },
  { label: "Warranty & Coverage", value: "Details to be provided by Next Power System", status: "pending_client_data" },
];

export const evAdvantagesData = [
  {
    title: "Powertrain Transition",
    description: "Replaces petrol engine mechanical assemblies with electric motor propulsion.",
    icon: "Zap",
  },
  {
    title: "Platform Re-use",
    description: "Utilizes the existing scooter chassis structure without needing a new vehicle purchase.",
    icon: "RefreshCw",
  },
  {
    title: "Electric Mobility",
    description: "Operates on rechargeable electrical energy stored within the integrated battery system.",
    icon: "Leaf",
  },
  {
    title: "Engineered Retrofit",
    description: "Structured integration of electric motor, battery pack, and controller power wiring.",
    icon: "Wrench",
  },
];

export const evCtaData = {
  eyebrow: "CONNECT WITH OUR EV TEAM",
  title: "Interested in Converting Your Scooter?",
  description:
    "Connect with Next Power System to discuss your petrol scooter conversion requirement or explore our clean mobility retrofit approach.",
  primaryButtonLabel: "Get in Touch",
  secondaryButtonLabel: "Discuss Conversion",
};

export const evData = {
  title: evPageHeroData.title,
  tagline: "Electric Mobility Retrofit Solutions",
  summary: evOverviewData.summary,
  conceptSteps: evConceptSteps,
  notice:
    "Detailed technical specifications (motor wattage, battery capacity, range per charge, charging duration, supported models, warranty, and pricing) will be updated upon official client confirmation.",
};
