import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { PACKAGES_DATA, PRICING_DISCLAIMER } from "@/lib/packagesData";
import { ProfessionalPartnerships } from "@/components/redesign/ProfessionalPartnerships";
import { MarketsSelector } from "@/components/MarketsSelector";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const DOMAIN = "https://www.elevationstudiong.com.ng";

export const metadata: Metadata = {
  title: "Corporate & Institutional Architecture, Digital & 3D Solutions",
  description:
    "Corporate engagement packages—Foundation, Structure, Elevation, and Master Plan—for property developers, construction companies, and institutions in Nigeria, the UK, Dubai, the USA, and Europe.",
  alternates: {
    canonical: `${DOMAIN}/corporate`,
  },
  openGraph: {
    title: "Corporate & Institutional Solutions | Elevation Studio",
    description:
      "Structured corporate packages and tailored proposals for developers, commercial organisations, and institutions.",
    url: `${DOMAIN}/corporate`,
  },
};

export default function CorporatePage() {
  const b2bPackages = PACKAGES_DATA.filter((p) => p.segment === "B2B");

  return (
    <div className="min-h-screen w-full bg-[#060608] text-[#f4f0e8] flex flex-col">
      <Nav />

      <main className="flex-grow pt-28 sm:pt-36">
        {/* Hero & B2B Engagement Packages */}
        <section className="px-4 sm:px-6 md:px-10 lg:px-14 xl:px-18 2xl:px-22 pb-16">
          <div className="w-full max-w-[1560px] mx-auto space-y-12">
            <div className="max-w-3xl space-y-5">
              <span className="font-mono text-xs uppercase tracking-[3px] text-[var(--gold)] font-bold block">
                B2B · Corporate &amp; Institutional Solutions
              </span>
              <h1 className="font-syne text-[30px] min-[380px]:text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black uppercase leading-[0.98] text-white break-words">
                Corporate &amp; Institutional{" "}
                <span className="text-[var(--gold)]">Engagements</span>
              </h1>
              <p className="font-sans text-sm sm:text-base md:text-lg text-white/75 font-light leading-relaxed">
                Designed for property developers, construction companies, commercial organisations, institutions, and investors requiring coordinated architecture, 3D visualization, digital platforms, brand governance, and workforce training.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/contact?type=corporate"
                  className="inline-flex items-center gap-3 px-7 py-4 bg-[var(--gold)] hover:bg-[#e0b753] text-black font-syne font-bold text-xs uppercase tracking-wider transition-all"
                >
                  <span>Request a Corporate Project Proposal</span>
                  <span>→</span>
                </Link>
                <a
                  href="/docs/elevation-studio-b2b-capabilities.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-4 bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-white font-mono text-xs uppercase tracking-wider transition-all"
                >
                  Download B2B Capabilities Deck (PDF)
                </a>
              </div>
            </div>

            {/* 4 Authoritative B2B Packages */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {b2bPackages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="p-7 sm:p-8 bg-[#0b0c12] border border-white/[0.08] hover:border-[var(--gold)]/40 transition-colors flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--gold)] bg-[var(--gold)]/10 px-2.5 py-1 font-bold">
                        {pkg.num}
                      </span>
                      <span className="font-mono text-sm font-bold text-[var(--gold)]">
                        {pkg.range}
                      </span>
                    </div>

                    <div>
                      <h2 className="font-syne text-2xl sm:text-3xl font-extrabold uppercase text-white">
                        {pkg.name}
                      </h2>
                      <div className="font-mono text-xs text-white/60 mt-1">
                        {pkg.subtitle}
                      </div>
                    </div>

                    <p className="font-sans text-sm text-white/75 font-light leading-relaxed">
                      {pkg.description}
                    </p>

                    <div className="pt-3 border-t border-white/[0.06] space-y-2">
                      <div className="font-mono text-[10px] uppercase tracking-wider text-white/45">
                        Key Scope &amp; Deliverables
                      </div>
                      <ul className="space-y-1.5">
                        {pkg.pillars.map((pillar) => (
                          <li key={pillar.title} className="font-sans text-xs text-white/80 flex items-start gap-2">
                            <span className="text-[var(--gold)] mt-0.5">◆</span>
                            <span>
                              <strong className="text-white">{pillar.title}:</strong> {pillar.sub}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/[0.06]">
                    <Link
                      href={`/contact?type=corporate&package=${pkg.id}`}
                      className="flex-1 py-3 px-4 bg-[var(--gold)] hover:bg-[#e0b753] text-black font-syne font-bold text-xs uppercase tracking-wider text-center"
                    >
                      Request Proposal →
                    </Link>
                    <Link
                      href={`/packages/${pkg.slugs[1] || pkg.id}`}
                      className="py-3 px-5 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-white font-mono text-[11px] uppercase tracking-wider text-center"
                    >
                      Full Deliverable Spec
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Custom Proposal Callout */}
            <div className="p-7 sm:p-9 bg-[#0c0d14] border border-[var(--gold)]/30 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--gold)] font-bold">
                  Tailored Commercial &amp; Institutional Scoping
                </span>
                <h3 className="font-syne text-2xl font-bold uppercase text-white">
                  Need a Customised Corporate Proposal?
                </h3>
                <p className="font-sans text-sm text-white/70 font-light leading-relaxed">
                  For multi-phase estates, outsourced architectural detailing &amp; 3D retainers, or tailored corporate training programmes, our team prepares bespoke proposals matched to your exact deliverables.
                </p>
              </div>
              <Link
                href="/contact?type=corporate&package=corp-custom"
                className="shrink-0 px-7 py-4 bg-white hover:bg-[var(--gold)] text-black font-syne font-bold text-xs uppercase tracking-wider text-center transition-colors"
              >
                Request Custom Proposal →
              </Link>
            </div>

            <p className="font-mono text-xs text-white/60 italic leading-relaxed">
              {PRICING_DISCLAIMER}
            </p>
          </div>
        </section>

        {/* Sector Capabilities */}
        <MarketsSelector />
        <ProfessionalPartnerships />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
