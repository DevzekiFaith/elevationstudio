"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Magnetic } from "@/components/Magnetic";
import { CurrencyToggle } from "@/components/CurrencyToggle";
import { useCart } from "@/components/cart/CartContext";
import { CartTrolleyIcon } from "@/components/cart/CartTrolleyIcon";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Residential", href: "/residential" },
  { label: "Corporate", href: "/corporate" },
  { label: "Portfolio", href: "/renders" },
  { label: "Process", href: "/process" },
  { label: "Contact", href: "/contact" },
];

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const { openCart, itemCount } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-[100] px-3.5 sm:px-6 lg:px-6 xl:px-10 py-3.5 sm:py-4 pointer-events-none"
      >
        <div
          className={`
            w-full max-w-[1560px] mx-auto pointer-events-auto
            grid grid-cols-[auto_1fr_auto] items-center gap-2 lg:gap-3
            px-3.5 sm:px-5 lg:px-5 xl:px-8 py-2.5 sm:py-3 lg:py-3.5
            rounded-none transition-all duration-500 border border-white/[0.06]
            ${
              scrolled || mobileMenuOpen
                ? "bg-[#09090d]/95 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
                : "bg-[#060608]/85 backdrop-blur-md shadow-lg"
            }
          `}
        >
          {/* Brand Mark */}
          <Link
            href="/"
            className="flex items-center gap-2 group shrink-0"
            onClick={() => setMobileMenuOpen(false)}
          >
            <span className="w-2.5 h-2.5 rounded-[2px] bg-[var(--gold)] group-hover:scale-125 transition-transform duration-300" />
            <span className="font-bebas text-base sm:text-xl lg:text-2xl tracking-[2px] sm:tracking-[2.5px] text-white leading-none">
              ELEVATION <span className="text-[var(--gold)]">STUDIO</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden xl:flex items-center justify-center">
            <ul
              className="relative flex items-center gap-0.5 p-1 bg-white/[0.03] rounded-none"
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {NAV_ITEMS.map((item, idx) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href} className="relative">
                    <Link
                      href={item.href}
                      className="relative z-10 block px-2.5 py-1.5 font-mono text-[10px] font-medium tracking-widest uppercase transition-colors duration-300 whitespace-nowrap"
                      style={{
                        color: active
                          ? "var(--gold)"
                          : hoveredIndex === idx
                            ? "var(--white)"
                            : "var(--white-dim)",
                      }}
                      onMouseEnter={() => setHoveredIndex(idx)}
                    >
                      {item.label}
                    </Link>

                    <AnimatePresence>
                      {hoveredIndex === idx && (
                        <motion.span
                          layoutId="nav-hover-pill"
                          className="absolute inset-0 bg-white/5 rounded-none z-0"
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Tablet Condensed Navigation (lg to xl) */}
          <nav aria-label="Tablet Navigation" className="hidden lg:flex xl:hidden items-center justify-center">
            <ul className="flex items-center gap-1 p-1 bg-white/[0.03]">
              {NAV_ITEMS.filter((i) => i.href !== "/").map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`block px-2 py-1.5 font-mono text-[9.5px] tracking-wider uppercase transition-colors whitespace-nowrap ${
                      isActive(item.href) ? "text-[var(--gold)]" : "text-white/70 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2 sm:gap-2.5 shrink-0">
            <div className="hidden sm:block">
              <CurrencyToggle />
            </div>

            {itemCount > 0 && (
              <Magnetic strength={0.15}>
                <button
                  type="button"
                  onClick={openCart}
                  className="px-3 py-1.5 bg-white/[0.04] hover:bg-[var(--gold)] text-white hover:text-black rounded-none font-mono text-[10px] tracking-wider transition-all duration-300 flex items-center gap-1.5 cursor-pointer group"
                  title="Open Selected Scope"
                >
                  <CartTrolleyIcon className="w-3.5 h-3.5 text-emerald-400 group-hover:text-black transition-colors" />
                  <span className="w-4 h-4 bg-emerald-500 text-black font-black text-[10px] flex items-center justify-center">
                    {itemCount}
                  </span>
                </button>
              </Magnetic>
            )}

            <div className="hidden lg:flex items-center">
              <Magnetic strength={0.2}>
                <Link
                  href="/contact"
                  className="px-3.5 xl:px-4 py-2 bg-[var(--gold)] hover:bg-[var(--gold-bright)] text-[#060606] font-mono text-[10px] font-bold uppercase tracking-wider rounded-none transition-all duration-300 whitespace-nowrap"
                >
                  <span className="xl:hidden">Enquire →</span>
                  <span className="hidden xl:inline">Start Consultation →</span>
                </Link>
              </Magnetic>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden flex items-center justify-center p-2 sm:p-2.5 rounded-full bg-white/[0.04] border border-white/10 text-white hover:text-[var(--gold)] transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              <div className="w-4 sm:w-5 h-3.5 sm:h-4 relative flex flex-col justify-between items-center">
                <span className={`w-4 sm:w-5 h-[1.5px] bg-current rounded-full transition-transform duration-300 ${mobileMenuOpen ? "rotate-45 translate-y-[6px] sm:translate-y-[7px]" : ""}`} />
                <span className={`w-3 sm:w-4 h-[1.5px] bg-current rounded-full transition-opacity duration-300 ${mobileMenuOpen ? "opacity-0" : ""}`} />
                <span className={`w-4 sm:w-5 h-[1.5px] bg-current rounded-full transition-transform duration-300 ${mobileMenuOpen ? "-rotate-45 -translate-y-[6px] sm:-translate-y-[7px]" : ""}`} />
              </div>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[99] lg:hidden bg-[#060609]/98 backdrop-blur-2xl flex flex-col justify-between overflow-y-auto"
            style={{ paddingTop: "84px" }}
          >
            <div className="flex-1 flex flex-col items-center justify-center px-6 py-6">
              <span className="font-mono text-[10px] tracking-[4px] text-[var(--gold)] uppercase mb-5 opacity-80">
                ELEVATION STUDIO · ZHU CHENG GROUP
              </span>
              <ul className="flex flex-col items-center gap-2 sm:gap-3 w-full max-w-md">
                {NAV_ITEMS.map((item, index) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.04, duration: 0.3 }}
                    className="w-full text-center"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`font-bebas block py-1.5 text-2xl sm:text-3xl transition-colors tracking-widest ${
                        isActive(item.href)
                          ? "text-[var(--gold)]"
                          : "text-white hover:text-[var(--gold)]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="shrink-0 px-6 sm:px-10 pb-8 pt-5 border-t border-white/5 bg-[#08080c]/70">
              <div className="max-w-md mx-auto flex flex-col gap-3">
                <div className="flex items-center justify-between px-2 pb-2 border-b border-white/10">
                  <span className="font-mono text-[10px] tracking-widest text-white/50 uppercase">
                    Currency
                  </span>
                  <CurrencyToggle />
                </div>

                <Link
                  href="/contact?type=residential"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3.5 bg-[var(--gold)] text-black font-syne font-bold text-xs uppercase tracking-wider text-center transition-all"
                >
                  Residential Design Consultation →
                </Link>

                <Link
                  href="/contact?type=corporate"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-3 bg-white/5 hover:bg-white/10 text-white font-mono text-xs tracking-wider uppercase border border-white/10 text-center transition-all"
                >
                  Corporate Project Proposal →
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
