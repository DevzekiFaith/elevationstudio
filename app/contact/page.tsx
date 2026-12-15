import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact & Enquiries",
  description:
    "Request a Residential Design Consultation or a Corporate Project Proposal from Elevation Studio, operating under Zhu Cheng Group.",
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
