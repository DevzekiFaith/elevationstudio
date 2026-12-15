import type { Metadata } from "next";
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

const DOMAIN = "https://www.elevationstudiong.com.ng";

export const metadata: Metadata = {
  title:
    "Elevation Studio — Architectural Design, Spatial Planning & 3D Visualization | Nigeria, UK, Dubai, USA & Europe",
  description:
    "Premier architectural, spatial design and development consultancy under Zhu Cheng Group. Serving private clients, diaspora investors, developers, and institutions across Nigeria, the UK, Dubai (UAE), the USA, and Europe.",
  alternates: {
    canonical: DOMAIN,
  },
};

const GLOBAL_REGIONS = [
  {
    region: "Nigeria",
    hubs: "Lagos · Ogun Corridor · Abuja · Port Harcourt",
    focus: "Residential architecture, commercial complexes, compound masterplans & site coordination.",
  },
  {
    region: "United Kingdom & Europe",
    hubs: "London · Manchester · Continental Europe",
    focus: "Remote diaspora architectural projects, 3D visualization outsourcing & digital platforms.",
  },
  {
    region: "Dubai & UAE",
    hubs: "Dubai · Abu Dhabi · GCC Corridor",
    focus: "Photorealistic 3D visualization, luxury villa spatial design & investor presentation suites.",
  },
  {
    region: "United States & North America",
    hubs: "Houston · Atlanta · New York · Toronto",
    focus: "Diaspora residential builds in Nigeria, multi-unit planning & architectural documentation.",
  },
];

const HOME_FAQS = [
  {
    q: "Does Elevation Studio serve diaspora and international clients in the UK, Dubai, USA, and Europe?",
    a: "Yes. While anchored along the Ogun–Lagos corridor in Nigeria, Elevation Studio delivers remote architectural design, spatial planning, 3D visualization, and digital platforms for diaspora clients and international developers in the UK, Dubai (UAE), the USA, Europe, and Canada.",
  },
  {
    q: "What are your starting fees for residential and corporate projects?",
    a: "Residential services start at ₦750,000 for Concept & Space Planning, ₦1,500,000 for Residential Architecture, ₦4,500,000 for Residential Masterplan, and Custom Quotation for Luxury Residential Projects. Corporate packages start at ₦750,000 (Foundation), ₦2,000,000 (Structure), ₦6,000,000 (Elevation), and ₦18,000,000 (Master Plan). Project fees are determined by project scope, scale, technical requirements, deliverables and engagement complexity.",
  },
  {
    q: "Which disciplines does Elevation Studio cover?",
    a: "We provide architectural design and development, spatial planning and design, engineering coordination, 3D visualization, commercial and residential development planning, branding and digital platforms, and workforce and corporate training under Zhu Cheng Group.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HOME_FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-[#060608] text-[#f4f0e8] relative selection:bg-[var(--gold)] selection:text-black overflow-x-hidden flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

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

        {/* 10. Practice Location, Global Reach & International FAQ */}
        <section
          id="location"
          className="py-16 sm:py-24 md:py-28 px-4 sm:px-6 md:px-10 lg:px-14 xl:px-18 2xl:px-22 bg-gradient-to-b from-[#060608] via-[#08090e] to-[#060608] relative w-full overflow-hidden"
        >
          <div className="ambient-orb ambient-orb-gold w-[550px] h-[550px] -top-32 -left-20 opacity-15 pointer-events-none" />
          <div className="w-full max-w-[1560px] mx-auto flex flex-col items-center relative z-10">
            <div className="w-full text-center max-w-3xl mx-auto mb-12 pb-4">
              <span className="font-mono text-xs uppercase tracking-[3px] text-[var(--gold)] font-bold block mb-2">
                Nigeria · Diaspora · UK · Dubai · USA · Europe
              </span>
              <h2 className="font-syne text-2xl sm:text-4xl md:text-5xl font-extrabold uppercase text-white leading-tight mb-3">
                Practice Location &amp; <br />
                <span className="text-[var(--gold)]">Global Delivery Footprint</span>
              </h2>
              <p className="font-sans text-xs sm:text-sm text-white/70 font-light max-w-2xl mx-auto leading-relaxed">
                Anchored along the <strong className="text-white font-semibold">Ogun — Lagos Corridor</strong> with coordinated architectural design, 3D visualization, and remote consultancy across Nigeria, the Nigerian diaspora, the UK, Dubai (UAE), the USA, and Europe.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 font-mono text-xs text-[var(--gold)] pt-3">
                <span>● Physical Consultations</span>
                <span>● Site Dimension Verifications</span>
                <span>● Global Remote Delivery</span>
              </div>
            </div>

            {/* Global Regions Grid */}
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
              {GLOBAL_REGIONS.map((item) => (
                <div
                  key={item.region}
                  className="p-5 bg-[#0b0c12] border border-white/[0.07] text-left space-y-2"
                >
                  <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--gold)] font-bold">
                    {item.hubs}
                  </div>
                  <h3 className="font-syne text-base font-bold uppercase text-white">
                    {item.region}
                  </h3>
                  <p className="font-sans text-xs text-white/65 font-light leading-relaxed">
                    {item.focus}
                  </p>
                </div>
              ))}
            </div>

            <div className="w-full mb-14">
              <LocationMap />
            </div>

            {/* International & Diaspora FAQ */}
            <div className="w-full max-w-4xl mx-auto pt-8 border-t border-white/[0.06]">
              <h3 className="font-syne text-xl sm:text-2xl font-bold uppercase text-white text-center mb-6">
                Frequently Asked <span className="text-[var(--gold)]">Questions</span>
              </h3>
              <div className="space-y-4">
                {HOME_FAQS.map((item) => (
                  <div
                    key={item.q}
                    className="p-5 sm:p-6 bg-[#0b0c12] border border-white/[0.06] text-left space-y-2"
                  >
                    <h4 className="font-syne text-sm sm:text-base font-bold text-white">
                      {item.q}
                    </h4>
                    <p className="font-sans text-xs sm:text-sm text-white/70 font-light leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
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
