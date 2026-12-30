// ============================================================================
// WAHAN INDIA LOGISTICS — SINGLE SOURCE OF TRUTH
// ============================================================================
// All editable company specifics live here. Replace fields marked:
// // [EDITABLE: REPLACE WITH VERIFIED WAHAN DATA]
// before production rollout.
// ============================================================================

export type ServiceIconKey = "warehouse" | "truck" | "train" | "layers" | "shield" | "snowflake";

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  posterImage: string;
  hoverVideo: string;
  imageAlt: string;
  summary: string;
  highlights: readonly [string, string, string];
  icon: ServiceIconKey;
  featured: boolean;
}

export interface TelemetryMetric {
  id: string;
  value?: number;
  decimals?: number;
  suffix?: string;
  staticDisplay?: string;
  isLive?: boolean;
  label: string;
  sublabel: string;
}

export interface DifferentiatorPillar {
  id: string;
  index: string;
  title: string;
  summary: string;
  points: readonly [string, string];
}

export interface ExecutionStage {
  index: string;
  title: string;
  description: string;
}

export type HubRegionGroup = "eastern" | "north-west" | "south-deccan";

export interface NetworkHub {
  id: string;
  city: string;
  stateName: string;
  stateCodes: readonly string[];
  region: string;
  regionGroup: HubRegionGroup;
  role: string;
  capabilities: string;
  trunkLanes: readonly string[];
  availableModes: readonly string[];
  dispatchSla: string;
  isPrimaryHQ?: boolean;
  isMapAnchor?: boolean;
  /** Geographic [longitude, latitude] for accurate d3-geo projection */
  geo: readonly [number, number];
  labelOffset?: {
    dx: number;
    dy: number;
    anchor: "start" | "end" | "middle";
  };
}

export interface NetworkCorridor {
  id: string;
  from: string;
  to: string;
}

export interface IndustryVertical {
  id: string;
  label: string;
  shortLabel: string;
  headline: string;
  handlingNote: string;
  capabilities: readonly [string, string, string];
  recommendedServiceId: string;
  quoteNote: string;
  iconName: "shopping-bag" | "pill" | "cpu" | "factory" | "package" | "shirt" | "radio" | "sprout";
}

export interface TrackingMilestone {
  id: string;
  stage: string;
  location: string;
  timestamp: string;
  detail: string;
  status: "completed" | "active" | "upcoming";
}

export interface SampleShipment {
  id: string;
  mode: string;
  modeBadge: string;
  origin: string;
  destination: string;
  eta: string;
  currentStatus: string;
  progressPercent: number;
  vehicleRef: string;
  milestones: TrackingMilestone[];
}

export interface QuotePrefillPayload {
  origin?: string;
  destination?: string;
  serviceId?: string;
  weightOrLoad?: string;
  notes?: string;
  triggerCount: number;
}

export const BRAND_INFO = {
  name: "Wahan India Logistics",
  wordmark: "WAHAN INDIA",
  // [EDITABLE: REPLACE WITH VERIFIED WAHAN DATA]
  portalUrl: "https://portal.wahanindialogistics.example/track",
  // [EDITABLE: REPLACE WITH VERIFIED WAHAN DATA]
  gstNumber: "19AAHCW0000A1Z5",
  // [EDITABLE: REPLACE WITH VERIFIED WAHAN DATA]
  cinPlaceholder: "U63000WB2026PTC000000",
  copyrightYear: "2026",
} as const;

export const NAV_LINKS = [
  { id: "services", label: "Services", href: "#services" },
  { id: "wahan-edge", label: "Capabilities", href: "#wahan-edge" },
  { id: "network", label: "Network", href: "#network" },
  { id: "industries", label: "Industries", href: "#industries" },
] as const;

export const HERO_CONTENT = {
  eyebrow: "PAN-INDIA 3PL · WAREHOUSING · FREIGHT TRANSPORTATION",
  titleLines: ["End-to-End Freight & 3PL.", "Built for India's Scale."] as const,
  subheadline:
    "Trusted warehousing, railway-siding CFA, and GPS-tracked line-haul connecting India's manufacturing hubs, distributors, and retail networks.",
  sampleChips: [
    { id: "WHN-KOL-84920", label: "WHN-KOL-84920" },
    { id: "WHN-DEL-31044", label: "WHN-DEL-31044" },
  ] as const,
} as const;

// [EDITABLE: REPLACE WITH VERIFIED WAHAN DATA]
export const TELEMETRY_METRICS: TelemetryMetric[] = [
  {
    id: "states",
    value: 18,
    suffix: "+",
    label: "States & UTs Covered",
    sublabel: "Eastern anchor to pan-India trunk lanes",
  },
  {
    id: "sla",
    value: 99.2,
    decimals: 1,
    suffix: "%",
    label: "On-Time Delivery SLA",
    sublabel: "Tracked through 24/7 control tower",
  },
  {
    id: "control",
    staticDisplay: "24/7",
    isLive: true,
    label: "Control Tower Monitoring",
    sublabel: "Live GPS & geofence alerts",
  },
  {
    id: "modes",
    value: 6,
    suffix: "",
    label: "Core Supply-Chain Modes",
    sublabel: "WMS, TMS, CFA, 3PL, VAS & Cold-Chain",
  },
];

export const MARQUEE_CAPABILITIES = [
  "SAP-Ready FIFO/FEFO WMS",
  "Live GPS & Geofence Telemetry",
  "Digital Geo-Stamped e-PoD",
  "Ambient & Cold-Chain Fleet",
  "24/7 Control Room",
  "GST-Ready Operations",
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "warehousing-wms",
    index: "01",
    title: "Warehousing & WMS",
    shortTitle: "Warehousing",
    tagline: "Built-to-Suit & Multi-User Fulfillment",
    posterImage: "/images/service-wms.webp",
    hoverVideo: "/videos/service-wms.mp4",
    imageAlt: "High-bay racked fulfillment warehouse aisle",
    summary:
      "Dedicated and shared fulfillment centers running SAP-compatible FIFO/FEFO batch control and HHT barcode inventory tracking.",
    highlights: ["SAP FIFO / FEFO", "HHT & Barcode Bins", "Kitting & Cycle Counts"],
    icon: "warehouse",
    featured: true,
  },
  {
    id: "transportation-tms",
    index: "02",
    title: "Pan-India Transportation & TMS",
    shortTitle: "Transportation",
    tagline: "Primary, Middle-Mile & Reverse Fleet",
    posterImage: "/images/service-tms.webp",
    hoverVideo: "/videos/service-tms.mp4",
    imageAlt: "Wahan India containerized freight truck on expressway at dusk",
    summary:
      "Containerized and open-fleet highway haulage across ambient and reefer lanes with live GPS and mobile e-PoD confirmation.",
    highlights: ["Live GPS & Geofence", "Mobile e-PoD Sign-Off", "Dedicated & Ad-Hoc"],
    icon: "truck",
    featured: true,
  },
  {
    id: "cfa-operations",
    index: "03",
    title: "Carrying & Forwarding (CFA)",
    shortTitle: "CFA Operations",
    tagline: "Rail Sidings & Compliant Stockyards",
    posterImage: "/images/service-cfa.webp",
    hoverVideo: "/videos/service-cfa.mp4",
    imageAlt: "Industrial railway siding and container freight yard loading operation",
    summary:
      "Bulk railway wagon unloading, safety-compliant depot management, and order-verified dealer dispatch.",
    highlights: ["Siding Clearance", "High-Load Stockyards", "Dealer Dispatch"],
    icon: "train",
    featured: false,
  },
  {
    id: "integrated-3pl",
    index: "04",
    title: "Integrated 3PL Management",
    shortTitle: "Integrated 3PL",
    tagline: "Single-SLA Factory-to-Market",
    posterImage: "/images/service-3pl.webp",
    hoverVideo: "/videos/service-3pl.mp4",
    imageAlt: "Automated 3PL fulfillment conveyor with laser barcode scanning",
    summary:
      "Unified inbound-to-outbound operations with festive surge forecasting and trained dock teams under one contract.",
    highlights: ["Surge Forecasting", "Flexible Workforce", "Single-SLA Control"],
    icon: "layers",
    featured: false,
  },
  {
    id: "value-added-services",
    index: "05",
    title: "Value-Added Services (VAS)",
    shortTitle: "Value-Added Services",
    tagline: "24/7 Control Room & Last-Mile",
    posterImage: "/images/service-vas.webp",
    hoverVideo: "/videos/service-vas.mp4",
    imageAlt: "24/7 logistics control tower operator with live route maps and HHT scanner",
    summary:
      "Protective fragile packaging, priority home delivery, urban runner fleets, and 24/7 Decision Support oversight.",
    highlights: ["24/7 DSS Control Room", "Fragile Crating", "Urban Runner Fleet"],
    icon: "shield",
    featured: false,
  },
  {
    id: "agri-cold-chain",
    index: "06",
    title: "Agri & Cold-Chain Logistics",
    shortTitle: "Agri & Cold-Chain",
    tagline: "Reefer & Ambient Crop Corridors",
    posterImage: "/images/service-coldchain.webp",
    hoverVideo: "/videos/service-coldchain.mp4",
    imageAlt: "Temperature-controlled cold-chain loading dock with reefer trailers",
    summary:
      "Temperature-disciplined distribution connecting seed-processing plants, cold vaults, and regional grocery networks.",
    highlights: ["Cold & Ambient Lanes", "Seed Plant Handling", "Farm-to-Market"],
    icon: "snowflake",
    featured: false,
  },
];

export const WAHAN_EDGE = {
  eyebrow: "THE WAHAN EDGE",
  headline: "Built for Reliability Across Every Mile.",
  intro:
    "Indian supply chains demand physical scale on the ground—disciplined dock teams, verified fleets, and proactive visibility before issues reach your customers.",
  vision:
    "To be India's most trusted integrated logistics partner—uniting physical warehousing scale, railway CFA expertise, and transparent digital control across every industrial corridor.",
  mission:
    "Deliver measurable on-time reliability, zero-leakage inventory accuracy, and responsive regional execution for manufacturing, retail, pharma, and e-commerce leaders.",
  pillars: [
    {
      id: "procurement",
      index: "01",
      title: "Procurement Logistics",
      summary:
        "Seamless inbound consolidation from supplier plants and railway sidings directly into production lines and regional depots.",
      points: [
        "Scheduled milk-runs, bulk wagon clearance, and dock appointment control",
        "Zero-demurrage unloading backed by dedicated yard and MHE teams",
      ],
    },
    {
      id: "order-wms",
      index: "02",
      title: "Order & WMS Control",
      summary:
        "High-accuracy warehouse execution engineered to protect shelf life, prevent stockouts, and speed up dealer fulfillment.",
      points: [
        "SAP-compatible FIFO and FEFO batch rotation with HHT barcode verification",
        "Zone/bin optimization, custom kitting, and perpetual inventory counts",
      ],
    },
    {
      id: "reverse",
      index: "03",
      title: "Reverse Logistics",
      summary:
        "Structured return pickups from distributors, stockists, and retail stores with fast quality triage and MIS reconciliation.",
      points: [
        "Authorized pickup verification for pharma, CDIT, and retail returns",
        "Transparent damage inspection, re-packaging, and credit-note audit trails",
      ],
    },
  ] satisfies DifferentiatorPillar[],
};

export const EXECUTION_STAGES: ExecutionStage[] = [
  {
    index: "01",
    title: "Indent & SLA",
    description:
      "Confirm lane routing, container type, and transit SLA upfront so dispatch begins on schedule.",
  },
  {
    index: "02",
    title: "Dock Scan & LR",
    description:
      "Verify pallet counts by barcode, lock tamper seals, and issue digital LRs before gate-out.",
  },
  {
    index: "03",
    title: "Live Corridor GPS",
    description:
      "Track vehicle movement 24/7 with automated geofence checkpoint alerts and control-tower oversight.",
  },
  {
    index: "04",
    title: "Verified e-PoD",
    description:
      "Capture consignee digital signature and geo-stamped proof of delivery for instant billing closure.",
  },
];

export const ACTIVE_OPERATING_STATES: readonly string[] = [
  "wb",
  "jh",
  "br",
  "as",
  "or",
  "dl",
  "hr",
  "up",
  "rj",
  "gj",
  "mh",
  "mp",
  "ct",
  "tg",
  "ap",
  "ka",
  "tn",
  "pb",
];

export const NETWORK_HUBS: NetworkHub[] = [
  {
    id: "kolkata",
    city: "Kolkata",
    stateName: "West Bengal",
    stateCodes: ["wb", "or"],
    region: "Eastern Command HQ",
    regionGroup: "eastern",
    role: "HQ · WMS + CFA + Line-Haul",
    capabilities: "Multi-user fulfillment, rail siding CFA & pan-India trunk hub",
    trunkLanes: ["DEL", "BOM", "HYD", "GAU"],
    availableModes: ["WMS", "Rail CFA", "Line-Haul"],
    dispatchSla: "18:00 & 22:00 IST Cut-offs",
    isPrimaryHQ: true,
    isMapAnchor: true,
    geo: [88.3639, 22.5726],
    labelOffset: { dx: 12, dy: 4, anchor: "start" },
  },
  {
    id: "ranchi",
    city: "Ranchi",
    stateName: "Jharkhand",
    stateCodes: ["jh"],
    region: "Jharkhand Industrial Belt",
    regionGroup: "eastern",
    role: "CFA & Heavy Freight",
    capabilities: "Steel, cement & MRO distribution with regional feeders",
    trunkLanes: ["CCU", "PAT", "RPR"],
    availableModes: ["Rail CFA", "Heavy FTL", "Stockyard"],
    dispatchSla: "Same-Day Siding Turnaround",
    geo: [85.3096, 23.3441],
  },
  {
    id: "patna",
    city: "Patna",
    stateName: "Bihar",
    stateCodes: ["br"],
    region: "Gangetic Distribution",
    regionGroup: "eastern",
    role: "FMCG & Agri Cross-Dock",
    capabilities: "High-frequency regional dealer dispatch & seed-plant lanes",
    trunkLanes: ["CCU", "DEL", "IXB"],
    availableModes: ["Cross-Dock", "FEFO WMS", "Agri FTL"],
    dispatchSla: "06:00 & 20:00 IST Waves",
    geo: [85.1376, 25.5941],
  },
  {
    id: "siliguri",
    city: "Siliguri",
    stateName: "North Bengal",
    stateCodes: ["wb"],
    region: "Northeast Gateway",
    regionGroup: "eastern",
    role: "Transit Relay Hub",
    capabilities: "Ambient & cold-chain staging into hill & Northeast corridors",
    trunkLanes: ["CCU", "PAT", "GAU"],
    availableModes: ["Cold Relay", "Ambient Hub", "Hill Fleet"],
    dispatchSla: "12H Relay Staging",
    geo: [88.4277, 26.7271],
  },
  {
    id: "guwahati",
    city: "Guwahati",
    stateName: "Assam",
    stateCodes: ["as"],
    region: "Northeast Anchor",
    regionGroup: "eastern",
    role: "3PL & Regional Fulfillment",
    capabilities: "Seven-sister state distribution, pharma & FMCG hubs",
    trunkLanes: ["CCU", "IXB", "IMF"],
    availableModes: ["3PL Hub", "Pharma Cold", "Secondary Fleet"],
    dispatchSla: "24–48H Northeast Reach",
    isMapAnchor: true,
    geo: [91.7362, 26.1445],
    labelOffset: { dx: -8, dy: -12, anchor: "end" },
  },
  {
    id: "delhi",
    city: "Delhi NCR",
    stateName: "Delhi & Haryana",
    stateCodes: ["dl", "hr", "up", "pb"],
    region: "Northern Trunk Hub",
    regionGroup: "north-west",
    role: "Containerized Line-Haul & 3PL",
    capabilities: "CDIT hubs, dark-store feeders & pharma corridors",
    trunkLanes: ["CCU", "AMD", "BOM"],
    availableModes: ["High-Bay WMS", "32ft Container", "Dark-Store"],
    dispatchSla: "Hourly Q-Com & 21:00 FTL",
    isMapAnchor: true,
    geo: [77.209, 28.6139],
    labelOffset: { dx: 12, dy: 4, anchor: "start" },
  },
  {
    id: "ahmedabad",
    city: "Ahmedabad",
    stateName: "Gujarat",
    stateCodes: ["gj", "rj"],
    region: "Western Industrial Belt",
    regionGroup: "north-west",
    role: "Pharma & Manufacturing FTL",
    capabilities: "Dedicated FTL corridors & port-hinterland links",
    trunkLanes: ["DEL", "BOM", "PNQ"],
    availableModes: ["Dedicated FTL", "Reefer", "Port Link"],
    dispatchSla: "12–14H Mumbai Express",
    isMapAnchor: true,
    geo: [72.5714, 23.0225],
    labelOffset: { dx: 11, dy: -5, anchor: "start" },
  },
  {
    id: "mumbai",
    city: "Mumbai",
    stateName: "Maharashtra",
    stateCodes: ["mh", "mp"],
    region: "West Coast Anchor",
    regionGroup: "north-west",
    role: "Port-Linked 3PL & Trunk",
    capabilities: "High-bay warehousing & containerized primary freight",
    trunkLanes: ["CCU", "DEL", "AMD", "HYD"],
    availableModes: ["Bhiwandi 3PL", "Cold Vault", "Container FTL"],
    dispatchSla: "24/7 Port & Hub Dispatch",
    isMapAnchor: true,
    geo: [72.8777, 19.076],
    labelOffset: { dx: -12, dy: 5, anchor: "end" },
  },
  {
    id: "hyderabad",
    city: "Hyderabad",
    stateName: "Telangana",
    stateCodes: ["tg", "ap"],
    region: "Deccan Central Hub",
    regionGroup: "south-deccan",
    role: "Pharma & Tech Relay",
    capabilities: "Temperature-disciplined pharma line-haul & central relay",
    trunkLanes: ["CCU", "BOM", "BLR", "MAA"],
    availableModes: ["Pharma Reefer", "FEFO WMS", "Deccan Relay"],
    dispatchSla: "16–20H West/South Link",
    isMapAnchor: true,
    geo: [78.4867, 17.385],
    labelOffset: { dx: 12, dy: 4, anchor: "start" },
  },
  {
    id: "bengaluru",
    city: "Bengaluru",
    stateName: "Karnataka",
    stateCodes: ["ka"],
    region: "Southern Tech Anchor",
    regionGroup: "south-deccan",
    role: "Fulfillment & Last-Mile",
    capabilities: "CDIT, quick-commerce replenishment & urban last-mile",
    trunkLanes: ["HYD", "MAA", "BOM"],
    availableModes: ["CDIT WMS", "Runner Fleet", "Cold Grocery"],
    dispatchSla: "Same-Day Urban & 08H MAA",
    isMapAnchor: true,
    geo: [77.5946, 12.9716],
    labelOffset: { dx: -12, dy: 9, anchor: "end" },
  },
  {
    id: "chennai",
    city: "Chennai",
    stateName: "Tamil Nadu",
    stateCodes: ["tn"],
    region: "East Coast Industrial",
    regionGroup: "south-deccan",
    role: "Auto, MRO & Coastal",
    capabilities: "Port-to-plant line-haul & Southern industrial distribution",
    trunkLanes: ["CCU", "HYD", "BLR"],
    availableModes: ["Coastal FTL", "Plant Milk-Run", "CFA Yard"],
    dispatchSla: "08–10H BLR Shuttle",
    geo: [80.2707, 13.0827],
  },
];

export const NETWORK_CORRIDORS: NetworkCorridor[] = [
  { id: "kol-del", from: "kolkata", to: "delhi" },
  { id: "kol-mum", from: "kolkata", to: "mumbai" },
  { id: "kol-hyd", from: "kolkata", to: "hyderabad" },
  { id: "kol-guw", from: "kolkata", to: "guwahati" },
  { id: "del-ahm", from: "delhi", to: "ahmedabad" },
  { id: "ahm-mum", from: "ahmedabad", to: "mumbai" },
  { id: "mum-hyd", from: "mumbai", to: "hyderabad" },
  { id: "hyd-blr", from: "hyderabad", to: "bengaluru" },
];

export const INDUSTRY_VERTICALS: IndustryVertical[] = [
  {
    id: "ecommerce",
    label: "E-Commerce & Quick-Commerce",
    shortLabel: "E-Commerce",
    headline: "Dark-store replenishment and hyperlocal last-mile built for hourly velocity.",
    handlingNote:
      "Synchronized ambient and chilled grocery replenishment with urban runner fleets and rapid returns triage.",
    capabilities: [
      "Dark-store replenishment synced to hourly demand spikes",
      "Dedicated ambient and chilled grocery corridor lanes",
      "Urban runner/biker fleet with instant returns reconciliation",
    ],
    recommendedServiceId: "integrated-3pl",
    quoteNote: "Sector: E-Commerce & Quick-Commerce lane",
    iconName: "shopping-bag",
  },
  {
    id: "pharma",
    label: "Pharma & Healthcare",
    shortLabel: "Pharma & Healthcare",
    headline: "Temperature-disciplined transit with strict FEFO batch traceability.",
    handlingNote:
      "Unbroken thermal bands, tamper-evident dock sealing, and verified stockist reverse pickups.",
    capabilities: [
      "Long-haul and middle-mile pharma & OTC fleet execution",
      "SAP-aligned FEFO batch rotation and tamper-sealed loading",
      "Authorized stockist and distributor reverse pickup flows",
    ],
    recommendedServiceId: "transportation-tms",
    quoteNote: "Sector: Pharma & Healthcare cold/ambient lane",
    iconName: "pill",
  },
  {
    id: "cdit",
    label: "CDIT & Electronics",
    shortLabel: "CDIT & Electronics",
    headline: "FIFO velocity warehousing and protected high-value delivery.",
    handlingNote:
      "Strict aging rotation to protect against model depreciation plus fragile crating and serial scanning.",
    capabilities: [
      "Strict FIFO aging control to prevent price-drop depreciation",
      "Protective crating, serial barcode scans, and reverse triage",
      "Scheduled white-glove end-customer delivery appointments",
    ],
    recommendedServiceId: "warehousing-wms",
    quoteNote: "Sector: CDIT & Electronics FIFO warehousing",
    iconName: "cpu",
  },
  {
    id: "heavy-mfg",
    label: "Cement, Steel & Heavy Mfg",
    shortLabel: "Cement & Steel",
    headline: "Railway siding CFA clearance and compliant industrial stockyards.",
    handlingNote:
      "Zero-demurrage wagon unloading and high-load yard stacking for regional dealer distribution.",
    capabilities: [
      "Bulk railway wagon unloading within free-time SLA windows",
      "Safety-compliant high-load depot and stockyard stacking",
      "Order-verified industrial MRO and dealer-network dispatch",
    ],
    recommendedServiceId: "cfa-operations",
    quoteNote: "Sector: Cement, Steel & Heavy Manufacturing CFA",
    iconName: "factory",
  },
  {
    id: "fmcg",
    label: "FMCG, Food & Dairy",
    shortLabel: "FMCG & Dairy",
    headline: "Factory-out primary corridors and high-frequency regional drops.",
    handlingNote:
      "Shelf-life precision with FEFO batch alerts and daily replenishment across distributor networks.",
    capabilities: [
      "Factory-gate primary evacuation into regional CFA depots",
      "FEFO expiry alerts and perpetual HHT cycle counts",
      "Multi-drop secondary replenishment on tight daily schedules",
    ],
    recommendedServiceId: "warehousing-wms",
    quoteNote: "Sector: FMCG, Food & Dairy distribution",
    iconName: "package",
  },
  {
    id: "retail",
    label: "Retail, Fashion & Apparel",
    shortLabel: "Retail & Apparel",
    headline: "Season-surge pan-India lanes and store-ready barcode sortation.",
    handlingNote:
      "Elastic festive-season fleet capacity paired with smart tagging and store-wise packouts.",
    capabilities: [
      "Dedicated and ad-hoc primary lanes across mall & store hubs",
      "Kitting, smart tagging, and store-wise barcode sortation",
      "Elastic festive-season workforce scaling at regional hubs",
    ],
    recommendedServiceId: "value-added-services",
    quoteNote: "Sector: Retail, Fashion & Apparel lanes",
    iconName: "shirt",
  },
  {
    id: "telecom",
    label: "Telecom & Infrastructure",
    shortLabel: "Telecom",
    headline: "Secured containerized hardware transit and site-level e-PoD.",
    handlingNote:
      "Tamper-locked fleets and controlled hub handoffs with geo-verified delivery at tower and project sites.",
    capabilities: [
      "Tamper-locked containerized fleets for sensitive equipment",
      "24/7 Control Room monitoring across hub handoff points",
      "Geo-stamped e-PoD directly at tower and project sites",
    ],
    recommendedServiceId: "transportation-tms",
    quoteNote: "Sector: Telecom & Infrastructure hardware transit",
    iconName: "radio",
  },
  {
    id: "agri",
    label: "Agribusiness & Seeds",
    shortLabel: "Agribusiness",
    headline: "Seasonal harvest evacuation and seed-plant distribution.",
    handlingNote:
      "Rapid seasonal fleet mobilization across rural-to-urban corridors under ambient or reefer specs.",
    capabilities: [
      "Seed-processing plant inbound/outbound bag tracking",
      "Rapid fleet mobilization for seasonal harvest windows",
      "Direct farm-to-distributor planning in ambient or reefer modes",
    ],
    recommendedServiceId: "agri-cold-chain",
    quoteNote: "Sector: Agribusiness & Seed Processing logistics",
    iconName: "sprout",
  },
];

export const SAMPLE_SHIPMENTS: SampleShipment[] = [
  {
    id: "WHN-KOL-84920",
    mode: "32ft MXL Container · Industrial FTL",
    modeBadge: "FTL Industrial",
    origin: "Kolkata Hub (Dankuni)",
    destination: "Delhi NCR Hub (Bilaspur)",
    eta: "21:40 IST · Today",
    currentStatus: "In Transit",
    progressPercent: 72,
    vehicleRef: "WB-11-TX-4820 · GPS Active",
    milestones: [
      {
        id: "m1",
        stage: "Dock Pickup & Verification",
        location: "Kolkata Hub — Bay 04",
        timestamp: "06:15 IST",
        detail: "HHT manifest scanned · Seal #88412 locked",
        status: "completed",
      },
      {
        id: "m2",
        stage: "Origin Sortation & LR Issue",
        location: "Dankuni Consolidation Yard",
        timestamp: "08:02 IST",
        detail: "Digital LR issued · Weight check cleared",
        status: "completed",
      },
      {
        id: "m3",
        stage: "Monitored Corridor Transit",
        location: "NH-19 · Prayagraj Bypass",
        timestamp: "14:28 IST (Live)",
        detail: "62 km/h avg · Zero unscheduled halts",
        status: "active",
      },
      {
        id: "m4",
        stage: "Destination Geofence Arrival",
        location: "Delhi NCR Hub (Bilaspur)",
        timestamp: "ETA 20:45 IST",
        detail: "Unloading dock pre-assigned",
        status: "upcoming",
      },
      {
        id: "m5",
        stage: "Consignee e-PoD & Settlement",
        location: "Consignee Receiving Gate",
        timestamp: "Pending",
        detail: "Geo-stamped e-PoD sync to MIS",
        status: "upcoming",
      },
    ],
  },
  {
    id: "WHN-DEL-31044",
    mode: "20ft Refrigerated Reefer (2°C–8°C)",
    modeBadge: "Cold-Chain Pharma",
    origin: "Hyderabad Pharma Zone",
    destination: "Mumbai West Hub (Bhiwandi)",
    eta: "18:10 IST · Today",
    currentStatus: "Approaching Hub",
    progressPercent: 88,
    vehicleRef: "MH-04-RF-9103 · 4.2°C",
    milestones: [
      {
        id: "m1",
        stage: "Pre-Cooled Dock Loading",
        location: "Hyderabad Pharma Zone — Chamber B",
        timestamp: "02:00 IST",
        detail: "Pre-chill at 4.0°C · FEFO batch locked",
        status: "completed",
      },
      {
        id: "m2",
        stage: "Deccan Corridor Dispatch",
        location: "NH-65 Westbound Gate",
        timestamp: "03:15 IST",
        detail: "Dual-probe thermal telemetry active",
        status: "completed",
      },
      {
        id: "m3",
        stage: "Solapur Checkpoint Clearance",
        location: "Solapur Telemetry Relay",
        timestamp: "09:40 IST",
        detail: "Zero thermal alerts (4.1°C–4.5°C)",
        status: "completed",
      },
      {
        id: "m4",
        stage: "Destination Geofence Arrival",
        location: "Mumbai West Perimeter (8 km out)",
        timestamp: "14:35 IST (Live)",
        detail: "Cold-bay dock #02 cleared for transfer",
        status: "active",
      },
      {
        id: "m5",
        stage: "Consignee e-PoD & Thermal Audit",
        location: "Bhiwandi Cold Vault",
        timestamp: "Pending",
        detail: "e-PoD + continuous thermal log attached",
        status: "upcoming",
      },
    ],
  },
];

// [EDITABLE: REPLACE WITH VERIFIED WAHAN DATA]
export const CONTACT_LEDGER = {
  hqLabel: "Eastern Command HQ (Kolkata)",
  // [EDITABLE: REPLACE WITH VERIFIED WAHAN DATA]
  hqAddress: "Plot 14, Sector-V Logistics & Freight Park, Salt Lake, Kolkata, West Bengal 700091",
  // [EDITABLE: REPLACE WITH VERIFIED WAHAN DATA]
  salesPhoneDisplay: "+91 33 4000 8420",
  // [EDITABLE: REPLACE WITH VERIFIED WAHAN DATA]
  salesPhoneHref: "tel:+913340008420",
  // [EDITABLE: REPLACE WITH VERIFIED WAHAN DATA]
  sampleMobilePlaceholder: "+91 98300 00000",
  // [EDITABLE: REPLACE WITH VERIFIED WAHAN DATA]
  dispatchEmail: "dispatch@wahanindialogistics.example",
  // [EDITABLE: REPLACE WITH VERIFIED WAHAN DATA]
  whatsappHref:
    "https://wa.me/913340008420?text=Hello%20Wahan%20India%20Logistics%2C%20I%20would%20like%20to%20request%20a%20freight%20quote.",
  controlRoomHours: "24/7 Control Room · Enterprise Desk Mon–Sat (08:30–20:30 IST)",
  slaResponseTime: "Structured lane quotes issued within 4 business hours.",
} as const;

export const FOOTER_LEGAL = {
  privacyHref: "#quote-hub",
  termsHref: "#quote-hub",
  complianceNote: "GST & Enterprise Compliance Ready",
} as const;
