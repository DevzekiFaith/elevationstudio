import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ResidentialServices } from "@/components/ResidentialServices";
import { PRICING_DISCLAIMER } from "@/components/CurrencyContext";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const DOMAIN = "https://www.elevationstudiong.com.ng";

export const metadata: Metadata = {
  title: "Residential Architectural Design & Diaspora Builds",
  description:
    "Residential architecture, space planning, 3D visualization, and estate masterplanning for private homeowners and diaspora clients in the UK, USA, Dubai, Europe, and Nigeria.",
  alternates: {
    canonical: `${DOMAIN}/residential`,
  },
  openGraph: {
    title: "Residential Solutions | Elevation Studio",
    description:
      "Concept & Space Planning, Residential Architecture, Residential Masterplan, and Luxury Residential Projects for private and diaspora clients.",
    url: `${DOMAIN}/residential`,
  },
};

const RESIDENTIAL_PRICING_TABLE = [
  {
    service: "Concept & Space Planning",
    price: "Starting from ₦750,000",
    scope: "Plot orientation, conceptual floor layouts, circulation zoning & façade direction.",
    href: "/packages/res-concept",
    ctaHref: "/contact?type=residential&package=res-concept",
  },
  {
    service: "Residential Architecture",
    price: "Starting from ₦1,500,000",
    scope: "Detailed floor plans, elevations, key sections, façade styling, and 3–5 3D visualisations.",
    href: "/packages/res-arch",
    ctaHref: "/contact?type=residential&package=res-arch",
  },
  {
    service: "Residential Masterplan",
    price: "Starting from ₦4,500,000",
    scope: "Multi-building compounds, gatehouse, perimeter design, landscape & lighting concepts.",
    href: "/packages/res-master",
    ctaHref: "/contact?type=residential&package=res-master",
  },
  {
    service: "Luxury Residential Projects",
    price: "Custom Quotation",
    scope: "Bespoke signature villas, coordinated engineering, interior direction & 4K walkthroughs.",
    href: "/packages/res-luxury",
    ctaHref: "/contact?type=residential&package=res-luxury",
  },
];

export default function ResidentialPage() {
  return (
    <div className="min-h-screen w-full bg-[#060608] text-[#f4f0e8] flex flex-col">
      <Nav />

      <main className="flex-grow pt-28 sm:pt-36">
        {/* Residential Overview & Pricing Schedule */}
        <section className="px-4 sm:px-6 md:px-10 lg:px-14 xl:px-18 2xl:px-22 pb-16">
          <div className="w-full max-w-[1560px] mx-auto space-y-12">
            <div className="max-w-3xl space-y-5">
              <span className="font-mono text-xs uppercase tracking-[3px] text-[var(--gold)] font-bold block">
                B2C · Residential &amp; Private Clients
              </span>
              <h1 className="font-syne text-[30px] min-[380px]:text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black uppercase leading-[0.98] text-white break-words">
                Residential <span className="text-[var(--gold)]">Solutions</span>
              </h1>
              <p className="font-sans text-sm sm:text-base md:text-lg text-white/75 font-light leading-relaxed">
                Designed for homeowners, property investors, and diaspora clients building private residences, luxury villas, and family compounds with clear documentation and coordinated architectural execution.
              </p>
              <div className="pt-2">
                <Link
                  href="/contact?type=residential"
                  className="inline-flex items-center gap-3 px-7 py-4 bg-[var(--gold)] hover:bg-[#e0b753] text-black font-syne font-bold text-xs uppercase tracking-wider transition-all"
                >
                  <span>Request a Residential Design Consultation</span>
                  <span>→</span>
                </Link>
              </div>
            </div>

            {/* Authoritative 4-Tier Residential Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {RESIDENTIAL_PRICING_TABLE.map((item) => (
                <div
                  key={item.service}
                  className="p-6 bg-[#0b0c12] border border-white/[0.08] flex flex-col justify-between gap-6"
                >
                  <div>
                    <div className="font-mono text-xs text-[var(--gold)] font-bold mb-2">
                      {item.price}
                    </div>
                    <h2 className="font-syne text-lg font-bold uppercase text-white mb-2">
                      {item.service}
                    </h2>
                    <p className="font-sans text-xs text-white/65 leading-relaxed font-light">
                      {item.scope}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 pt-4 border-t border-white/[0.06]">
                    <Link
                      href={item.ctaHref}
                      className="py-2.5 px-4 bg-[var(--gold)] text-black font-mono text-[10px] font-bold uppercase tracking-wider text-center"
                    >
                      Request Consultation →
                    </Link>
                    <Link
                      href={item.href}
                      className="py-2 px-4 bg-white/[0.04] hover:bg-white/[0.08] text-white/80 font-mono text-[10px] uppercase tracking-wider text-center"
                    >
                      View Scope Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <p className="font-mono text-xs text-white/60 italic leading-relaxed">
              {PRICING_DISCLAIMER}
            </p>
          </div>
        </section>

        {/* Detailed Residential Walkthrough & Comparison */}
        <ResidentialServices />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
