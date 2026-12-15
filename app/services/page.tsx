import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { PRICING_DISCLAIMER } from "@/components/CurrencyContext";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const DOMAIN = "https://www.elevationstudiong.com.ng";

export const metadata: Metadata = {
  title: "Architectural, Spatial Design & 3D Visualization Services",
  description:
    "Architectural design and development, spatial planning, engineering coordination, 3D visualization, development planning, digital platforms, and corporate training for Nigeria, diaspora, UK, Dubai, USA, and Europe.",
  alternates: {
    canonical: `${DOMAIN}/services`,
  },
  openGraph: {
    title: "Consultancy Services | Elevation Studio",
    description:
      "Architectural design, spatial planning, engineering coordination, 3D visualization, digital platforms, and corporate training.",
    url: `${DOMAIN}/services`,
  },
};

const SERVICES_CATALOG = [
  {
    num: "01",
    title: "Architectural Design & Development",
    desc: "Bespoke residential, commercial, and institutional architectural design from initial concept massing through elevations, sections, and coordinated documentation.",
    audience: "Residential & Corporate",
    href: "/residential",
  },
  {
    num: "02",
    title: "Spatial Planning & Design",
    desc: "Plot orientation, functional floor layouts, circulation flow, privacy zoning, and interior spatial planning tailored to site and lifestyle or operational needs.",
    audience: "Residential & Corporate",
    href: "/packages/res-concept",
  },
  {
    num: "03",
    title: "Engineering Coordination",
    desc: "Concurrent alignment across architectural intent, structural engineering parameters, and MEP (mechanical, electrical, and plumbing) systems to prevent site clashes.",
    audience: "Residential & Corporate",
    href: "/process",
  },
  {
    num: "04",
    title: "3D Visualization",
    desc: "Photorealistic 3D exterior and interior visualisations, lighting studies, and architectural walkthroughs for design verification and off-plan marketing.",
    audience: "Residential & Corporate",
    href: "/renders",
  },
  {
    num: "05",
    title: "Commercial & Residential Development Planning",
    desc: "Multi-structure compound layouts, estate masterplanning, vehicular/pedestrian circulation, gatehouse architecture, and phased development planning.",
    audience: "Developers & Estates",
    href: "/packages/res-master",
  },
  {
    num: "06",
    title: "Branding & Digital Platforms",
    desc: "Institutional brand identity systems, architectural guidelines, corporate collateral, and custom high-performance web platforms engineered for client conversion.",
    audience: "Corporate & Institutional",
    href: "/corporate",
  },
  {
    num: "07",
    title: "Workforce & Corporate Training",
    desc: "Structured team capability programmes and operational alignment workshops tailored for hospitality, real estate, commercial, and public-sector organisations.",
    audience: "Corporate & Institutional",
    href: "/packages/master-plan",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen w-full bg-[#060608] text-[#f4f0e8] flex flex-col">
      <Nav />

      <main className="flex-grow pt-28 sm:pt-36 pb-20 px-4 sm:px-6 md:px-10 lg:px-14 xl:px-18 2xl:px-22">
        <div className="w-full max-w-[1560px] mx-auto space-y-16">
          {/* Header */}
          <div className="max-w-3xl space-y-5">
            <span className="font-mono text-xs uppercase tracking-[3px] text-[var(--gold)] font-bold block">
              Consultancy Services · Elevation Studio
            </span>
            <h1 className="font-syne text-[30px] min-[380px]:text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black uppercase leading-[0.98] text-white break-words">
              Integrated Design &amp;{" "}
              <span className="text-[var(--gold)]">Development Capabilities</span>
            </h1>
            <p className="font-sans text-sm sm:text-base md:text-lg text-white/75 font-light leading-relaxed">
              Elevation Studio delivers coordinated architectural, spatial, technical, digital, and training capabilities tailored to private clients, property developers, commercial enterprises, and institutions.
            </p>
          </div>

          {/* 7 Disciplines Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_CATALOG.map((service) => (
              <div
                key={service.num}
                className="p-7 bg-[#0b0c12] border border-white/[0.08] hover:border-[var(--gold)]/40 transition-colors flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-mono text-xs text-[var(--gold)] font-bold">
                      {service.num}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-white/55 bg-white/[0.04] px-2.5 py-1">
                      {service.audience}
                    </span>
                  </div>
                  <h2 className="font-syne text-xl font-bold uppercase text-white mb-3 leading-snug">
                    {service.title}
                  </h2>
                  <p className="font-sans text-sm text-white/70 font-light leading-relaxed">
                    {service.desc}
                  </p>
                </div>

                <Link
                  href={service.href}
                  className="font-mono text-xs uppercase tracking-wider text-[var(--gold)] hover:text-white transition-colors inline-flex items-center gap-2 pt-4 border-t border-white/[0.06]"
                >
                  <span>Explore Service Pathway</span>
                  <span>→</span>
                </Link>
              </div>
            ))}
          </div>

          {/* Client Pathway Split CTA */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-8 bg-[#0c0d14] border border-white/10 flex flex-col justify-between gap-6">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--gold)] block mb-2">
                  B2C Pathway
                </span>
                <h3 className="font-syne text-2xl font-extrabold uppercase text-white mb-2">
                  Residential &amp; Private Clients
                </h3>
                <p className="font-sans text-sm text-white/70 font-light leading-relaxed">
                  Concept &amp; Space Planning from ₦750,000, Residential Architecture from ₦1,500,000, Residential Masterplan from ₦4,500,000, and Luxury Residential Projects via Custom Quotation.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/residential"
                  className="px-6 py-3 bg-[var(--gold)] text-black font-syne font-bold text-xs uppercase tracking-wider"
                >
                  Residential Solutions →
                </Link>
                <Link
                  href="/contact?type=residential"
                  className="px-6 py-3 bg-white/[0.05] border border-white/10 text-white font-mono text-xs uppercase tracking-wider"
                >
                  Request Consultation
                </Link>
              </div>
            </div>

            <div className="p-8 bg-[#0c0d14] border border-white/10 flex flex-col justify-between gap-6">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--gold)] block mb-2">
                  B2B Pathway
                </span>
                <h3 className="font-syne text-2xl font-extrabold uppercase text-white mb-2">
                  Corporate &amp; Institutional Clients
                </h3>
                <p className="font-sans text-sm text-white/70 font-light leading-relaxed">
                  Structured engagement packages—Foundation (₦750,000), Structure (₦2,000,000), Elevation (₦6,000,000), and Master Plan (₦18,000,000)—plus customised corporate proposals.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/corporate"
                  className="px-6 py-3 bg-white text-black font-syne font-bold text-xs uppercase tracking-wider"
                >
                  Corporate Solutions →
                </Link>
                <Link
                  href="/contact?type=corporate"
                  className="px-6 py-3 bg-white/[0.05] border border-white/10 text-white font-mono text-xs uppercase tracking-wider"
                >
                  Request Proposal
                </Link>
              </div>
            </div>
          </div>

          <div className="p-5 bg-white/[0.02] border border-white/5 text-center font-mono text-xs text-white/60 leading-relaxed">
            &ldquo;{PRICING_DISCLAIMER}&rdquo;
          </div>
        </div>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
