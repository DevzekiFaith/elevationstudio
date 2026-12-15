"use client";

import React from "react";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { Magnetic } from "@/components/Magnetic";

export function FinalCTASection() {
  return (
    <section className="py-20 sm:py-28 md:py-36 px-4 sm:px-6 md:px-10 lg:px-14 xl:px-18 2xl:px-22 bg-[#060608] text-white text-center relative overflow-hidden flex flex-col items-center justify-center w-full">
      <div className="ambient-orb ambient-orb-gold w-[700px] h-[700px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-25 pointer-events-none" />

      <div className="w-full max-w-6xl mx-auto space-y-6 sm:space-y-8 relative z-10 flex flex-col items-center text-center">
        <Reveal direction="down" delay={0.1} className="w-full flex justify-center text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-none bg-white/[0.04] text-[var(--gold)] font-mono text-xs uppercase tracking-widest font-bold mx-auto">
            ✦ Initiate Your Commission
          </div>
        </Reveal>

        <Reveal direction="up" delay={0.2} className="w-full flex justify-center text-center">
          <h2 className="font-syne text-[30px] min-[380px]:text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold uppercase tracking-tight text-white leading-tight text-center mx-auto break-words">
            Let&apos;s Architect <br />
            <span className="text-[var(--gold)]">Your Vision.</span>
          </h2>
        </Reveal>

        <Reveal direction="up" delay={0.3} className="w-full flex justify-center text-center">
          <p className="font-sans text-sm sm:text-lg md:text-xl text-white/75 max-w-2xl mx-auto font-light leading-relaxed text-center">
            Architectural design, spatial planning, engineering coordination, 3D visualization, and digital platforms built with precision.
          </p>
        </Reveal>

        <Reveal direction="up" delay={0.4} className="pt-4 sm:pt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-5 w-full">
          <Magnetic strength={0.25} className="w-full sm:w-auto">
            <Link
              href="/contact?type=residential"
              className="w-full sm:w-auto px-8 sm:px-9 py-4 sm:py-5 rounded-none bg-[var(--gold)] hover:bg-[#e0b753] text-black font-syne font-black text-xs sm:text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-3 shadow-[0_6px_35px_rgba(212,168,67,0.35)] hover:scale-[1.02]"
            >
              <span>Request a Residential Design Consultation</span>
              <span>→</span>
            </Link>
          </Magnetic>

          <Magnetic strength={0.2} className="w-full sm:w-auto">
            <Link
              href="/contact?type=corporate"
              className="w-full sm:w-auto px-8 sm:px-9 py-4 sm:py-5 rounded-none bg-white hover:bg-white/90 text-black font-syne font-bold text-xs sm:text-sm uppercase tracking-wider transition-all hover:scale-[1.02] inline-flex items-center justify-center gap-2"
            >
              <span>Request a Corporate Project Proposal</span>
              <span>→</span>
            </Link>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
}
