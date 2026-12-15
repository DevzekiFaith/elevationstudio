export interface PackagePillar {
  title: string;
  sub: string;
  details: string[];
}

export interface PackageDetail {
  id: string;
  slugs: string[];
  segment: "B2B" | "B2C";
  num: string;
  name: string;
  subtitle: string;
  description: string;
  range: string;
  startingNgn: number | null;
  paymentSplit: string;
  paymentDesc: string;
  baseInclude: string;
  pillars: PackagePillar[];
  cta: string;
  ctaHref: string;
}

export const PRICING_DISCLAIMER =
  "Project fees are determined by project scope, scale, technical requirements, deliverables and engagement complexity. Contact our team for a tailored proposal.";

export const PACKAGES_DATA: PackageDetail[] = [
  {
    id: "1",
    slugs: ["1", "foundation"],
    segment: "B2B",
    num: "Corporate & Institutional · Package 01",
    name: "FOUNDATION",
    subtitle: "Brand Identity & Positioning System",
    description:
      "A foundational identity system crafted for clarity, institutional authority, and architectural distinction.",
    range: "Starting from ₦750,000",
    startingNgn: 750_000,
    paymentSplit: "50 / 50",
    paymentDesc:
      "50% commencement deposit upon engagement sign-off. 50% balance on final delivery prior to master handover.",
    baseInclude: "Core Brand Identity System",
    pillars: [
      {
        title: "MARK & LOGO SYSTEM",
        sub: "Master brand mark & vector identity suite",
        details: [
          "Master trademark & geometric icon vector suite",
          "Monochrome, reversed & architectural signage variations",
          "Favicon & digital application mark exports",
        ],
      },
      {
        title: "COLOUR & TYPOGRAPHY",
        sub: "Refined colour system & typographic hierarchy",
        details: [
          "Primary & secondary architectural colour palettes",
          "Digital and editorial typography hierarchy",
          "Print, signage & digital colour specifications",
        ],
      },
      {
        title: "GUIDELINES & STATIONERY",
        sub: "Brand standards manual & corporate stationery",
        details: [
          "Comprehensive brand identity PDF manual",
          "Business card & letterhead templates",
          "Corporate email signature layout",
        ],
      },
    ],
    cta: "REQUEST A CORPORATE PROJECT PROPOSAL",
    ctaHref: "/contact?type=corporate&package=1",
  },
  {
    id: "2",
    slugs: ["2", "structure"],
    segment: "B2B",
    num: "Corporate & Institutional · Package 02",
    name: "STRUCTURE",
    subtitle: "Brand Identity + Digital Platform + Presence",
    description:
      "Complete corporate identity, custom high-performance digital platform, and search/maps visibility engineered to convert institutional and commercial clients.",
    range: "Starting from ₦2,000,000",
    startingNgn: 2_000_000,
    paymentSplit: "50 / 50",
    paymentDesc:
      "50% commencement deposit to initiate brand and digital engineering. 50% final balance upon platform sign-off and handover.",
    baseInclude: "Everything in Foundation (Package 01)",
    pillars: [
      {
        title: "CUSTOM DIGITAL PLATFORM",
        sub: "High-speed custom web engineering (Next.js / TypeScript)",
        details: [
          "Custom-engineered responsive corporate website and portfolio showcase",
          "Structured search engine optimization (SEO) & technical metadata",
          "Direct enquiry routing with automated client confirmation",
          "Fast page loading performance across desktop, tablet and mobile",
        ],
      },
      {
        title: "SEARCH & MAPS VISIBILITY",
        sub: "Verified digital footprint & local discovery",
        details: [
          "Google Business Profile and Google Maps setup & verification",
          "Consistent corporate name, contact details and location indexing",
          "Direct enquiry and consultation links connected to your platform",
        ],
      },
      {
        title: "CORPORATE COLLATERAL & LEAD SYSTEM",
        sub: "Branded communication templates & enquiry capture",
        details: [
          "Matching social media & corporate announcement templates",
          "Structured client enquiry capture and email notification workflow",
          "Digital presentation assets for commercial outreach",
        ],
      },
    ],
    cta: "REQUEST A CORPORATE PROJECT PROPOSAL",
    ctaHref: "/contact?type=corporate&package=2",
  },
  {
    id: "3",
    slugs: ["3", "elevation"],
    segment: "B2B",
    num: "Corporate & Institutional · Package 03",
    name: "ELEVATION",
    subtitle: "Brand + Digital + Spatial Design & 3D Visualization",
    description:
      "Connecting corporate identity, digital platform engineering, and custom architectural spatial planning with photorealistic 3D visualization.",
    range: "Starting from ₦6,000,000",
    startingNgn: 6_000_000,
    paymentSplit: "40 / 30 / 30",
    paymentDesc:
      "40% on engagement signing. 30% at design & 3D approval milestone. 30% on final completion and handover.",
    baseInclude: "Everything in Structure (Package 02)",
    pillars: [
      {
        title: "SPATIAL PLANNING & CONSULTATION",
        sub: "Site potential analysis & architectural direction",
        details: [
          "Site spatial potential & circulation analysis",
          "Commercial or development spatial planning",
          "Physical-to-brand alignment assessment",
        ],
      },
      {
        title: "3D SPATIAL DESIGN & VISUALIZATION",
        sub: "Interior & exterior concepts and photorealistic renders",
        details: [
          "Exterior facade & interior spatial design concepts",
          "Photorealistic 3D architectural visualization & render suite",
          "Spatial transformation & finish documentation",
        ],
      },
      {
        title: "BRAND-SPACE INTEGRATION",
        sub: "Architectural signage & physical touchpoints",
        details: [
          "Physical-to-digital brand consistency",
          "Architectural signage design & placement direction",
          "Visitor & client spatial experience touchpoints",
        ],
      },
    ],
    cta: "REQUEST A CORPORATE PROJECT PROPOSAL",
    ctaHref: "/contact?type=corporate&package=3",
  },
  {
    id: "4",
    slugs: ["4", "master-plan"],
    segment: "B2B",
    num: "Corporate & Institutional · Package 04",
    name: "MASTER PLAN",
    subtitle: "Architecture + Digital + Brand Governance + Training",
    description:
      "Comprehensive multi-disciplinary engagement uniting architectural planning, 3D visualization, digital platforms, brand governance, and workforce training.",
    range: "Starting from ₦18,000,000",
    startingNgn: 18_000_000,
    paymentSplit: "30 / 30 / 40",
    paymentDesc:
      "30% on signing. 30% at midpoint milestone. 40% structured across phased delivery or retainer milestones.",
    baseInclude: "Everything in Elevation (Package 03)",
    pillars: [
      {
        title: "DEVELOPMENT & SPATIAL GOVERNANCE",
        sub: "Multi-site architectural & brand standards",
        details: [
          "Cross-channel brand standards & spatial continuity manuals",
          "Commercial and institutional development planning coordination",
          "Executive architectural & design advisory",
        ],
      },
      {
        title: "WORKFORCE & CORPORATE TRAINING",
        sub: "Team alignment & operational capability development",
        details: [
          "Structured corporate & workforce training programmes",
          "Service delivery, brand & spatial experience alignment workshops",
          "Quarterly operational, spatial and digital reviews",
        ],
      },
    ],
    cta: "REQUEST A CORPORATE PROJECT PROPOSAL",
    ctaHref: "/contact?type=corporate&package=4",
  },
  {
    id: "res-concept",
    slugs: ["res-concept", "concept", "concept-planning", "space-planning"],
    segment: "B2C",
    num: "Residential & Private · Service 01",
    name: "CONCEPT & SPACE PLANNING",
    subtitle: "Floor Layout, Zoning & Façade Concept",
    description:
      "Establish a clear architectural direction before committing to full documentation. Translates your plot parameters, space requirements, and preferred style into a considered floor layout and architectural façade concept.",
    range: "Starting from ₦750,000",
    startingNgn: 750_000,
    paymentSplit: "70 / 30",
    paymentDesc:
      "70% commencement deposit to begin layout planning. 30% final balance upon concept approval prior to presentation handover.",
    baseInclude: "Spatial Feasibility & Conceptual Floor Layouts",
    pillars: [
      {
        title: "BRIEF REVIEW & SPATIAL CONSULTATION",
        sub: "Plot parameters & lifestyle spatial requirements",
        details: [
          "Review of design brief, space requirements & lifestyle priorities",
          "Plot orientation and solar/ventilation path review",
          "Building footprint & spatial arrangement optimization",
        ],
      },
      {
        title: "2D FLOOR PLANS & SPACE ARRANGEMENT",
        sub: "Functional zoning and room circulation flow",
        details: [
          "Conceptual floor plan and space arrangement",
          "Room flow, privacy zoning & circulation mapping",
          "Spatial dimensioning & furniture placement guide",
        ],
      },
      {
        title: "FAÇADE CONCEPT & PRESENTATION",
        sub: "Architectural façade direction & digital presentation",
        details: [
          "Architectural façade concept and style direction",
          "Digital design presentation dossier",
          "One consolidated revision round",
        ],
      },
    ],
    cta: "REQUEST A RESIDENTIAL DESIGN CONSULTATION",
    ctaHref: "/contact?type=residential&package=res-concept",
  },
  {
    id: "res-arch",
    slugs: ["res-arch", "residential-architecture", "architecture", "private-home"],
    segment: "B2C",
    num: "Residential & Private · Service 02",
    name: "RESIDENTIAL ARCHITECTURE",
    subtitle: "Private Bungalows, Duplexes & Custom Residences",
    description:
      "Our principal residential design engagement for homeowners and diaspora clients building private bungalows, duplexes, and custom homes. Includes architectural development, elevations, and 3D photorealistic visualisations.",
    range: "Starting from ₦1,500,000",
    startingNgn: 1_500_000,
    paymentSplit: "70 / 30",
    paymentDesc:
      "70% commencement deposit to initiate architectural design and 3D modeling. 30% final balance upon design approval prior to final handover.",
    baseInclude: "Everything in Concept & Space Planning",
    pillars: [
      {
        title: "ARCHITECTURAL FAÇADE & ELEVATIONS",
        sub: "Custom exterior design & coordinated drawings",
        details: [
          "Detailed 2D floor plans, elevations & key sections",
          "Custom exterior façade styling & massing articulation",
          "Door/window schedules & engineering coordination intent",
        ],
      },
      {
        title: "3D MODEL & PHOTOREALISTIC RENDERS",
        sub: "High-resolution architectural visualisations",
        details: [
          "Detailed 3D architectural digital model",
          "3–5 high-quality exterior visualisations",
          "Daytime and evening illumination studies",
        ],
      },
      {
        title: "FINISH DIRECTION & REVISIONS",
        sub: "Material specifications & presentation pack",
        details: [
          "Exterior materials, cladding & finish direction",
          "Up to 2 comprehensive revision rounds",
          "Final high-resolution digital presentation pack",
        ],
      },
    ],
    cta: "REQUEST A RESIDENTIAL DESIGN CONSULTATION",
    ctaHref: "/contact?type=residential&package=res-arch",
  },
  {
    id: "res-master",
    slugs: ["res-master", "residential-masterplan", "masterplan", "estate-compound"],
    segment: "B2C",
    num: "Residential & Private · Service 03",
    name: "RESIDENTIAL MASTERPLAN",
    subtitle: "Multi-Building Compounds & Residential Estates",
    description:
      "For private residential developments, multi-building family compounds, and gated enclaves requiring comprehensive site coordination, entrance design, landscape concepts, and compound masterplanning.",
    range: "Starting from ₦4,500,000",
    startingNgn: 4_500_000,
    paymentSplit: "70 / 30",
    paymentDesc:
      "70% commencement deposit to initiate compound planning and multi-structure coordination. 30% balance upon final masterplan sign-off.",
    baseInclude: "Everything in Residential Architecture",
    pillars: [
      {
        title: "COMPOUND & SITE MASTERPLANNING",
        sub: "Multi-structure zoning & access coordination",
        details: [
          "Comprehensive site layout and building placement",
          "Vehicular driveway, parking & pedestrian circulation",
          "Gatehouse, perimeter wall & entrance architecture",
        ],
      },
      {
        title: "EXTERIOR LIGHTING & LANDSCAPE",
        sub: "Integrated landscape & illumination concepts",
        details: [
          "Landscape concept design & green buffer zones",
          "Nighttime exterior illumination & lighting direction",
          "Premium material and texture finish schedules",
        ],
      },
      {
        title: "EXPANDED RENDERS & INTERIOR DIRECTION",
        sub: "Comprehensive visualization dossier",
        details: [
          "6–10 high-quality photorealistic visualisations",
          "Selected interior concept and spatial direction",
          "Up to 3 comprehensive revision rounds",
          "Executive masterplan presentation dossier",
        ],
      },
    ],
    cta: "REQUEST A RESIDENTIAL DESIGN CONSULTATION",
    ctaHref: "/contact?type=residential&package=res-master",
  },
  {
    id: "res-luxury",
    slugs: ["res-luxury", "luxury-residential", "luxury", "custom-villa"],
    segment: "B2C",
    num: "Residential & Private · Service 04",
    name: "LUXURY RESIDENTIAL PROJECTS",
    subtitle: "Bespoke Signature Villas & Turnkey Spatial Commissions",
    description:
      "Tailored end-to-end architectural design, engineering coordination, interior spatial direction, and 4K visualization for signature luxury residences and complex sites.",
    range: "Custom Quotation",
    startingNgn: null,
    paymentSplit: "Milestone Based",
    paymentDesc:
      "Structured milestone schedule agreed upon following initial consultation and technical brief review.",
    baseInclude: "Full Bespoke Architectural & Engineering Scope",
    pillars: [
      {
        title: "BESPOKE ARCHITECTURAL & SPATIAL DESIGN",
        sub: "Custom signature residence architecture",
        details: [
          "Full architectural concept, massing & bespoke detailing",
          "Coordinated structural & MEP engineering integration",
          "Interior spatial planning and material specification",
        ],
      },
      {
        title: "CINEMA 3D VISUALIZATION & WALKTHROUGHS",
        sub: "Photorealistic interior, exterior & lighting studies",
        details: [
          "Comprehensive 4K interior & exterior render suite",
          "Cinematic architectural walkthrough animation",
          "Dedicated design review gates for local or diaspora clients",
        ],
      },
    ],
    cta: "REQUEST A RESIDENTIAL DESIGN CONSULTATION",
    ctaHref: "/contact?type=residential&package=res-luxury",
  },
];

export function getPackageBySlug(slug: string): PackageDetail | undefined {
  const normalized = slug.toLowerCase().trim();
  return PACKAGES_DATA.find(
    (p) => p.id === normalized || p.slugs.includes(normalized)
  );
}
