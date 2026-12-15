"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import { Magnetic } from "@/components/Magnetic";
import { useCurrency, PRICING_DISCLAIMER } from "@/components/CurrencyContext";
import { useCart } from "@/components/cart/CartContext";
import { CartTrolleyIcon } from "@/components/cart/CartTrolleyIcon";

interface ScopeOption {
  id: string;
  segment: "B2C" | "B2B";
  name: string;
  subtitle: string;
  priceNgn: number;
  priceUsd: number;
  contactHref: string;
}

const SCOPE_OPTIONS: ScopeOption[] = [
  {
    id: "res-concept",
    segment: "B2C",
    name: "Concept & Space Planning",
    subtitle: "Floor layout, zoning & façade concept",
    priceNgn: 750_000,
    priceUsd: 500,
    contactHref: "/contact?type=residential&package=res-concept",
  },
  {
    id: "res-arch",
    segment: "B2C",
    name: "Residential Architecture",
    subtitle: "Private residences, elevations & 3D renders",
    priceNgn: 1_500_000,
    priceUsd: 1_000,
    contactHref: "/contact?type=residential&package=res-arch",
  },
  {
    id: "res-master",
    segment: "B2C",
    name: "Residential Masterplan",
    subtitle: "Multi-building compounds & residential estates",
    priceNgn: 4_500_000,
    priceUsd: 3_000,
    contactHref: "/contact?type=residential&package=res-master",
  },
  {
    id: "res-luxury",
    segment: "B2C",
    name: "Luxury Residential Projects",
    subtitle: "Signature villas & bespoke spatial design",
    priceNgn: 0,
    priceUsd: 0,
    contactHref: "/contact?type=residential&package=res-luxury",
  },
  {
    id: "corp-foundation",
    segment: "B2B",
    name: "Foundation (Corporate)",
    subtitle: "Brand identity & positioning system",
    priceNgn: 750_000,
    priceUsd: 500,
    contactHref: "/contact?type=corporate&package=1",
  },
  {
    id: "corp-structure",
    segment: "B2B",
    name: "Structure (Corporate)",
    subtitle: "Brand identity + custom digital platform",
    priceNgn: 2_000_000,
    priceUsd: 1_330,
    contactHref: "/contact?type=corporate&package=2",
  },
  {
    id: "corp-elevation",
    segment: "B2B",
    name: "Elevation (Corporate)",
    subtitle: "Brand + digital + spatial design & 3D visuals",
    priceNgn: 6_000_000,
    priceUsd: 4_000,
    contactHref: "/contact?type=corporate&package=3",
  },
  {
    id: "corp-master",
    segment: "B2B",
    name: "Master Plan (Corporate)",
    subtitle: "Architecture + digital + governance + training",
    priceNgn: 18_000_000,
    priceUsd: 12_000,
    contactHref: "/contact?type=corporate&package=4",
  },
];

interface AddOn {
  id: string;
  name: string;
  category: "Digital" | "Branding" | "3D Visualization";
  desc: string;
}

const ADD_ONS: AddOn[] = [
  {
    id: "web-dev",
    name: "Digital Platforms & Portals",
    category: "Digital",
    desc: "Custom-engineered corporate portals, development showcase sites, and client enquiry systems.",
  },
  {
    id: "3d-walkthrough",
    name: "3D Visualization & Walkthroughs",
    category: "3D Visualization",
    desc: "Photorealistic 3D architectural renders and walkthrough visualisations for approvals and off-plan sales.",
  },
  {
    id: "branding",
    name: "Brand Systems & Workforce Training",
    category: "Branding",
    desc: "Institutional identity guidelines, architectural signage systems, and corporate training alignment.",
  },
];

export function BuildYourProject() {
  const { formatAmount } = useCurrency();
  const {
    items: cartItems,
    toggleAddOn: cartToggleAddOn,
    setPrimaryArchitectureTypology,
    removePrimaryArchitecture,
    openCart,
    itemCount,
  } = useCart();

  const [segmentFilter, setSegmentFilter] = useState<"B2C" | "B2B">("B2C");
  const [notification, setNotification] = useState<string | null>(null);

  const selectedOption =
    SCOPE_OPTIONS.find((t) =>
      cartItems.some((i) => i.isPrimary && i.typology === t.name)
    ) || null;

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification((curr) => (curr === msg ? null : curr));
    }, 2800);
  };

  const handleSelectOption = (opt: ScopeOption) => {
    if (selectedOption?.id === opt.id) {
      removePrimaryArchitecture();
      showNotification(`Removed "${opt.name}" from scope`);
    } else {
      setPrimaryArchitectureTypology(opt.name, opt.priceNgn, opt.priceUsd, [opt.subtitle]);
      showNotification(`✓ Selected "${opt.name}"`);
    }
  };

  const isAddOnInCart = (id: string) => cartItems.some((i) => i.id === id);

  const handleToggleAddOn = (addon: AddOn) => {
    const isAdding = !isAddOnInCart(addon.id);
    cartToggleAddOn({
      id: addon.id,
      title: addon.name,
      category: addon.category,
      priceNgn: 0,
      priceUsd: 0,
      deliverables: [addon.desc],
    });
    showNotification(
      isAdding ? `✓ Added "${addon.name}" to scope` : `Removed "${addon.name}" from scope`
    );
  };

  const selectedAddOns = ADD_ONS.filter((a) => isAddOnInCart(a.id));
  const totalServicesCount = (selectedOption ? 1 : 0) + selectedAddOns.length;

  const formatOptionPrice = (opt: ScopeOption) => {
    if (opt.priceNgn <= 0) return "Custom Quotation";
    return `Starting from ${formatAmount(opt.priceNgn)}`;
  };

  const whatsappMessage =
    totalServicesCount > 0
      ? `Hello Elevation Studio! I configured a project scope on your website:
${
  selectedOption
    ? `- Primary Engagement (${selectedOption.segment}): ${selectedOption.name} — ${formatOptionPrice(selectedOption)}`
    : "- Primary Engagement: To be scoped"
}
- Additional Capabilities: ${
          selectedAddOns.length > 0
            ? selectedAddOns.map((a) => a.name).join(", ")
            : "None"
        }

Pricing Note: ${PRICING_DISCLAIMER}

Please share consultation availability and a tailored proposal.`
      : `Hello Elevation Studio! I would like to discuss a project proposal with your team.`;

  const whatsappUrl = `https://wa.me/2349119059859?text=${encodeURIComponent(whatsappMessage)}`;
  const visibleOptions = SCOPE_OPTIONS.filter((o) => o.segment === segmentFilter);

  return (
    <section
      id="build-project"
      className="py-16 sm:py-24 md:py-28 px-4 sm:px-6 md:px-10 lg:px-14 xl:px-18 2xl:px-22 bg-[#060608] text-white relative overflow-hidden w-full"
    >
      <div className="ambient-orb ambient-orb-gold w-[600px] h-[600px] -top-32 -left-32 opacity-15 pointer-events-none" />

      <div className="w-full max-w-[1560px] mx-auto relative z-10">
        <div className="w-full max-w-2xl mx-auto mb-10 sm:mb-14 flex flex-col items-center justify-center text-center">
          <Reveal direction="down" delay={0.1} className="w-full flex justify-center text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-none bg-white/[0.03] font-mono text-[10px] uppercase tracking-widest text-white/70 font-semibold mb-3 mx-auto">
              <span>✦</span> Scope &amp; Proposal Configurator
            </div>
          </Reveal>
          <Reveal direction="up" delay={0.2} className="w-full flex justify-center text-center">
            <h2 className="font-syne text-2xl sm:text-4xl md:text-5xl font-black uppercase text-white leading-tight text-center mx-auto w-full">
              Configure Your <span className="text-[var(--gold)]">Engagement Scope</span>
            </h2>
          </Reveal>
          <Reveal direction="up" delay={0.3} className="w-full flex justify-center text-center">
            <p className="font-sans text-xs sm:text-sm text-white/60 font-light mt-2 max-w-lg mx-auto text-center w-full">
              Select your client pathway and starting tier, include complementary disciplines, and submit a consultation or proposal request.
            </p>
          </Reveal>
        </div>

        <div className="rounded-none bg-[#0a0a0f] border border-white/[0.06] p-4 sm:p-7 md:p-10 lg:p-12 shadow-[0_25px_80px_rgba(0,0,0,0.95)] w-full">
          {/* Pathway Switcher */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-white/[0.06]">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSegmentFilter("B2C")}
                className={`w-full sm:w-auto px-4 sm:px-5 py-2.5 font-mono text-[11px] uppercase tracking-wider transition-all cursor-pointer ${
                  segmentFilter === "B2C"
                    ? "bg-[var(--gold)] text-black font-bold"
                    : "bg-white/[0.04] text-white/70 hover:text-white"
                }`}
              >
                Residential &amp; Private (B2C)
              </button>
              <button
                type="button"
                onClick={() => setSegmentFilter("B2B")}
                className={`w-full sm:w-auto px-4 sm:px-5 py-2.5 font-mono text-[11px] uppercase tracking-wider transition-all cursor-pointer ${
                  segmentFilter === "B2B"
                    ? "bg-[var(--gold)] text-black font-bold"
                    : "bg-white/[0.04] text-white/70 hover:text-white"
                }`}
              >
                Corporate &amp; Institutional (B2B)
              </button>
            </div>

            <button
              type="button"
              onClick={openCart}
              className="font-mono text-[11px] text-[var(--gold)] hover:text-white flex items-center gap-1.5 cursor-pointer transition-colors self-start sm:self-auto"
            >
              <CartTrolleyIcon className="w-3.5 h-3.5 text-emerald-400" />
              <span>View Scope Cart ({itemCount})</span>
              <span>↗</span>
            </button>
          </div>

          {/* 01. Primary Engagement Selection */}
          <div className="w-full mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--gold)] font-bold">
                01 · Select Engagement Tier ({segmentFilter === "B2C" ? "Residential" : "Corporate & Institutional"})
              </span>
              <span className="font-mono text-[10px] text-white/50 uppercase">
                All displayed figures are starting prices
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 w-full">
              {visibleOptions.map((opt) => {
                const isSelected = selectedOption?.id === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectOption(opt)}
                    className={`p-5 rounded-none text-left transition-all duration-200 cursor-pointer flex flex-col justify-between gap-4 border ${
                      isSelected
                        ? "bg-[var(--gold)] text-black border-[var(--gold)] shadow-[0_10px_30px_rgba(212,168,67,0.25)]"
                        : "bg-white/[0.02] hover:bg-white/[0.05] text-white border-white/[0.06]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span
                          className={`font-mono text-[10px] uppercase tracking-wider font-bold ${
                            isSelected ? "text-black/70" : "text-[var(--gold)]"
                          }`}
                        >
                          {opt.segment}
                        </span>
                        <span className="font-mono text-xs font-bold">
                          {isSelected ? "✓ Selected" : "+ Select"}
                        </span>
                      </div>
                      <h3 className="font-syne text-base font-bold uppercase leading-snug mb-1">
                        {opt.name}
                      </h3>
                      <p
                        className={`font-sans text-xs leading-relaxed ${
                          isSelected ? "text-black/80" : "text-white/60"
                        }`}
                      >
                        {opt.subtitle}
                      </p>
                    </div>

                    <div
                      className={`font-mono text-xs font-bold pt-2 border-t ${
                        isSelected
                          ? "border-black/15 text-black"
                          : "border-white/[0.06] text-[var(--gold)]"
                      }`}
                    >
                      {formatOptionPrice(opt)}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 02. Complementary Capabilities */}
          <div className="w-full pt-6 border-t border-white/[0.06]">
            <div className="mb-4">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--gold)] font-bold">
                02 · Complementary Disciplines (Quoted Upon Brief)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4 w-full">
              {ADD_ONS.map((addon) => {
                const isAdded = isAddOnInCart(addon.id);
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => handleToggleAddOn(addon)}
                    className={`p-4 sm:p-5 rounded-none text-left transition-all duration-300 cursor-pointer flex flex-col justify-between w-full border ${
                      isAdded
                        ? "bg-emerald-500/[0.08] border-emerald-500/40"
                        : "bg-white/[0.02] hover:bg-white/[0.05] border-white/[0.06]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-[9px] uppercase tracking-wider text-white/55 px-2 py-0.5 bg-white/[0.04]">
                          {addon.category}
                        </span>
                        <span className="font-mono text-[10px] font-bold text-[var(--gold)]">
                          Custom Proposal
                        </span>
                      </div>
                      <h4 className="font-syne text-sm sm:text-base font-bold text-white mb-1.5 leading-snug">
                        {addon.name}
                      </h4>
                      <p className="font-sans text-[11px] text-white/60 leading-relaxed font-light mb-4">
                        {addon.desc}
                      </p>
                    </div>
                    <span
                      className={`w-full py-2.5 px-3 font-mono text-[10px] uppercase tracking-wider text-center block ${
                        isAdded
                          ? "bg-emerald-500 text-black font-bold"
                          : "bg-white/[0.04] text-white/75"
                      }`}
                    >
                      {isAdded ? "✓ Included in Scope" : "+ Include in Scope"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 03. Summary & Consultation Pathway */}
          <div className="mt-8 sm:mt-10 p-5 sm:p-7 rounded-none bg-black/80 border border-white/[0.06] flex flex-col lg:flex-row lg:items-center justify-between gap-6 w-full">
            <div className="space-y-2 max-w-2xl">
              <div className="font-mono text-[10px] uppercase tracking-widest text-[var(--gold)] font-bold">
                Scope Summary ({totalServicesCount} Item{totalServicesCount === 1 ? "" : "s"})
              </div>
              {selectedOption ? (
                <div className="font-syne text-base sm:text-lg font-bold text-white">
                  {selectedOption.name}{" "}
                  <span className="text-[var(--gold)] font-mono text-sm ml-2">
                    ({formatOptionPrice(selectedOption)})
                  </span>
                </div>
              ) : (
                <div className="font-sans text-xs sm:text-sm text-white/60">
                  Select a residential or corporate engagement tier above to preview starting pricing.
                </div>
              )}
              <p className="font-sans text-[11px] text-white/55 italic leading-relaxed">
                &ldquo;{PRICING_DISCLAIMER}&rdquo;
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <Magnetic strength={0.2}>
                <Link
                  href={
                    selectedOption
                      ? selectedOption.contactHref
                      : segmentFilter === "B2C"
                        ? "/contact?type=residential"
                        : "/contact?type=corporate"
                  }
                  className="w-full sm:w-auto px-7 py-4 rounded-none bg-[var(--gold)] hover:bg-[#e0b753] text-black font-syne font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
                >
                  <span>
                    {segmentFilter === "B2C"
                      ? "Request Residential Consultation"
                      : "Request Corporate Proposal"}
                  </span>
                  <span>→</span>
                </Link>
              </Magnetic>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-4 rounded-none bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-white font-mono text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2"
              >
                <span>WhatsApp Desk</span>
                <span>↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-6 right-6 z-[150] flex items-center gap-2.5 px-4 py-2.5 rounded-none bg-[#09150f]/95 border border-emerald-500/40 text-emerald-400 font-mono text-xs shadow-[0_10px_35px_rgba(16,185,129,0.35)] backdrop-blur-md pointer-events-none"
          >
            <CartTrolleyIcon className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="font-semibold">{notification}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
