"use client";

import React, { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export type Currency = "NGN" | "USD" | "GBP";

export const PRICING_DISCLAIMER =
  "Project fees are determined by project scope, scale, technical requirements, deliverables and engagement complexity. Contact our team for a tailored proposal.";

export type B2BPackageId = 1 | 2 | 3 | 4;
export type B2CPackageId = "concept" | "architecture" | "masterplan" | "luxury";

export interface FormattedTierPrice {
  standard: string;
  discounted: string;
  isCustomQuote?: boolean;
}

interface CurrencyContextType {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  pricingNote: string;
  formatAmount: (ngnAmount: number) => string;
  formatPrice: (pkgId: B2BPackageId) => {
    min: string;
    max: string;
    standard: string;
    discounted: string;
  };
  formatResidentialPrice: (resPkgId: B2CPackageId) => string;
  formatResidentialTier: (resPkgId: B2CPackageId) => FormattedTierPrice;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

// Authoritative NGN Starting Prices
export const B2B_BASE_NGN: Record<B2BPackageId, number> = {
  1: 750_000,    // Foundation
  2: 2_000_000,  // Structure
  3: 6_000_000,  // Elevation
  4: 18_000_000, // Master Plan
};

export const B2C_BASE_NGN: Record<Exclude<B2CPackageId, "luxury">, number> = {
  concept: 750_000,      // Concept & Space Planning
  architecture: 1_500_000, // Residential Architecture
  masterplan: 4_500_000,   // Residential Masterplan
};

function formatNairaExact(value: number): string {
  return `₦${value.toLocaleString("en-NG")}`;
}

function roundForeign(value: number): number {
  if (value < 1000) {
    return Math.round(value / 25) * 25;
  } else if (value < 10000) {
    return Math.round(value / 50) * 50;
  } else {
    return Math.round(value / 250) * 250;
  }
}

const CACHE_KEY = "elevation_fx_rates_usd_v2";
const CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<Currency>("NGN");
  const [rates, setRates] = useState({
    NGN: 1500, // Fallback NGN per 1 USD
    GBP: 0.78, // Fallback GBP per 1 USD
  });

  useEffect(() => {
    let timer: NodeJS.Timeout | undefined;
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed?.timestamp && Date.now() - parsed.timestamp < CACHE_TTL_MS) {
          if (parsed.rates?.NGN && parsed.rates?.GBP) {
            timer = setTimeout(() => {
              setRates(parsed.rates);
            }, 0);
            return () => {
              if (timer) clearTimeout(timer);
            };
          }
        }
      }
    } catch {
      // Ignore localStorage errors
    }

    const fetchRates = async () => {
      try {
        const res = await fetch("https://open.er-api.com/v6/latest/USD");
        if (!res.ok) throw new Error("Failed to fetch USD exchange rates");
        const data = await res.json();

        if (data?.result === "success" && data.rates) {
          const liveNGN = data.rates.NGN;
          const liveGBP = data.rates.GBP;

          if (liveNGN >= 800 && liveNGN <= 4000 && liveGBP >= 0.4 && liveGBP <= 1.5) {
            const newRates = { NGN: liveNGN, GBP: liveGBP };
            setRates(newRates);
            try {
              localStorage.setItem(
                CACHE_KEY,
                JSON.stringify({ timestamp: Date.now(), rates: newRates })
              );
            } catch {
              // Ignore write errors
            }
          }
        }
      } catch {
        // Use fallback rates silently
      }
    };

    fetchRates();
  }, []);

  const formatAmount = (ngnAmount: number): string => {
    if (ngnAmount <= 0) return "Custom Quotation";
    if (currency === "NGN") {
      return formatNairaExact(ngnAmount);
    }
    const usdAmount = ngnAmount / rates.NGN;
    if (currency === "USD") {
      return `$${roundForeign(usdAmount).toLocaleString("en-US")}`;
    }
    const gbpAmount = usdAmount * rates.GBP;
    return `£${roundForeign(gbpAmount).toLocaleString("en-US")}`;
  };

  const formatPrice = (pkgId: B2BPackageId) => {
    const ngn = B2B_BASE_NGN[pkgId];
    const formatted = `Starting from ${formatAmount(ngn)}`;
    return {
      min: formatted,
      max: "",
      standard: formatted,
      discounted: formatted,
    };
  };

  const formatResidentialPrice = (resPkgId: B2CPackageId) => {
    if (resPkgId === "luxury") {
      return "Custom Quotation";
    }
    return `Starting from ${formatAmount(B2C_BASE_NGN[resPkgId])}`;
  };

  const formatResidentialTier = (resPkgId: B2CPackageId): FormattedTierPrice => {
    if (resPkgId === "luxury") {
      return {
        standard: "Custom Quotation",
        discounted: "Custom Quotation",
        isCustomQuote: true,
      };
    }
    const formatted = `Starting from ${formatAmount(B2C_BASE_NGN[resPkgId])}`;
    return {
      standard: formatted,
      discounted: formatted,
      isCustomQuote: false,
    };
  };

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        pricingNote: PRICING_DISCLAIMER,
        formatAmount,
        formatPrice,
        formatResidentialPrice,
        formatResidentialTier,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error("useCurrency must be used within a CurrencyProvider");
  }
  return context;
}
