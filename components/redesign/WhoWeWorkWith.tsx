"use client";

import React from "react";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";
import { useCurrency } from "@/components/CurrencyContext";
import { DownloadIcon } from "@/components/icons/ArchitecturalIcons";

export function WhoWeWorkWith() {
  const { formatResidentialTier, formatPrice, pricingNote } = useCurrency();

  const residentialTiers = [
    {
      name: "Concept & Space Planning",
      price: formatResidentialTier("concept").standard,
      href: "/packages/res-concept",
    },
    {
      name: "Residential Architecture",
      price: formatResidentialTier("architecture").standard,
      href: "/packages/res-arch",
    },
    {
      name: "Residential Masterplan",
      price: formatResidentialTier("masterplan").standard,
      href: "/packages/res-master",
    },
    {
      name: "Luxury Residential Projects",
      price: "Custom Quotation",
      href: "/packages/res-luxury",
    },
  ];

  const corporateTiers = [
    {
      name: "Foundation",
      price: formatPrice(1).standard,
      href: "/packages/foundation",
    },
    {
      name: "Structure",
      price: formatPrice(2).standard,
      href: "/packages/structure",
    },
    {
      name: "Elevation",
      price: formatPrice(3).standard,
      href: "/packages/elevation",
    },
    {
      name: "Master Plan",
      price: formatPrice(4).standard,
      href: "/packages/master-plan",
    },
  ];

  return (
    <section
      id="solutions"
      className="py-16 sm:py-24 md:py-28 px-4 sm:px-6 md:px-10 lg:px-14 xl:px-18 2xl:px-22 bg-[#07070a] text-white relative overflow-hidden w-full"
    >
      <div className="ambient-orb ambient-orb-bridge w-[500px] h-[500px] -top-24 -right-24 opacity-15 pointer-events-none" />

      <div className="w-full max-w-[1560px] mx-auto relative z-10">
        <div className="w-full max-w-2xl mx-auto mb-10 sm:mb-14 flex flex-col items-center justify-center text-center">
          <Reveal direction="down" delay={0.1} className="w-full flex justify-center text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-none bg-white/[0.04] font-mono text-[10px] uppercase tracking-widest text-white/70 font-semibold mb-3 mx-auto">
              <span>✦</span> Client Pathways
            </div>
          </Reveal>
          <Reveal direction="up" delay={0.2} className="w-full flex justify-center text-center">
            <h2 className="font-syne text-3xl sm:text-5xl font-black uppercase text-white leading-tight text-center mx-auto w-full">
              Residential <span className="text-white/30">&amp;</span>{" "}
              <span className="text-[var(--gold)]">Corporate Solutions</span>
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 w-full">
          {/* Card 1: B2C Residential & Private Clients */}
          <Reveal direction="up" delay={0.2}>
            <TiltCard maxTilt={4} glare className="h-full w-full">
              <div className="p-6 sm:p-8 md:p-10 rounded-none bg-[#0c0d12] border border-white/[0.06] transition-all duration-300 h-full flex flex-col justify-between shadow-[0_20px_60px_rgba(0,0,0,0.85)] group w-full">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5 pb-3 border-b border-white/5">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-white/75 font-bold px-2.5 py-0.5 bg-white/[0.06]">
                      B2C · Residential &amp; Private Clients
                    </span>
                    <span className="font-mono text-xs text-[var(--gold)] font-bold">
                      {formatResidentialTier("concept").standard}
                    </span>
                  </div>

                  <h3 className="font-syne text-2xl sm:text-3xl font-extrabold uppercase text-white mb-3 group-hover:text-[var(--gold)] transition-colors leading-tight">
                    Private Homes &amp; <br />Diaspora Developments
                  </h3>

                  <p className="font-sans text-xs sm:text-sm text-white/70 leading-relaxed font-light mb-6">
                    For homeowners, property investors, and diaspora clients seeking architectural design, spatial planning, 3D visualisation, and compound masterplanning.
                  </p>

                  <div className="space-y-2.5 mb-8">
                    {residentialTiers.map((tier) => (
                      <Link
                        key={tier.name}
                        href={tier.href}
                        className="flex items-center justify-between gap-3 p-3 bg-white/[0.02] hover:bg-white/[0.05] border border-white/[0.05] transition-colors"
                      >
                        <span className="font-syne text-xs sm:text-sm font-semibold text-white">
                          {tier.name}
                        </span>
                        <span className="font-mono text-xs text-[var(--gold)] font-bold shrink-0">
                          {tier.price}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex flex-col gap-3">
                  <Link
                    href="/contact?type=residential"
                    className="w-full py-3.5 px-6 rounded-none bg-[var(--gold)] hover:bg-[#e0b753] text-black font-syne font-bold text-xs uppercase tracking-wider text-center transition-all flex items-center justify-center gap-2"
                  >
                    <span>Request a Residential Design Consultation</span>
                    <span>→</span>
                  </Link>
                  <Link
                    href="/residential"
                    className="w-full py-3 px-6 rounded-none bg-white/[0.04] hover:bg-white/[0.08] text-white/85 font-mono text-[11px] uppercase tracking-wider text-center transition-colors"
                  >
                    View Residential Solutions &amp; Scope Comparison
                  </Link>
                </div>
              </div>
            </TiltCard>
          </Reveal>

          {/* Card 2: B2B Corporate & Institutional Clients */}
          <Reveal direction="up" delay={0.3}>
            <TiltCard maxTilt={4} glare className="h-full w-full">
              <div className="p-6 sm:p-8 md:p-10 rounded-none bg-[#0c0d12] border border-white/[0.06] transition-all duration-300 h-full flex flex-col justify-between shadow-[0_20px_60px_rgba(0,0,0,0.85)] group w-full">
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5 pb-3 border-b border-white/5">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--gold)] font-bold px-2.5 py-0.5 bg-[var(--gold)]/10">
                      B2B · Corporate &amp; Institutional
                    </span>
                    <span className="font-mono text-xs text-[var(--gold)] font-bold">
                      {formatPrice(1).standard}
                    </span>
                  </div>

                  <h3 className="font-syne text-2xl sm:text-3xl font-extrabold uppercase text-white mb-3 group-hover:text-[var(--gold)] transition-colors leading-tight">
                    Developers, Commercial &amp; <br />Institutional Partners
                  </h3>

                  <p className="font-sans text-xs sm:text-sm text-white/70 leading-relaxed font-light mb-6">
                    Structured engagement packages for property developers, construction companies, commercial organisations, institutions, and investors.
                  </p>

                  <div className="space-y-2.5 mb-8">
                    {corporateTiers.map((tier) => (
                      <Link
                        key={tier.name}
                        href={tier.href}
                        className="flex items-center justify-between gap-3 p-3 bg-white/[0.02] hover:bg-white/[0.05] border border-white/[0.05] transition-colors"
                      >
                        <span className="font-syne text-xs sm:text-sm font-semibold text-white">
                          {tier.name}
                        </span>
                        <span className="font-mono text-xs text-[var(--gold)] font-bold shrink-0">
                          {tier.price}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex flex-col items-center gap-3">
                  <Link
                    href="/contact?type=corporate"
                    className="w-full py-3.5 px-6 rounded-none bg-white hover:bg-[var(--gold)] text-black font-syne font-bold text-xs uppercase tracking-wider text-center transition-all flex items-center justify-center gap-2"
                  >
                    <span>Request a Corporate Project Proposal</span>
                    <span>→</span>
                  </Link>

                  <Link
                    href="/corporate"
                    className="w-full py-3 px-6 rounded-none bg-white/[0.04] hover:bg-white/[0.08] text-white/85 font-mono text-[11px] uppercase tracking-wider text-center transition-colors"
                  >
                    View Corporate Engagement Packages
                  </Link>

                  <a
                    href="/docs/elevation-studio-b2b-capabilities.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    download="Elevation-Studio-B2B-Capabilities.pdf"
                    className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-white/50 hover:text-[var(--gold)] transition-colors py-1 group"
                  >
                    <DownloadIcon className="w-3.5 h-3.5 text-[var(--gold)] group-hover:translate-y-0.5 transition-transform" />
                    <span>Download B2B Capabilities Deck (PDF)</span>
                  </a>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        </div>

        <div className="mt-10 sm:mt-12 p-4 sm:p-5 bg-white/[0.02] border border-white/5 text-center max-w-3xl mx-auto font-mono text-[11px] text-white/60 leading-relaxed">
          &ldquo;{pricingNote}&rdquo;
        </div>
      </div>
    </section>
  );
}
