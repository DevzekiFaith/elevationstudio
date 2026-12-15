import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { StudioProcess } from "@/components/redesign/StudioProcess";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const DOMAIN = "https://www.elevationstudiong.com.ng";

export const metadata: Metadata = {
  title: "Our 5-Stage Architectural & Development Process",
  description:
    "How Elevation Studio delivers architectural design, engineering coordination, 3D visualization, and remote project execution for local and global clients.",
  alternates: {
    canonical: `${DOMAIN}/process`,
  },
  openGraph: {
    title: "Our Process | Elevation Studio",
    description:
      "Five structured delivery stages from discovery and brief alignment to 3D visualization and technical documentation.",
    url: `${DOMAIN}/process`,
  },
};

export default function ProcessPage() {
  return (
    <div className="min-h-screen w-full bg-[#060608] text-[#f4f0e8] flex flex-col">
      <Nav />

      <main className="flex-grow pt-28 sm:pt-36">
        <section className="px-4 sm:px-6 md:px-10 lg:px-14 xl:px-18 2xl:px-22 pb-12">
          <div className="w-full max-w-[1560px] mx-auto space-y-5">
            <span className="font-mono text-xs uppercase tracking-[3px] text-[var(--gold)] font-bold block">
              Structured Delivery Methodology
            </span>
            <h1 className="font-syne text-[30px] min-[380px]:text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black uppercase leading-[0.98] text-white max-w-4xl break-words">
              From Brief to <span className="text-[var(--gold)]">Verified Execution</span>
            </h1>
            <p className="font-sans text-sm sm:text-base md:text-lg text-white/75 font-light leading-relaxed max-w-2xl">
              Every residential and corporate engagement follows transparent milestones, coordinated multidisciplinary review gates, and accountable documentation delivery.
            </p>
          </div>
        </section>

        <StudioProcess />

        <section className="py-16 px-4 sm:px-6 md:px-10 lg:px-14 xl:px-18 2xl:px-22 bg-[#060608]">
          <div className="w-full max-w-[1560px] mx-auto p-8 sm:p-12 bg-[#0b0c12] border border-white/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-syne text-2xl sm:text-3xl font-extrabold uppercase text-white">
                Ready to Initiate Stage 01?
              </h2>
              <p className="font-sans text-sm text-white/70 font-light">
                Choose the enquiry pathway that matches your project requirements.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/contact?type=residential"
                className="px-6 py-3.5 bg-[var(--gold)] text-black font-syne font-bold text-xs uppercase tracking-wider text-center"
              >
                Residential Consultation →
              </Link>
              <Link
                href="/contact?type=corporate"
                className="px-6 py-3.5 bg-white text-black font-syne font-bold text-xs uppercase tracking-wider text-center"
              >
                Corporate Proposal →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
