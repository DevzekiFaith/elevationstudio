"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";
import { PRICING_DISCLAIMER } from "@/components/CurrencyContext";

interface PracticeDiscipline {
  num: string;
  title: string;
  tag: string;
  summary: string;
  image: string;
  ctaText: string;
  ctaHref: string;
}

const DISCIPLINES: PracticeDiscipline[] = [
  {
    num: "01",
    title: "Architecture & Spatial Planning",
    tag: "Residential · Commercial · Masterplans",
    summary:
      "Site analysis, functional space planning, architectural design, and coordinated development planning for private and institutional projects.",
    image: "/renders/modern_duplex_residence.jpg",
    ctaText: "Explore Architectural Services",
    ctaHref: "/services",
  },
  {
    num: "02",
    title: "Engineering Coordination & 3D Visualization",
    tag: "Structural · MEP · Photorealistic 3D",
    summary:
      "Multidisciplinary engineering alignment paired with cinema-grade 3D exterior/interior renders and walkthrough visualisations.",
    image: "/renders/modern_5bed_bungalow_evening.jpg",
    ctaText: "View 3D Portfolio",
    ctaHref: "/renders",
  },
  {
    num: "03",
    title: "Branding, Digital Platforms & Training",
    tag: "Identity · Web Systems · Corporate Training",
    summary:
      "Institutional brand systems, high-performance digital platforms, and structured workforce training aligned with your built environment.",
    image: "/renders/commercial_plaza_facade.jpg",
    ctaText: "Explore Corporate Solutions",
    ctaHref: "/corporate",
  },
];

export function FourDivisions() {
  return (
    <section id="divisions" className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-10 lg:px-14 xl:px-18 2xl:px-22 bg-[#060608] text-white w-full">
      <div className="w-full max-w-[1560px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16 pb-6 sm:pb-8 w-full">
          <div>
            <Reveal direction="down" delay={0.1}>
              <span className="font-mono text-xs uppercase tracking-[3px] text-[var(--gold)] font-bold block mb-3">
                Integrated Consultancy Practice
              </span>
            </Reveal>
            <Reveal direction="up" delay={0.2}>
              <h2 className="font-syne text-3xl sm:text-5xl md:text-6xl font-extrabold uppercase text-white leading-tight">
                Multidisciplinary Practice. <br />
                <span className="text-[var(--gold)]">One Standard of Excellence.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal direction="left" delay={0.3}>
            <p className="font-sans text-xs sm:text-base text-white/75 max-w-md font-light leading-relaxed">
              Architectural design and development, spatial planning, engineering coordination, 3D visualization, digital platforms, and corporate training delivered as a unified consultancy.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 w-full">
          {DISCIPLINES.map((div, idx) => (
            <Reveal key={div.num} direction="up" delay={0.1 * idx}>
              <TiltCard maxTilt={8} glare className="h-full">
                <div className="rounded-none bg-[#0b0c12] overflow-hidden flex flex-col justify-between group shadow-xl h-full border border-white/[0.06]">
                  <div className="relative h-60 w-full overflow-hidden bg-black">
                    <Image
                      src={div.image}
                      alt={div.title}
                      fill
                      priority={idx === 0}
                      loading="eager"
                      className="object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c12] via-transparent to-transparent opacity-90" />

                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="font-mono text-[10px] text-black bg-[var(--gold)] font-bold px-2.5 py-1 rounded-none shadow-md">
                        PRACTICE {div.num}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col justify-between flex-grow space-y-5">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--gold)] block mb-2">
                        {div.tag}
                      </span>
                      <h3 className="font-syne text-xl font-bold uppercase text-white group-hover:text-[var(--gold)] transition-colors leading-tight mb-2.5">
                        {div.title}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-white/65 leading-relaxed font-light">
                        {div.summary}
                      </p>
                    </div>

                    <Link
                      href={div.ctaHref}
                      className="w-full py-3.5 px-4 rounded-none bg-white/[0.04] hover:bg-[var(--gold)] text-white hover:text-black font-syne font-bold text-xs uppercase tracking-wider text-center transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
                    >
                      <span>{div.ctaText}</span>
                      <span>→</span>
                    </Link>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 sm:mt-12 p-4 sm:p-5 bg-white/[0.02] border border-white/5 text-center max-w-3xl mx-auto font-mono text-[11px] text-white/60 leading-relaxed">
          &ldquo;{PRICING_DISCLAIMER}&rdquo;
        </div>
      </div>
    </section>
  );
}
