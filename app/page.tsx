"use client";

import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { HeroRedesign } from "@/components/redesign/HeroRedesign";
import { StudioIntro } from "@/components/redesign/StudioIntro";
import { FourDivisions } from "@/components/redesign/FourDivisions";
import { RenderGallery } from "@/components/RenderGallery";
import { CompleteArchitecturalPackage } from "@/components/redesign/CompleteArchitecturalPackage";
import { WhoWeWorkWith } from "@/components/redesign/WhoWeWorkWith";
import { BuildYourProject } from "@/components/redesign/BuildYourProject";
import { ProfessionalPartnerships } from "@/components/redesign/ProfessionalPartnerships";
import { StudioProcess } from "@/components/redesign/StudioProcess";
import { LocationMap } from "@/components/LocationMap";
import { FinalCTASection } from "@/components/redesign/FinalCTASection";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-[#060608] text-[#f4f0e8] relative selection:bg-[var(--gold)] selection:text-black overflow-x-hidden flex flex-col">
      {/* Global Atmospheric Ambient Backdrops */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="ambient-orb ambient-orb-gold w-[700px] h-[700px] top-[15%] -right-40 opacity-[0.07]" />
        <div className="ambient-orb ambient-orb-bridge w-[650px] h-[650px] top-[45%] -left-36 opacity-[0.05]" />
        <div className="ambient-orb ambient-orb-gold w-[800px] h-[800px] top-[75%] right-10 opacity-[0.06]" />
      </div>

      <Nav />

      <main className="w-full flex-grow flex flex-col items-stretch">
        {/* 01. Hero Positioning */}
        <HeroRedesign />

        {/* 02. About Elevation Studio */}
        <StudioIntro />

        {/* 03. Core Consultancy Capabilities */}
        <FourDivisions />

        {/* 04. Portfolio & 3D Architectural Visualization */}
        <RenderGallery />

        {/* 05. Residential Architecture Showcase */}
        <CompleteArchitecturalPackage />

        {/* 06. Residential (B2C) & Corporate (B2B) Pathways */}
        <WhoWeWorkWith />

        {/* 07. Interactive Scope & Pricing Configurator */}
        <BuildYourProject />

        {/* 08. Corporate & Developer Partnerships */}
        <ProfessionalPartnerships />

        {/* 09. Our 5-Stage Process */}
        <StudioProcess />

        {/* 10. Practice Location & Geographic Footprint */}
        <section
          id="location"
          className="py-16 sm:py-24 md:py-28 px-4 sm:px-6 md:px-10 lg:px-14 xl:px-18 2xl:px-22 bg-gradient-to-b from-[#060608] via-[#08090e] to-[#060608] relative w-full overflow-hidden"
        >
          <div className="ambient-orb ambient-orb-gold w-[550px] h-[550px] -top-32 -left-20 opacity-15 pointer-events-none" />
          <div className="w-full max-w-[1560px] mx-auto flex flex-col items-center relative z-10">
            <div className="w-full text-center max-w-2xl mx-auto mb-12 pb-6">
              <span className="font-mono text-xs uppercase tracking-[3px] text-[var(--gold)] font-bold block mb-2">
                Operational Base · Physical &amp; Remote Presence
              </span>
              <h2 className="font-syne text-3xl sm:text-5xl font-extrabold uppercase text-white leading-tight mb-3">
                Practice Location &amp; <br />
                <span className="text-[var(--gold)]">Geographic Footprint</span>
              </h2>
              <p className="font-sans text-xs sm:text-sm text-white/70 font-light max-w-xl mx-auto">
                Anchored along the <strong className="text-white font-semibold">Ogun — Lagos Corridor</strong> with coordinated project delivery across Nigeria and international diaspora markets.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 font-mono text-xs text-[var(--gold)] pt-3">
                <span>● Physical Consultations</span>
                <span>● Site Dimension Verifications</span>
                <span>● Remote Diaspora Delivery</span>
              </div>
            </div>

            <div className="w-full">
              <LocationMap />
            </div>
          </div>
        </section>

        {/* 11. Dual Conversion Final CTA */}
        <FinalCTASection />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
