import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { StudioIntro } from "@/components/redesign/StudioIntro";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const DOMAIN = "https://www.elevationstudiong.com.ng";

export const metadata: Metadata = {
  title: "About Elevation Studio | Architecture & Spatial Design Consultancy",
  description:
    "Elevation Studio is an architectural, spatial design and development consultancy operating under Zhu Cheng Group across Nigeria, the diaspora, the UK, Dubai (UAE), the USA, and Europe.",
  alternates: {
    canonical: `${DOMAIN}/about`,
  },
  openGraph: {
    title: "About Elevation Studio | Zhu Cheng Group",
    description:
      "Multidisciplinary architectural, spatial design and development consultancy serving Nigeria, diaspora, UK, Dubai, USA, and Europe.",
    url: `${DOMAIN}/about`,
  },
};

const PRACTICE_PILLARS = [
  {
    code: "01",
    title: "Architectural Design & Development",
    desc: "End-to-end architectural concept formulation, façade design, working drawings, and development planning for private and institutional sites.",
  },
  {
    code: "02",
    title: "Spatial Planning & Engineering Coordination",
    desc: "Functional space planning paired with coordinated structural and MEP engineering alignment prior to site construction.",
  },
  {
    code: "03",
    title: "3D Visualization & Digital Platforms",
    desc: "Photorealistic architectural visualization, walkthroughs, institutional branding, and custom digital platforms.",
  },
  {
    code: "04",
    title: "Workforce & Corporate Training",
    desc: "Structured corporate capability development and team alignment programmes built for hospitality, real estate, and institutional teams.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen w-full bg-[#060608] text-[#f4f0e8] flex flex-col">
      <Nav />

      <main className="flex-grow pt-28 sm:pt-36">
        {/* Hero */}
        <section className="px-4 sm:px-6 md:px-10 lg:px-14 xl:px-18 2xl:px-22 pb-16 sm:pb-24">
          <div className="w-full max-w-[1560px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="font-mono text-xs uppercase tracking-[3px] text-[var(--gold)] font-bold block">
                About Elevation Studio · Zhu Cheng Group
              </span>
              <h1 className="font-syne text-[30px] min-[380px]:text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black uppercase leading-[0.98] text-white break-words">
                Architectural Intelligence.{" "}
                <span className="text-[var(--gold)]">Coordinated Delivery.</span>
              </h1>
              <p className="font-sans text-sm sm:text-base md:text-lg text-white/80 font-light leading-relaxed max-w-2xl">
                Operating under <strong className="text-white font-semibold">Zhu Cheng Group</strong>, Elevation Studio is a premier architectural, spatial design and development consultancy serving private homeowners, diaspora investors, property developers, commercial organisations, and institutions.
              </p>
              <p className="font-sans text-sm sm:text-base text-white/65 font-light leading-relaxed max-w-2xl">
                Anchored along the Ogun–Lagos corridor with remote project delivery capabilities for diaspora and international clients, we combine architectural discipline, technical engineering coordination, photorealistic 3D visualization, digital platform engineering, and corporate training into one accountable practice.
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/services"
                  className="px-7 py-3.5 bg-[var(--gold)] hover:bg-[#e0b753] text-black font-syne font-bold text-xs uppercase tracking-wider transition-all"
                >
                  Explore Services →
                </Link>
                <Link
                  href="/contact"
                  className="px-7 py-3.5 bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-white font-mono text-xs uppercase tracking-wider transition-all"
                >
                  Contact Our Team
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative h-80 sm:h-[460px] overflow-hidden border border-white/10 shadow-2xl">
                <Image
                  src="/renders/corporate_lobby_corridor.jpg"
                  alt="Elevation Studio Architectural Interior Visualization"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 font-mono text-xs text-white/85">
                  <span className="text-[var(--gold)] block text-[10px] uppercase tracking-widest mb-1">
                    Corporate Structure
                  </span>
                  Elevation Studio · A Zhu Cheng Group Practice
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Pillars */}
        <StudioIntro />

        {/* Multidisciplinary Practice Breakdown */}
        <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-10 lg:px-14 xl:px-18 2xl:px-22 bg-[#060608] border-t border-white/5">
          <div className="w-full max-w-[1560px] mx-auto">
            <div className="max-w-2xl mb-12">
              <span className="font-mono text-xs uppercase tracking-[3px] text-[var(--gold)] font-bold block mb-3">
                Consultancy Scope
              </span>
              <h2 className="font-syne text-3xl sm:text-5xl font-extrabold uppercase text-white leading-tight">
                Seven Integrated <span className="text-[var(--gold)]">Expertise Areas</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PRACTICE_PILLARS.map((item) => (
                <div
                  key={item.code}
                  className="p-8 bg-[#0b0c12] border border-white/[0.08] flex flex-col justify-between gap-4"
                >
                  <div>
                    <span className="font-mono text-xs text-[var(--gold)] font-bold block mb-3">
                      {item.code} · PRACTICE AREA
                    </span>
                    <h3 className="font-syne text-xl font-bold uppercase text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="font-sans text-sm text-white/70 font-light leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
