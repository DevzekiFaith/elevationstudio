"use client";

import Link from "next/link";

export function Footer() {
  return (
    <footer className="footer relative z-10 bg-[#040406] text-white w-full border-t border-white/5">
      <div className="w-full max-w-[1560px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14 xl:px-18 2xl:px-22 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10">
        {/* Brand Info (5 cols) */}
        <div className="md:col-span-5 space-y-4">
          <Link href="/" className="inline-block">
            <span className="font-bebas text-2xl tracking-[3px] text-white">
              ELEVATION <span className="text-[var(--gold)]">STUDIO</span>
            </span>
          </Link>
          <p className="font-sans text-xs sm:text-sm text-white/70 leading-relaxed font-light max-w-sm">
            Architectural, spatial design and development consultancy serving private clients, property developers, commercial organisations, and institutions across Nigeria and the diaspora.
          </p>
          <p className="font-mono text-[11px] text-[var(--gold)]/90 tracking-wide">
            Operating under Zhu Cheng Group
          </p>

          <div className="pt-1">
            <a
              href="https://www.homecare.com.ng"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-none bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-xs font-mono text-white/80 hover:text-[var(--gold)] transition-colors"
            >
              <span>✦ HomeCare Smart Living Partner:</span>
              <span className="underline">www.homecare.com.ng ↗</span>
            </a>
          </div>
        </div>

        {/* Navigation Links (3 cols) */}
        <div className="md:col-span-3 space-y-2 font-mono text-xs">
          <span className="font-syne text-xs uppercase tracking-widest text-white/40 font-bold block mb-3">
            Consultancy
          </span>
          <ul className="space-y-2 text-white/70">
            <li>
              <Link href="/about" className="hover:text-[var(--gold)] transition-colors">
                About Elevation Studio
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-[var(--gold)] transition-colors">
                Services &amp; Capabilities
              </Link>
            </li>
            <li>
              <Link href="/residential" className="hover:text-[var(--gold)] transition-colors">
                Residential Solutions (B2C)
              </Link>
            </li>
            <li>
              <Link href="/corporate" className="hover:text-[var(--gold)] transition-colors">
                Corporate &amp; Institutional (B2B)
              </Link>
            </li>
            <li>
              <Link href="/renders" className="hover:text-[var(--gold)] transition-colors">
                Projects / Portfolio
              </Link>
            </li>
            <li>
              <Link href="/process" className="hover:text-[var(--gold)] transition-colors">
                Our Process
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[var(--gold)] transition-colors">
                Contact &amp; Enquiries
              </Link>
            </li>
          </ul>
        </div>

        {/* Direct Channels (4 cols) */}
        <div className="md:col-span-4 space-y-3 font-mono text-xs text-white/70">
          <span className="font-syne text-xs uppercase tracking-widest text-white/40 font-bold block mb-3">
            Direct Channels
          </span>
          <div>
            <span className="text-white/40 block text-[10px] uppercase">Email Enquiries</span>
            <a
              href="mailto:elevationstudios01@gmail.com"
              className="text-white hover:text-[var(--gold)] transition-colors"
            >
              elevationstudios01@gmail.com
            </a>
          </div>
          <div>
            <span className="text-white/40 block text-[10px] uppercase">Telephone / WhatsApp</span>
            <a
              href="https://wa.me/2349119059859"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--gold)] hover:underline"
            >
              +234 911 905 9859
            </a>
          </div>
          <div>
            <span className="text-white/40 block text-[10px] uppercase">Practice Base</span>
            <span className="text-white">Ogun — Lagos Corridor · Nigeria &amp; Diaspora</span>
          </div>
          <div className="pt-2 flex flex-wrap gap-3">
            <Link
              href="/contact?type=residential"
              className="text-[10px] uppercase tracking-wider text-[var(--gold)] hover:underline"
            >
              Residential Consultation →
            </Link>
            <Link
              href="/contact?type=corporate"
              className="text-[10px] uppercase tracking-wider text-white/80 hover:text-[var(--gold)] hover:underline"
            >
              Corporate Proposal →
            </Link>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-white/5 py-5 px-4 sm:px-6 md:px-10 lg:px-14 xl:px-18 2xl:px-22 text-center sm:flex sm:justify-between sm:items-center max-w-[1560px] mx-auto font-mono text-[11px] text-white/45">
        <div>© 2026 Elevation Studio · All Rights Reserved</div>
        <div className="mt-2 sm:mt-0">
          Operating under <span className="text-[var(--gold)] font-semibold">Zhu Cheng Group</span>
        </div>
      </div>
    </footer>
  );
}
