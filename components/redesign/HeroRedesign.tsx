"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { Magnetic } from "@/components/Magnetic";
import { ParallaxLayer } from "@/components/ParallaxLayer";

export function HeroRedesign() {
  return (
    <section
      className="hero relative min-h-[90vh] sm:min-h-[94vh] flex flex-col justify-between pt-28 sm:pt-36 pb-12 sm:pb-16 px-4 sm:px-6 md:px-10 lg:px-14 xl:px-18 2xl:px-22 overflow-hidden bg-[#060608] text-white w-full"
      data-bg="dark"
    >
      {/* Background Parallax Depth & Ambient Orbs */}
      <ParallaxLayer speed={-0.3} className="absolute inset-0 pointer-events-none">
        <div className="hero-bg" />
        <div className="hero-grid opacity-70" />
        <div className="ambient-orb ambient-orb-gold w-[400px] sm:w-[650px] h-[400px] sm:h-[650px] -top-28 -right-28 opacity-30" />
        <div className="ambient-orb ambient-orb-bridge w-[350px] sm:w-[550px] h-[350px] sm:h-[550px] bottom-0 -left-20 opacity-20" />
      </ParallaxLayer>

      {/* Architectural Render Image Overlay */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Image
          src="/renders/modern_5bed_alternative_materials.jpg"
          alt="Elevation Studio Architectural Design & Visualization"
          fill
          priority
          loading="eager"
          className="object-cover object-center opacity-30 sm:opacity-35 filter brightness-85 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-[#060608]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060608]/95 via-transparent to-[#060608]/70" />
      </div>

      {/* Discipline Ticker Ribbon */}
      <div className="hero-ticker relative z-10 w-full mb-6 sm:mb-8">
        <div className="ticker-inner">
          <div className="ticker-item"><span>◆</span> Architectural Design &amp; Development</div>
          <div className="ticker-item"><span>◆</span> Spatial Planning &amp; Engineering Coordination</div>
          <div className="ticker-item"><span>◆</span> Photorealistic 3D Visualization</div>
          <div className="ticker-item"><span>◆</span> Branding &amp; Digital Platforms</div>
          <div className="ticker-item"><span>◆</span> Workforce &amp; Corporate Training</div>
          <div className="ticker-item"><span>◆</span> Zhu Cheng Group · Ogun–Lagos &amp; Diaspora</div>
        </div>
      </div>

      {/* Main Hero Body */}
      <div className="relative z-10 w-full max-w-[1560px] mx-auto flex-grow flex flex-col justify-center">
        <Reveal direction="down" delay={0.1}>
          <div className="inline-flex items-center gap-2.5 px-3.5 sm:px-4 py-1.5 rounded-full bg-black/60 border border-[var(--gold)]/40 backdrop-blur-md mb-4 sm:mb-6 shadow-lg shadow-[var(--gold)]/10">
            <span className="w-2 h-2 rounded-full bg-[var(--gold)] animate-pulse" />
            <span className="font-mono text-[10px] sm:text-xs uppercase tracking-[2.5px] sm:tracking-[3px] text-[#f2cb5d] font-bold">
              Elevation Studio · A Zhu Cheng Group Practice
            </span>
          </div>
        </Reveal>

        <Reveal direction="up" delay={0.2}>
          <h1 className="font-syne text-[32px] min-[380px]:text-4xl min-[480px]:text-5xl sm:text-6xl md:text-7xl xl:text-[6.5rem] font-extrabold uppercase leading-[0.98] sm:leading-[0.94] tracking-tight text-white break-words">
            Architecture, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--gold-bright)] via-[var(--gold)] to-[#f4b638]">
              Spatial Design
            </span>{" "}
            <br />
            &amp; Development.
          </h1>
        </Reveal>

        <Reveal direction="up" delay={0.35} className="mt-5 sm:mt-8 max-w-2xl">
          <p className="font-sans text-sm sm:text-lg md:text-xl text-white/85 font-light leading-relaxed">
            A multidisciplinary architectural, spatial design and development consultancy serving private homeowners, property developers, commercial organisations, and institutions.
          </p>
        </Reveal>

        {/* Dual Market Conversion CTAs */}
        <Reveal direction="up" delay={0.5} className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 flex-wrap">
          <Magnetic strength={0.2}>
            <Link
              href="/contact?type=residential"
              className="w-full sm:w-auto px-7 sm:px-8 py-4 rounded-none bg-[var(--gold)] hover:bg-[#e0b753] text-black font-syne font-black text-xs sm:text-sm uppercase tracking-wider transition-all shadow-[0_6px_30px_rgba(212,168,67,0.35)] hover:scale-[1.02] flex items-center justify-center gap-3 group cursor-pointer"
            >
              <span>Residential Consultation</span>
              <span className="group-hover:translate-x-1 transition-transform text-base">→</span>
            </Link>
          </Magnetic>

          <Magnetic strength={0.2}>
            <Link
              href="/contact?type=corporate"
              className="w-full sm:w-auto px-7 sm:px-8 py-4 rounded-none bg-white hover:bg-white/90 text-black font-syne font-bold text-xs sm:text-sm uppercase tracking-wider transition-all flex items-center justify-center gap-2.5 cursor-pointer shadow-lg hover:scale-[1.02]"
            >
              <span>Corporate Proposal</span>
              <span>→</span>
            </Link>
          </Magnetic>

          <Magnetic strength={0.15}>
            <Link
              href="/renders"
              className="w-full sm:w-auto px-6 sm:px-7 py-4 rounded-none bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-white font-syne font-semibold text-xs sm:text-sm uppercase tracking-wider backdrop-blur-md transition-all cursor-pointer inline-flex items-center justify-center"
            >
              View Portfolio
            </Link>
          </Magnetic>
        </Reveal>
      </div>

      {/* Practice Quick Links */}
      <div className="relative z-10 w-full max-w-[1560px] mx-auto pt-6 sm:pt-10 mt-6 sm:mt-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6 font-mono text-[11px] sm:text-xs">
          <Link href="/residential" className="text-white/70 hover:text-[var(--gold)] transition-colors flex items-center gap-2 group py-1">
            <span className="text-[var(--gold)] font-bold">01 ·</span>
            <span className="uppercase tracking-wider">Residential Solutions (B2C)</span>
          </Link>
          <Link href="/corporate" className="text-white/70 hover:text-[var(--gold)] transition-colors flex items-center gap-2 group py-1">
            <span className="text-[var(--gold)] font-bold">02 ·</span>
            <span className="uppercase tracking-wider">Corporate &amp; Institutional (B2B)</span>
          </Link>
          <Link href="/process" className="text-white/70 hover:text-[var(--gold)] transition-colors flex items-center gap-2 group py-1">
            <span className="text-[var(--gold)] font-bold">03 ·</span>
            <span className="uppercase tracking-wider">Our 5-Stage Process</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
