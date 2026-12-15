import type { Metadata, Viewport } from "next";
import {
  Bebas_Neue,
  Cormorant_Garamond,
  DM_Mono,
  Syne,
} from "next/font/google";
import "./globals.css";
import { CustomCursor } from "@/components/CustomCursor";
import { ScrollProgress } from "@/components/ScrollProgress";
import { CurrencyProvider } from "@/components/CurrencyContext";
import { CartProvider } from "@/components/cart/CartContext";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { PageSkeleton } from "@/components/PageSkeleton";
import { Analytics } from "@vercel/analytics/next";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
});

const dmMono = DM_Mono({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  variable: "--font-dm-mono",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
});

const DOMAIN = "https://www.elevationstudiong.com.ng";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#060608",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(DOMAIN),
  title: {
    default:
      "Elevation Studio — Architectural Design, Spatial Planning & 3D Visualization | Nigeria, UK, Dubai, USA & Europe",
    template: "%s | Elevation Studio",
  },
  description:
    "Elevation Studio is an architectural, spatial design and development consultancy under Zhu Cheng Group. Serving clients across Nigeria, the Nigerian diaspora, the UK, Dubai (UAE), the USA, and Europe with architectural design, spatial planning, engineering coordination, 3D visualization, digital platforms, and corporate training.",
  keywords: [
    "Elevation Studio",
    "Zhu Cheng Group",
    "Architectural design Nigeria",
    "Architectural design studio Lagos",
    "Spatial design and development consultancy",
    "3D architectural visualization Nigeria",
    "3D architectural rendering UK Dubai USA Europe",
    "Diaspora architectural design Nigeria",
    "Remote architectural consultancy Nigeria",
    "Luxury residential architecture Nigeria",
    "Residential masterplan Nigeria",
    "Commercial development planning Lagos",
    "Outsourced 3D rendering studio UK USA Dubai Europe",
    "BIM and engineering coordination consultancy",
    "Architectural visualization partner Dubai London New York",
    "Corporate branding and digital platforms Nigeria",
    "Workforce and corporate training",
  ],
  authors: [{ name: "Elevation Studio" }],
  creator: "Elevation Studio · Zhu Cheng Group",
  publisher: "Zhu Cheng Group",
  category: "Architecture & Spatial Design",
  alternates: {
    canonical: DOMAIN,
    languages: {
      "en": DOMAIN,
      "en-NG": DOMAIN,
      "en-GB": DOMAIN,
      "en-US": DOMAIN,
      "en-AE": DOMAIN,
    },
  },
  openGraph: {
    title:
      "Elevation Studio — Architectural, Spatial Design & Development Consultancy",
    description:
      "Architectural design and development, spatial planning, engineering coordination, 3D visualization, digital platforms, and corporate training for Nigeria, diaspora, UK, Dubai, USA, and Europe.",
    url: DOMAIN,
    siteName: "Elevation Studio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${DOMAIN}/renders/modern_5bed_alternative_materials.jpg`,
        width: 1200,
        height: 675,
        alt: "Elevation Studio — Architectural Design & 3D Visualization",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Elevation Studio — Architectural, Spatial Design & Development Consultancy",
    description:
      "Architectural design, spatial planning, engineering coordination & 3D visualization serving Nigeria, diaspora, UK, Dubai, USA & Europe.",
    images: [`${DOMAIN}/renders/modern_5bed_alternative_materials.jpg`],
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "2Bp0Uvg6fEQtGvzJR7t41i96T1-30PDbpLQXzgAkAdM",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["ProfessionalService", "ArchitecturalService"],
      "@id": `${DOMAIN}/#organization`,
      name: "Elevation Studio",
      image: `${DOMAIN}/renders/modern_5bed_alternative_materials.jpg`,
      url: DOMAIN,
      sameAs: [
        DOMAIN,
        "https://elevationstudiong.com.ng",
        "https://instagram.com/elevationstudio.ng",
      ],
      telephone: "+2349119059859",
      email: ["elevationstudios01@gmail.com"],
      priceRange: "₦750,000 - ₦18,000,000+",
      currenciesAccepted: "NGN, USD, GBP, EUR, AED",
      paymentAccepted: "Bank Transfer, Wire",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Ogun — Lagos Corridor",
        addressLocality: "Lagos / Ogun State",
        addressRegion: "Lagos",
        addressCountry: "NG",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 6.6852,
        longitude: 3.4158,
      },
      areaServed: [
        { "@type": "Country", name: "Nigeria" },
        { "@type": "Country", name: "United Kingdom" },
        { "@type": "Country", name: "United Arab Emirates" },
        { "@type": "City", name: "Dubai" },
        { "@type": "Country", name: "United States" },
        { "@type": "Continent", name: "Europe" },
        { "@type": "Country", name: "Canada" },
      ],
      parentOrganization: {
        "@type": "Organization",
        name: "Zhu Cheng Group",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "08:00",
          closes: "18:00",
        },
      ],
      knowsAbout: [
        "Architectural Design and Development",
        "Spatial Planning and Design",
        "Engineering Coordination",
        "3D Architectural Visualization",
        "Commercial and Residential Development Planning",
        "Branding and Digital Platforms",
        "Workforce and Corporate Training",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Elevation Studio Residential & Corporate Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Concept & Space Planning",
              description:
                "Conceptual floor layouts, spatial zoning, and architectural façade direction.",
            },
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: 750000,
              priceCurrency: "NGN",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Residential Architecture",
              description:
                "Private residential architectural design, elevations, sections, and 3D visualisations.",
            },
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: 1500000,
              priceCurrency: "NGN",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Residential Masterplan",
              description:
                "Multi-building residential compounds, site coordination, gatehouse, landscape, and lighting concepts.",
            },
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: 4500000,
              priceCurrency: "NGN",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Corporate Foundation",
              description:
                "Corporate brand identity system, typography, colour specifications, and guidelines.",
            },
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: 750000,
              priceCurrency: "NGN",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Corporate Structure",
              description:
                "Corporate brand identity, custom digital platform, and search visibility.",
            },
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: 2000000,
              priceCurrency: "NGN",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Corporate Elevation",
              description:
                "Integrated brand identity, digital platform, architectural spatial design, and 3D visualization.",
            },
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: 6000000,
              priceCurrency: "NGN",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Corporate Master Plan",
              description:
                "End-to-end architecture, digital engineering, brand governance, and workforce training.",
            },
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: 18000000,
              priceCurrency: "NGN",
            },
          },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${DOMAIN}/#website`,
      url: DOMAIN,
      name: "Elevation Studio",
      description:
        "Architectural, spatial design and development consultancy serving Nigeria, diaspora, UK, Dubai, USA, and Europe under Zhu Cheng Group.",
      publisher: {
        "@id": `${DOMAIN}/#organization`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${bebas.variable} ${cormorant.variable} ${dmMono.variable} ${syne.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className="min-h-screen w-full flex flex-col antialiased overflow-x-hidden bg-[#060608] text-[#f4f0e8] selection:bg-[var(--gold)] selection:text-black"
        suppressHydrationWarning
      >
        <PageSkeleton />
        <CurrencyProvider>
          <CartProvider>
            <ScrollProgress />
            <CustomCursor />
            {children}
            <CartDrawer />
            <Analytics />
          </CartProvider>
        </CurrencyProvider>
      </body>
    </html>
  );
}
