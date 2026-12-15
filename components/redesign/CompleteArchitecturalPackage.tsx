"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { Magnetic } from "@/components/Magnetic";
import { TiltCard } from "@/components/TiltCard";
import { useCurrency } from "@/components/CurrencyContext";
import { CurrencyToggle } from "@/components/CurrencyToggle";

const CORE_DELIVERABLES = [
  {
    title: "Spatial Planning & Floor Layouts",
    subtitle: "Functional zoning, circulation mapping & site orientation",
  },
  {
    title: "Architectural Elevations & Sections",
    subtitle: "Custom façade styling, massing & technical coordination",
  },
  {
    title: "Engineering Coordination",
    subtitle: "Aligned structural & MEP intent before site execution",
  },
  {
    title: "Photorealistic 3D Visualisations",
    subtitle: "3–5 high-resolution renders with day & evening studies",
  },
];

export function CompleteArchitecturalPackage() {
  const { currency, formatResidentialTier, pricingNote } = useCurrency();
  const conceptTier = formatResidentialTier("concept");
  const archTier = formatResidentialTier("architecture");
  const masterTier = formatResidentialTier("masterplan");

  return (
    <section
      id="flagship"
      className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-10 lg:px-14 xl:px-18 2xl:px-22 bg-[#08080c] text-white border-t border-white/5 relative overflow-hidden w-full"
    >
      <div className="ambient-orb ambient-orb-gold w-[600px] h-[600px] -top-32 -right-32 opacity-20 pointer-events-none" />

      <div className="w-full max-w-[1560px] mx-auto relative z-10">
        <TiltCard maxTilt={4} glare className="w-full">
          <div className="rounded-none bg-[#0c0d14] transition-all duration-300 p-4 sm:p-8 md:p-12 lg:p-16 shadow-[0_25px_80px_rgba(0,0,0,0.95)] overflow-hidden w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
              {/* Left Column */}
              <div className="lg:col-span-7 space-y-6 sm:space-y-7">
                <Reveal direction="down" delay={0.1}>
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-none bg-white/[0.04] text-white/80 font-mono text-xs uppercase tracking-widest font-semibold">
                    <span>✦</span> Principal Residential Engagement
                  </div>
                </Reveal>

                <Reveal direction="up" delay={0.2}>
                  <h2 className="font-syne text-[26px] min-[380px]:text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight text-white leading-[1.05] break-words">
                    Residential <br />
                    <span className="text-[var(--gold)]">Architecture</span>
                  </h2>
                </Reveal>

                <Reveal direction="up" delay={0.25}>
                  <p className="font-sans text-sm sm:text-base md:text-lg text-white/85 font-normal leading-relaxed max-w-xl">
                    Coordinated architectural design, engineering alignment, and photorealistic 3D visualisation for private homes, duplexes, and diaspora builds.
                  </p>
                </Reveal>

                {/* Starting Price Card */}
                <Reveal direction="up" delay={0.3}>
                  <div className="p-4 sm:p-6 rounded-none bg-black/80 flex flex-col sm:flex-row sm:items-start justify-between gap-4 sm:gap-5 shadow-[0_15px_40px_rgba(0,0,0,0.7)] w-full">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-widest text-white/50 block font-bold mb-1">
                        Residential Architecture · Starting Price ({currency})
                      </span>
                      <div className="flex flex-wrap items-baseline gap-2 sm:gap-3">
                        <span className="font-syne text-2xl sm:text-4xl font-black text-[var(--gold)] tracking-tight">
                          {archTier.standard}
                        </span>
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-none bg-[var(--gold)]/10 text-[var(--gold)] font-mono text-[10px] tracking-wider uppercase font-semibold">
                          Starting Price
                        </span>
                      </div>
                      <div className="font-mono text-[10px] sm:text-[11px] text-white/65 mt-3 space-y-1.5">
                        <div>
                          ✦ <strong className="text-white font-semibold">Concept &amp; Space Planning:</strong> {conceptTier.standard}
                        </div>
                        <div>
                          ✦ <strong className="text-white font-semibold">Residential Masterplan:</strong> {masterTier.standard}
                        </div>
                        <div>
                          ✦ <strong className="text-white font-semibold">Luxury Residential Projects:</strong> Custom Quotation
                        </div>
                      </div>
                      <p className="font-sans text-[11px] text-white/55 italic mt-3 pt-2.5 border-t border-white/5 leading-relaxed max-w-xl">
                        &ldquo;{pricingNote}&rdquo;
                      </p>
                    </div>

                    <div className="shrink-0 pt-3 sm:pt-0">
                      <div className="text-[10px] font-mono text-white/40 uppercase mb-1.5">Currency:</div>
                      <CurrencyToggle />
                    </div>
                  </div>
                </Reveal>

                {/* Core Deliverable Pillars */}
                <Reveal direction="up" delay={0.35}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-1 w-full">
                    {CORE_DELIVERABLES.map((item) => (
                      <div
                        key={item.title}
                        className="p-3.5 sm:p-4 rounded-none bg-white/[0.02] hover:bg-white/[0.05] transition-colors"
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[var(--gold)] font-bold text-sm">✓</span>
                          <span className="font-syne font-bold text-xs sm:text-sm text-white">
                            {item.title}
                          </span>
                        </div>
                        <p className="font-sans text-[11px] sm:text-xs text-white/60 font-light pl-5">
                          {item.subtitle}
                        </p>
                      </div>
                    ))}
                  </div>
                </Reveal>

                {/* CTAs */}
                <Reveal direction="up" delay={0.4} className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full">
                  <Magnetic strength={0.25} className="w-full sm:w-auto">
                    <Link
                      href="/contact?type=residential&package=res-arch"
                      className="w-full sm:w-auto px-8 sm:px-9 py-4 sm:py-4.5 rounded-none bg-[var(--gold)] hover:bg-[#e0b753] text-black font-syne font-black text-xs sm:text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-[0_6px_30px_rgba(212,168,67,0.35)] hover:scale-105 cursor-pointer"
                    >
                      <span>Request a Residential Design Consultation</span>
                      <span>→</span>
                    </Link>
                  </Magnetic>

                  <Magnetic strength={0.15} className="w-full sm:w-auto">
                    <Link
                      href="/residential"
                      className="w-full sm:w-auto px-6 sm:px-7 py-4 sm:py-4.5 rounded-none bg-white/[0.04] hover:bg-white/[0.1] text-white font-syne font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer inline-flex items-center justify-center"
                    >
                      Explore Residential Solutions
                    </Link>
                  </Magnetic>
                </Reveal>
              </div>

              {/* Right Column: Visual Preview */}
              <div className="lg:col-span-5">
                <div className="relative h-80 sm:h-[480px] rounded-none overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.85)] group">
                  <Image
                    src="/renders/modern_5bed_bungalow_day.jpg"
                    alt="Residential Architecture — 5-Bedroom Modern Residence"
                    fill
                    priority
                    loading="eager"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <span className="font-mono text-[10px] text-[var(--gold)] uppercase tracking-wider block mb-1 font-semibold">
                      Residential Architecture · Private Residence
                    </span>
                    <h4 className="font-syne text-lg font-bold text-white uppercase">
                      5-Bedroom Contemporary Residence
                    </h4>
                    <span className="font-mono text-[11px] text-white/75 block mt-1 font-semibold">
                      {archTier.standard}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </TiltCard>
      </div>
    </section>
  );
}
