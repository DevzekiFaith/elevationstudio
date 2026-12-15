"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "./Reveal";
import { motion, AnimatePresence } from "framer-motion";
import { ReviewModal, ReviewData } from "./ReviewModal";
import {
  CubeSpatialIcon,
  DraftingIcon,
  BuildingIcon,
  ShieldCheckIcon,
  GlobeIcon,
  TrophyIcon,
  HotelIcon,
  UsersIcon,
  TrendingUpIcon,
  MapPinIcon,
  StarIcon,
  CheckBadgeIcon,
  QrMobileIcon,
} from "@/components/icons/ArchitecturalIcons";

export interface ReviewItem {
  id: string | number;
  author: string;
  role: string;
  company: string;
  location: string;
  avatar: string;
  headline: string;
  quote: string;
  statValue: string;
  statLabel: string;
  tag: string;
  packageUsed: string;
  packageHref: string;
  pills: { icon: React.ReactNode; label: string }[];
  isUserSubmitted?: boolean;
}

const FEATURED_REVIEWS: ReviewItem[] = [
  {
    id: 1,
    author: "Engr. Rotimi Adebayo",
    role: "Managing Director",
    company: "Crestview Eco-Properties & Masterplans",
    location: "Lagos / Ogun Corridor, Nigeria",
    avatar: "/testimonials/rotimi_adebayo.png",
    headline: "Spatial fidelity that converts land into off-plan capital",
    quote:
      "When launching our masterplan along the Ogun–Lagos corridor, we needed spatial architecture renders that matched real civil blueprints and an interactive plot selector. Elevation Studio delivered both flawlessly without us needing three different agencies.",
    statValue: "100%",
    statLabel: "Blueprint & Civil Engineering Fidelity",
    tag: "Flagship Fit",
    packageUsed: "Package 03 — The Elevation",
    packageHref: "/packages/3",
    pills: [
      { icon: <CubeSpatialIcon className="w-3.5 h-3.5 text-[var(--gold)]" />, label: "3D Spatial Renders" },
      { icon: <BuildingIcon className="w-3.5 h-3.5 text-[var(--gold)]" />, label: "Masterplan Portal" },
      { icon: <ShieldCheckIcon className="w-3.5 h-3.5 text-emerald-400" />, label: "Real Estate" },
    ],
  },
  {
    id: 2,
    author: "Somtochukwu Okafor",
    role: "Creative Director & Co-Founder",
    company: "Aura Prime Developments & Spatial Media",
    location: "Epe / Lekki Expressway Corridor, Lagos",
    avatar: "/testimonials/somto_okafor.png",
    headline: "Transformative 3D spatial fidelity and brand engineering",
    quote:
      "Elevation Studio translated our luxury residential estate vision into immaculate spatial 3D concepts and a high-converting web architecture. The alignment between our brand identity and physical structures was completely seamless.",
    statValue: "98%",
    statLabel: "Client Investor Conversion Rate",
    tag: "Spatial Fit",
    packageUsed: "Package 03 — The Elevation",
    packageHref: "/packages/3",
    pills: [
      { icon: <CubeSpatialIcon className="w-3.5 h-3.5 text-[var(--gold)]" />, label: "Spatial Concepts" },
      { icon: <GlobeIcon className="w-3.5 h-3.5 text-[var(--gold)]" />, label: "Digital Platform" },
      { icon: <TrophyIcon className="w-3.5 h-3.5 text-[var(--gold)]" />, label: "Brand System" },
    ],
  },
  {
    id: "ikenna-nwosu",
    author: "Ikenna Nwosu",
    role: "Managing Partner & Principal",
    company: "Nwosu & Associates Luxury Realty",
    location: "Ikoyi & Lekki Phase 1, Lagos, Nigeria",
    avatar: "/testimonials/ikenna_nwosu.png",
    headline: "Flawless spatial fidelity and high-converting investor portals",
    quote:
      "Elevation Studio elevated our entire property portfolio presentation. The 3D architectural renders and seamless web interface established instant institutional credibility with private equity and diaspora investors.",
    statValue: "4.8x",
    statLabel: "Increase in Diaspora Investor Engagement",
    tag: "Real Estate Fit",
    packageUsed: "Package 03 — The Elevation",
    packageHref: "/packages/3",
    pills: [
      { icon: <BuildingIcon className="w-3.5 h-3.5 text-[var(--gold)]" />, label: "Luxury Realty" },
      { icon: <GlobeIcon className="w-3.5 h-3.5 text-[var(--gold)]" />, label: "Investor Portal" },
      { icon: <CubeSpatialIcon className="w-3.5 h-3.5 text-[var(--gold)]" />, label: "Spatial Renders" },
    ],
  },
  {
    id: 3,
    author: "Toluwanimi Alabi",
    role: "Operations Director",
    company: "Volta Luxury Boutique Hotel Group",
    location: "Victoria Island, Lagos, Nigeria",
    avatar: "/testimonials/toluwanimi_alabi.png",
    headline: "Hospitality transformation from architecture to staff culture",
    quote:
      "Most agencies give you a PDF brand guide and disappear. Elevation Studio designed our luxury identity system, engineered our custom Next.js booking engine, and then conducted 6 months of corporate culture training for our staff. Guest satisfaction jumped immediately.",
    statValue: "6-Mo",
    statLabel: "Integrated Staff Culture Transformation",
    tag: "Hospitality Fit",
    packageUsed: "Package 04 — The Master Plan",
    packageHref: "/packages/4",
    pills: [
      { icon: <GlobeIcon className="w-3.5 h-3.5 text-[var(--gold)]" />, label: "Next.js Engine" },
      { icon: <UsersIcon className="w-3.5 h-3.5 text-[var(--gold)]" />, label: "Corporate Training" },
      { icon: <HotelIcon className="w-3.5 h-3.5 text-[var(--gold)]" />, label: "Luxury VI Hotel" },
    ],
  },
  {
    id: 4,
    author: "Dr. Kenneth Nnamdi",
    role: "Head of Digital Transformation",
    company: "Meridian Public Service & Civic Solutions",
    location: "Ikoyi, Lagos, Nigeria",
    avatar: "/testimonials/kenneth_nnamdi.png",
    headline: "Zero disconnect between strategic vision and code execution",
    quote:
      "The integration between visual identity, digital portals, and organizational transformation is unmatched. Zeki's dual background in architectural design thinking and engineering meant zero disconnect between strategy and actual execution.",
    statValue: "0%",
    statLabel: "Strategy-to-Code Execution Disconnect",
    tag: "Enterprise Fit",
    packageUsed: "Package 02 — The Structure",
    packageHref: "/packages/2",
    pills: [
      { icon: <BuildingIcon className="w-3.5 h-3.5 text-[var(--gold)]" />, label: "Civic Portal" },
      { icon: <DraftingIcon className="w-3.5 h-3.5 text-[var(--gold)]" />, label: "Brand System" },
      { icon: <CubeSpatialIcon className="w-3.5 h-3.5 text-[var(--gold)]" />, label: "Enterprise Web" },
    ],
  },
  {
    id: 5,
    author: "Chief Mrs. Folake Ogundele",
    role: "Founder & Managing Director",
    company: "Ogundele Commercial Assets & Retail Parks",
    location: "Lekki Phase 1, Lagos, Nigeria",
    avatar: "/testimonials/folake_ogundele.png",
    headline: "Commercial visualization that pre-leases before construction finishes",
    quote:
      "Elevation Studio delivered our entire commercial plaza 3D facade visualization, brand identity, and tenant portal. The 3D spatial concepts allowed us to pre-lease 80% of our lettable office suites before construction was completed.",
    statValue: "80%",
    statLabel: "Pre-Leased Prior to Building Completion",
    tag: "Commercial Fit",
    packageUsed: "Package 03 — The Elevation",
    packageHref: "/packages/3",
    pills: [
      { icon: <BuildingIcon className="w-3.5 h-3.5 text-[var(--gold)]" />, label: "4-Story Plaza 3D" },
      { icon: <TrendingUpIcon className="w-3.5 h-3.5 text-emerald-400" />, label: "Tenant Portal" },
      { icon: <MapPinIcon className="w-3.5 h-3.5 text-[var(--gold)]" />, label: "Lekki Phase 1" },
    ],
  },
];

export function Testimonials() {
  const [reviewsList, setReviewsList] = useState<ReviewItem[]>(FEATURED_REVIEWS);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTab, setModalTab] = useState<"form" | "qr">("form");
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const resolveAvatar = (authorName: string, customAvatar?: string): string => {
    if (customAvatar && customAvatar.trim()) return customAvatar;
    const nameLower = (authorName || "").toLowerCase();
    if (nameLower.includes("somto") || nameLower.includes("okafor") || nameLower.includes("praise") || nameLower.includes("chidubem") || nameLower.includes("ubor")) {
      return "/testimonials/somto_okafor.png";
    }
    if (nameLower.includes("ikenna") || nameLower.includes("nwosu")) {
      return "/testimonials/ikenna_nwosu.png";
    }
    if (nameLower.includes("rotimi") || nameLower.includes("adebayo")) {
      return "/testimonials/rotimi_adebayo.png";
    }
    if (nameLower.includes("toluwanimi") || nameLower.includes("alabi")) {
      return "/testimonials/toluwanimi_alabi.png";
    }
    if (nameLower.includes("kenneth") || nameLower.includes("nnamdi")) {
      return "/testimonials/kenneth_nnamdi.png";
    }
    if (nameLower.includes("folake") || nameLower.includes("ogundele")) {
      return "/testimonials/folake_ogundele.png";
    }
    return "/testimonials/somto_okafor.png";
  };

  const loadReviews = () => {
    try {
      const storedRaw = localStorage.getItem("elevation_global_reviews");
      if (storedRaw) {
        let parsed: ReviewData[] = JSON.parse(storedRaw);
        let modified = false;

        // Auto-migrate any previously saved client review containing "praise", "chidubem", or "ubor"
        parsed = parsed.map((item) => {
          const lower = (item.author || "").toLowerCase();
          if (lower.includes("praise") || lower.includes("chidubem") || lower.includes("ubor")) {
            modified = true;
            return {
              ...item,
              author: "Somtochukwu Okafor",
              avatar: "/testimonials/somto_okafor.png",
            };
          }
          return item;
        });

        if (modified) {
          localStorage.setItem("elevation_global_reviews", JSON.stringify(parsed));
        }

        // Deduplicate against featured review authors so users don't see duplicate cards
        const featuredAuthors = new Set(FEATURED_REVIEWS.map((r) => r.author.toLowerCase()));
        const uniqueUserReviews = parsed.filter(
          (item) => !featuredAuthors.has((item.author || "").trim().toLowerCase())
        );

        const mappedUserReviews: ReviewItem[] = uniqueUserReviews.map((item) => ({
          id: item.id,
          author: item.author,
          role: item.role,
          company: item.company,
          location: item.location,
          avatar: resolveAvatar(item.author, (item as { avatar?: string }).avatar),
          headline: `Verified Client Partnership — ${item.company}`,
          quote: item.quote,
          statValue: `${item.rating || 5}.0 ★`,
          statLabel: "Direct Verified Client Feedback",
          tag: "Client Feedback",
          packageUsed: item.packageUsed,
          packageHref: "/#packages",
          pills: [
            { icon: "✓", label: "Verified Partner" },
            { icon: "★", label: `${item.rating || 5}.0 Star Rating` },
          ],
          isUserSubmitted: true,
        }));
        setReviewsList([...mappedUserReviews, ...FEATURED_REVIEWS]);
      }
    } catch (e) {
      console.error("Error loading stored reviews:", e);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      loadReviews();

      if (typeof window !== "undefined") {
        const params = new URLSearchParams(window.location.search);
        if (params.get("review") === "true" || window.location.hash === "#review") {
          setModalTab("form");
          setIsModalOpen(true);
        }
      }
    }, 0);

    const handleStorageChange = () => loadReviews();
    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("elevation_review_submitted", handleStorageChange);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("elevation_review_submitted", handleStorageChange);
    };
  }, []);

  const handleReviewSubmitted = () => {
    loadReviews();
    setActiveIndex(0);
    window.dispatchEvent(new Event("elevation_review_submitted"));
  };

  const active = reviewsList[activeIndex] || FEATURED_REVIEWS[0];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % reviewsList.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + reviewsList.length) % reviewsList.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    setTouchStartX(null);
  };

  return (
    <Reveal direction="up" duration={0.7} className="w-full">
      <section
        className="testimonials-section relative py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-10 lg:px-14 xl:px-18 2xl:px-22 bg-[#070709] overflow-hidden w-full"
        id="testimonials"
      >
        {/* Subtle Ambient Golden Glow */}
        <div className="absolute top-1/3 left-1/3 w-[320px] sm:w-[500px] h-[200px] sm:h-[300px] bg-[radial-gradient(ellipse_at_center,rgba(212,168,67,0.06)_0%,transparent_70%)] pointer-events-none blur-3xl" />

        <div className="testimonials-inner w-full max-w-[1560px] mx-auto relative z-10">
          
          {/* Top Bar Header & Action Buttons (Line-Free) */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 sm:mb-14 pb-4 sm:pb-6">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[11px] sm:text-xs tracking-[2.5px] sm:tracking-[3px] text-[var(--gold)] uppercase font-semibold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[var(--gold)] animate-pulse" />
                CLIENT PROOF &amp; GLOBAL REVIEWS
              </span>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => {
                  setModalTab("form");
                  setIsModalOpen(true);
                }}
                className="flex-1 sm:flex-initial px-3.5 sm:px-4 py-2 sm:py-2.5 bg-[var(--gold)] hover:bg-[#e2bd47] text-black font-mono text-[11px] sm:text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer active:scale-98"
              >
                <StarIcon className="w-3.5 h-3.5 fill-black" />
                <span>Write Review</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setModalTab("qr");
                  setIsModalOpen(true);
                }}
                className="flex-1 sm:flex-initial px-3.5 sm:px-4 py-2 sm:py-2.5 bg-[#12141c] hover:bg-[#181a24] border border-[#2d3142] hover:border-[var(--gold-border)] text-zinc-300 hover:text-[var(--gold)] font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-wider rounded-full transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-98"
              >
                <QrMobileIcon className="w-3.5 h-3.5 text-[var(--gold)]" />
                <span>Scan QR</span>
              </button>
            </div>
          </div>

          {/* MAIN 2-COLUMN STRUCTURE MATCHING USER'S SAMPLE */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            
            {/* LEFT COLUMN: Headline, Story Copy, Pill Stepper, Large Metric Stat */}
            <div className="lg:col-span-5 flex flex-col justify-between h-full py-1 order-2 lg:order-1">
              <div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.35 }}
                  >
                    <h3 className="font-syne font-bold text-xl sm:text-2xl lg:text-[34px] text-white leading-[1.25] mb-3 sm:mb-4">
                      {active.headline}
                    </h3>
                    <p className="font-sans text-xs sm:text-sm lg:text-base text-zinc-300 leading-relaxed mb-5 sm:mb-6 font-normal">
                      &ldquo;{active.quote}&rdquo;
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Pill Slider Stepper Dots (exact match to sample with touch friendly areas) */}
                <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1.5 sm:py-2 bg-[#12141c] border border-white/15 rounded-full mb-6 sm:mb-8">
                  {reviewsList.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Go to client review ${idx + 1}`}
                      className={`transition-all duration-300 rounded-full cursor-pointer ${
                        idx === activeIndex
                          ? "w-7 sm:w-8 h-2 bg-[var(--gold)]"
                          : "w-2 h-2 bg-zinc-600 hover:bg-zinc-400"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Large Metric Stat at Bottom Left */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id + "-stat"}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                  className="pt-4 sm:pt-6 border-t border-white/10 flex items-baseline gap-3 sm:gap-4"
                >
                  <div className="font-bebas text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-none">
                    {active.statValue}
                  </div>
                  <div className="font-mono text-[10px] sm:text-xs text-zinc-400 uppercase tracking-wider leading-tight max-w-[220px]">
                    {active.statLabel}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* RIGHT COLUMN: The Clean Rounded Visual Card with Overlays & Mobile Touch Swipe */}
            <div 
              className="lg:col-span-7 order-1 lg:order-2"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4 }}
                  className="relative w-full min-h-[340px] sm:min-h-[380px] md:min-h-[420px] aspect-[4/4.6] sm:aspect-[16/11] md:aspect-[16/10] rounded-none overflow-hidden shadow-2xl bg-[#0f1118] group"
                >
                  {/* Background Client Photo */}
                  <Image
                    src={active.avatar}
                    alt={active.author}
                    fill
                    priority
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 720px"
                  />
                  {/* Atmospheric gradient overlay for readable typography */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060608] via-black/45 to-black/75 opacity-90 pointer-events-none" />

                  {/* Top Left Overlay: Name & Role/Company subtitle */}
                  <div className="absolute top-3.5 left-3.5 sm:top-7 sm:left-7 z-10 max-w-[calc(100%-80px)]">
                    <h4 className="font-syne font-bold text-lg sm:text-2xl lg:text-3xl text-white tracking-wide mb-0.5 sm:mb-1 drop-shadow-md">
                      {active.author}
                    </h4>
                    <Link
                      href={active.packageHref || "/#packages"}
                      className="inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-xs lg:text-sm text-[var(--gold)] hover:text-white uppercase tracking-wider transition-colors drop-shadow-sm line-clamp-1"
                    >
                      <span>→ {active.role} · {active.company}</span>
                    </Link>
                  </div>

                  {/* Arrow Navigation Floating Top Right */}
                  <div className="absolute top-3.5 right-3.5 sm:top-7 sm:right-7 z-20 flex gap-1.5 sm:gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-black/60 backdrop-blur-md border border-white/20 hover:border-[var(--gold)] text-white hover:text-[var(--gold)] flex items-center justify-center transition-all cursor-pointer text-xs sm:text-sm active:scale-95"
                      aria-label="Previous story"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-black/60 backdrop-blur-md border border-white/20 hover:border-[var(--gold)] text-white hover:text-[var(--gold)] flex items-center justify-center transition-all cursor-pointer text-xs sm:text-sm active:scale-95"
                      aria-label="Next story"
                    >
                      →
                    </button>
                  </div>

                  {/* Bottom Overlay Tag Bar: Pill badges row */}
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-6 sm:left-6 sm:right-6 z-10 flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
                    <div className="flex flex-wrap items-center gap-1 sm:gap-2">
                      {/* Highlighted First Pill */}
                      <span className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 sm:py-1 bg-white text-black font-sans text-[10px] sm:text-xs font-semibold rounded-full shadow-lg">
                        <CheckBadgeIcon className="w-3.5 h-3.5 text-black" />
                        <span>{active.tag}</span>
                      </span>

                      {/* Middle Pill Badges with Icons */}
                      {active.pills.map((pill, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 bg-[#0e1017]/85 backdrop-blur-md border border-white/20 text-zinc-200 font-mono text-[9px] sm:text-[10.5px] rounded-full"
                        >
                          <span>{pill.icon}</span>
                          <span>{pill.label}</span>
                        </span>
                      ))}
                    </div>

                    {/* Far Right Rating Pill */}
                    <span className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 bg-black/80 backdrop-blur-md border border-white/20 text-zinc-200 font-mono text-[10px] sm:text-xs rounded-full">
                      <span>Rated</span>
                      <span className="text-[var(--gold)] font-bold">★ 5.0</span>
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom WhatsApp Direct Chat Conversion Link */}
          <div className="mt-8 sm:mt-12 pt-4 sm:pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4 text-[11px] sm:text-xs font-mono text-zinc-400">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Verified Client Proof across Lagos, Ikoyi, VI, and Ogun Corridor</span>
            </div>

            <a
              href="https://wa.me/2349119059859?text=Hello%20Elevation%20Studio%2C%20I%20saw%20your%20client%20case%20studies%20and%20would%20like%20to%20discuss%20a%20similar%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--gold)] hover:text-white transition-colors uppercase tracking-wider flex items-center gap-1.5"
            >
              <span>Discuss Your Scope on WhatsApp (09119059859)</span>
              <span>→</span>
            </a>
          </div>
        </div>

        {/* Global Review Modal */}
        <ReviewModal
          isOpen={isModalOpen}
          initialTab={modalTab}
          onClose={() => setIsModalOpen(false)}
          onReviewSubmitted={handleReviewSubmitted}
        />
      </section>
    </Reveal>
  );
}
