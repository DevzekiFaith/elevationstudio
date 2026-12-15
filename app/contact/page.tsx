import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";

const DOMAIN = "https://www.elevationstudiong.com.ng";

export const metadata: Metadata = {
  title: "Contact & Project Consultation | Nigeria, Diaspora, UK, Dubai, USA & Europe",
  description:
    "Request a Residential Design Consultation or a Corporate Project Proposal from Elevation Studio, operating under Zhu Cheng Group across Nigeria and international markets.",
  alternates: {
    canonical: `${DOMAIN}/contact`,
  },
  openGraph: {
    title: "Contact & Enquiries | Elevation Studio",
    description:
      "Request a Residential Design Consultation or a Corporate Project Proposal with Elevation Studio.",
    url: `${DOMAIN}/contact`,
  },
};

export default function ContactPage() {
  return (
    <>
      <Nav />
      <ContactForm />
      <Footer />
    </>
  );
}
