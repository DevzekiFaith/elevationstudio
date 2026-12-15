"use client";

import Link from "next/link";
import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { QRCodeCard } from "./QRCodeCard";
import { LocationMap } from "./LocationMap";
import { PRICING_DISCLAIMER, useCurrency } from "./CurrencyContext";

type PathwayType = "residential" | "corporate";

interface OptionItem {
  id: string;
  pathway: PathwayType;
  code: string;
  name: string;
  short: string;
  priceNgn: number | null;
  priceLabel: string;
}

const RESIDENTIAL_OPTIONS: OptionItem[] = [
  {
    id: "res-concept",
    pathway: "residential",
    code: "Residential · Concept & Space Planning",
    name: "Concept & Space Planning",
    short: "Floor layout, spatial zoning & façade concept",
    priceNgn: 750_000,
    priceLabel: "Starting from ₦750,000",
  },
  {
    id: "res-arch",
    pathway: "residential",
    code: "Residential · Residential Architecture",
    name: "Residential Architecture",
    short: "Private residences, elevations & 3D renders",
    priceNgn: 1_500_000,
    priceLabel: "Starting from ₦1,500,000",
  },
  {
    id: "res-master",
    pathway: "residential",
    code: "Residential · Residential Masterplan",
    name: "Residential Masterplan",
    short: "Multi-building compounds & residential estates",
    priceNgn: 4_500_000,
    priceLabel: "Starting from ₦4,500,000",
  },
  {
    id: "res-luxury",
    pathway: "residential",
    code: "Residential · Luxury Residential Projects",
    name: "Luxury Residential Projects",
    short: "Signature villas & bespoke spatial commissions",
    priceNgn: null,
    priceLabel: "Custom Quotation",
  },
];

const CORPORATE_OPTIONS: OptionItem[] = [
  {
    id: "1",
    pathway: "corporate",
    code: "Corporate · Foundation",
    name: "Foundation",
    short: "Brand identity & positioning system",
    priceNgn: 750_000,
    priceLabel: "Starting from ₦750,000",
  },
  {
    id: "2",
    pathway: "corporate",
    code: "Corporate · Structure",
    name: "Structure",
    short: "Brand identity + custom digital platform",
    priceNgn: 2_000_000,
    priceLabel: "Starting from ₦2,000,000",
  },
  {
    id: "3",
    pathway: "corporate",
    code: "Corporate · Elevation",
    name: "Elevation",
    short: "Brand + digital + spatial design & 3D visualization",
    priceNgn: 6_000_000,
    priceLabel: "Starting from ₦6,000,000",
  },
  {
    id: "4",
    pathway: "corporate",
    code: "Corporate · Master Plan",
    name: "Master Plan",
    short: "Architecture + digital + governance + training",
    priceNgn: 18_000_000,
    priceLabel: "Starting from ₦18,000,000",
  },
  {
    id: "corp-custom",
    pathway: "corporate",
    code: "Corporate · Customised Proposal",
    name: "Customised Corporate Proposal",
    short: "Tailored architectural, development or training scope",
    priceNgn: null,
    priceLabel: "Custom Proposal",
  },
];

const RESIDENTIAL_PROJECT_TYPES = [
  "Private Bungalow",
  "Duplex / Townhouse",
  "Luxury Villa",
  "Multi-Building Family Compound",
  "Diaspora Residential Build",
  "Residential Remodel / Interior Spatial Design",
];

const CORPORATE_PROJECT_TYPES = [
  "Residential Estate / Masterplan Development",
  "Commercial Complex / Plaza / Hospitality",
  "Institutional / Educational Facility",
  "Engineering Coordination & 3D Visualization",
  "Corporate Branding & Digital Platform",
  "Workforce & Corporate Training",
];

function ContactFormInner() {
  const searchParams = useSearchParams();
  const { formatAmount } = useCurrency();

  const initialSelection = (() => {
    const typeParam = searchParams?.get("type")?.toLowerCase();
    const rawPkg =
      searchParams?.get("package") ||
      searchParams?.get("pkg") ||
      searchParams?.get("service");
    const industryParam = searchParams?.get("industry")?.toLowerCase();

    let resolvedPkg = rawPkg || "";
    if (resolvedPkg === "residential-concept" || resolvedPkg === "concept") resolvedPkg = "res-concept";
    if (resolvedPkg === "residential-architecture" || resolvedPkg === "architecture") resolvedPkg = "res-arch";
    if (resolvedPkg === "residential-masterplan" || resolvedPkg === "masterplan") resolvedPkg = "res-master";
    if (resolvedPkg === "luxury-residential" || resolvedPkg === "luxury") resolvedPkg = "res-luxury";
    if (resolvedPkg === "foundation") resolvedPkg = "1";
    if (resolvedPkg === "structure") resolvedPkg = "2";
    if (resolvedPkg === "elevation") resolvedPkg = "3";
    if (resolvedPkg === "master-plan") resolvedPkg = "4";
    if (resolvedPkg === "custom") resolvedPkg = "corp-custom";

    const isCorporatePkg = ["1", "2", "3", "4", "corp-custom"].includes(resolvedPkg);
    const isResidentialPkg = ["res-concept", "res-arch", "res-master", "res-luxury"].includes(resolvedPkg);

    if (
      typeParam === "corporate" ||
      isCorporatePkg ||
      industryParam === "developer" ||
      industryParam === "corporate" ||
      industryParam === "government"
    ) {
      return {
        pathway: "corporate" as PathwayType,
        packageId: isCorporatePkg ? resolvedPkg : "3",
        projectType: CORPORATE_PROJECT_TYPES[0],
      };
    }

    return {
      pathway: "residential" as PathwayType,
      packageId: isResidentialPkg ? resolvedPkg : "res-arch",
      projectType: RESIDENTIAL_PROJECT_TYPES[1],
    };
  })();

  const [pathway, setPathway] = useState<PathwayType>(initialSelection.pathway);
  const [packageId, setPackageId] = useState<string>(initialSelection.packageId);
  const [projectType, setProjectType] = useState<string>(initialSelection.projectType);
  const [location, setLocation] = useState<string>("");
  const [timeline, setTimeline] = useState<string>("1–3 months");
  const [projectDescription, setProjectDescription] = useState<string>("");

  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [company, setCompany] = useState<string>("");
  const [role, setRole] = useState<string>("");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handlePathwaySwitch = (next: PathwayType) => {
    setPathway(next);
    setErrors({});
    if (next === "residential") {
      setPackageId("res-arch");
      setProjectType(RESIDENTIAL_PROJECT_TYPES[1]);
    } else {
      setPackageId("3");
      setProjectType(CORPORATE_PROJECT_TYPES[0]);
    }
  };

  const activeOptions = pathway === "residential" ? RESIDENTIAL_OPTIONS : CORPORATE_OPTIONS;
  const activeProjectTypes =
    pathway === "residential" ? RESIDENTIAL_PROJECT_TYPES : CORPORATE_PROJECT_TYPES;
  const selectedPkg =
    activeOptions.find((p) => p.id === packageId) || activeOptions[0];

  const displayPkgPrice = (opt: OptionItem) =>
    opt.priceNgn ? `Starting from ${formatAmount(opt.priceNgn)}` : opt.priceLabel;

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = "Full name is required";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "Valid email address is required";
    if (!phone.trim()) e.phone = "Phone or WhatsApp number is required";
    if (!location.trim()) e.location = "Project location is required";
    if (!projectDescription.trim())
      e.projectDescription = "Brief project description is required";
    if (pathway === "corporate" && !company.trim())
      e.company = "Organisation or company name is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setSubmitError(null);

    const effectiveCompany =
      pathway === "corporate" ? company.trim() : company.trim() || "Private Residential Client";

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enquiryType:
            pathway === "residential"
              ? "Residential Design Consultation"
              : "Corporate Project Proposal",
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          role: role.trim() || (pathway === "residential" ? "Homeowner / Client" : "Project Representative"),
          company: effectiveCompany,
          location: location.trim(),
          packageName: selectedPkg.name,
          packageCode: selectedPkg.code,
          packageId: selectedPkg.id,
          industry: projectType,
          projectDescription: projectDescription.trim(),
          coreProblem: `${projectType} — ${selectedPkg.name}`,
          budgetRange: displayPkgPrice(selectedPkg),
          timeline,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || "Submission failed");
      }
      setSuccess(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="contact-page">
        <div className="contact-sidebar">
          <Link href="/" className="contact-back">
            ← Back to Home
          </Link>
        </div>
        <div className="contact-main">
          <div className="success-panel">
            <h2>
              {pathway === "residential"
                ? "Consultation Request Received."
                : "Proposal Request Received."}
            </h2>
            <p>
              Thank you, {name.split(" ")[0]}. Your{" "}
              {pathway === "residential"
                ? "Residential Design Consultation"
                : "Corporate Project Proposal"}{" "}
              enquiry has been registered with Elevation Studio. Our team is reviewing your brief and will respond via{" "}
              <strong style={{ color: "var(--white)" }}>{email}</strong>.
            </p>
            <div className="success-summary">
              <strong>Enquiry Summary</strong>
              <br />
              <br />
              <strong>Pathway:</strong>{" "}
              {pathway === "residential"
                ? "Residential Design Consultation"
                : "Corporate Project Proposal"}
              <br />
              <strong>Selected Scope:</strong> {selectedPkg.name} ({displayPkgPrice(selectedPkg)})
              <br />
              <strong>Project Type:</strong> {projectType}
              <br />
              <strong>Location:</strong> {location}
              <br />
              {pathway === "corporate" && (
                <>
                  <strong>Organisation:</strong> {company}
                  <br />
                </>
              )}
              <br />
              Our team will contact you shortly to arrange next steps.
            </div>
            <Link href="/" className="btn-primary">
              Return Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="contact-page">
      {/* Sidebar */}
      <aside className="contact-sidebar">
        <Link href="/" className="contact-back" style={{ display: "block", marginBottom: 24 }}>
          ← Back to Home
        </Link>
        <div className="contact-sidebar-title">
          {pathway === "residential" ? (
            <>
              RESIDENTIAL
              <br />
              <span style={{ color: "var(--gold)" }}>CONSULTATION</span>
            </>
          ) : (
            <>
              CORPORATE
              <br />
              <span style={{ color: "var(--gold)" }}>PROPOSAL</span>
            </>
          )}
        </div>
        <p className="contact-sidebar-body">
          {pathway === "residential"
            ? "Request a Residential Design Consultation for private homes, duplexes, compounds, and diaspora residential projects."
            : "Request a Corporate Project Proposal for real estate developments, commercial facilities, institutions, digital platforms, and corporate training."}
        </p>

        <div className="contact-preview-label">
          {pathway === "residential" ? "Residential Services" : "Corporate Packages"}
        </div>
        <div className="contact-preview-grid">
          {activeOptions.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`contact-preview-card ${packageId === p.id ? "active" : ""}`}
              onClick={() => setPackageId(p.id)}
            >
              <div className="cp-name">{p.name}</div>
              <div className="cp-range">{displayPkgPrice(p)}</div>
            </button>
          ))}
        </div>

        <p style={{ fontSize: "11px", color: "var(--muted)", fontStyle: "italic", marginTop: "12px", lineHeight: "1.55" }}>
          {PRICING_DISCLAIMER}
        </p>

        <div className="contact-detail-block">
          <div className="footer-contact-label">Email Enquiries</div>
          <a href="mailto:elevationstudios01@gmail.com">elevationstudios01@gmail.com</a>
          <div className="footer-contact-label" style={{ marginTop: 16 }}>
            Direct Telephone / WhatsApp
          </div>
          <a
            href="https://wa.me/2349119059859"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--gold)", fontWeight: 500 }}
          >
            +234 911 905 9859 →
          </a>
          <div className="footer-contact-label" style={{ marginTop: 16 }}>
            Practice Location
          </div>
          <div className="footer-contact-value" style={{ fontSize: 14 }}>
            Ogun — Lagos Corridor · Nigeria
          </div>
          <div className="footer-contact-label" style={{ marginTop: 16 }}>
            Corporate Group
          </div>
          <div className="footer-contact-value" style={{ fontSize: 13, color: "var(--gold)" }}>
            Operating under Zhu Cheng Group
          </div>

          <div style={{ marginTop: 20 }}>
            <LocationMap height="220px" />
          </div>

          <div style={{ marginTop: 24, paddingTop: 20, borderTop: "1px solid rgba(255,255,255,0.08)" }}>
            <QRCodeCard compact />
          </div>
        </div>
      </aside>

      {/* Main Enquiry Form */}
      <div className="contact-main">
        {/* Pathway Switcher Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-7 p-1.5 bg-white/[0.03] border border-white/[0.08]">
          <button
            type="button"
            onClick={() => handlePathwaySwitch("residential")}
            className={`px-4 py-3.5 font-mono text-[11px] tracking-[1.2px] uppercase font-bold cursor-pointer transition-all text-center ${
              pathway === "residential"
                ? "bg-[var(--gold)] text-[#060608]"
                : "bg-transparent text-white/70 hover:text-white"
            }`}
          >
            Residential Consultation (B2C)
          </button>
          <button
            type="button"
            onClick={() => handlePathwaySwitch("corporate")}
            className={`px-4 py-3.5 font-mono text-[11px] tracking-[1.2px] uppercase font-bold cursor-pointer transition-all text-center ${
              pathway === "corporate"
                ? "bg-[var(--gold)] text-[#060608]"
                : "bg-transparent text-white/70 hover:text-white"
            }`}
          >
            Corporate Proposal (B2B)
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-step-title">
            {pathway === "residential"
              ? "Request a Residential Design Consultation"
              : "Request a Corporate Project Proposal"}
          </div>
          <p className="form-step-hint">
            Selected scope: <strong style={{ color: "var(--gold)" }}>{selectedPkg.name}</strong> ({displayPkgPrice(selectedPkg)})
          </p>

          <div className="form-grid">
            <div className={`form-field ${errors.name ? "error" : ""}`}>
              <label htmlFor="name">Full Name *</label>
              <input
                id="name"
                placeholder="Your full name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setErrors((prev) => ({ ...prev, name: "" }));
                }}
                autoComplete="name"
              />
              {errors.name && <div className="field-error">{errors.name}</div>}
            </div>

            <div className={`form-field ${errors.email ? "error" : ""}`}>
              <label htmlFor="email">Email Address *</label>
              <input
                id="email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrors((prev) => ({ ...prev, email: "" }));
                }}
                autoComplete="email"
              />
              {errors.email && <div className="field-error">{errors.email}</div>}
            </div>

            <div className={`form-field ${errors.phone ? "error" : ""}`}>
              <label htmlFor="phone">Phone / WhatsApp *</label>
              <input
                id="phone"
                placeholder="+234 ..."
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setErrors((prev) => ({ ...prev, phone: "" }));
                }}
                autoComplete="tel"
              />
              {errors.phone && <div className="field-error">{errors.phone}</div>}
            </div>

            <div className={`form-field ${errors.location ? "error" : ""}`}>
              <label htmlFor="location">Project Location *</label>
              <input
                id="location"
                placeholder="e.g. Lekki, Ogun State, Abuja, London..."
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  setErrors((prev) => ({ ...prev, location: "" }));
                }}
              />
              {errors.location && <div className="field-error">{errors.location}</div>}
            </div>

            {pathway === "corporate" && (
              <>
                <div className={`form-field ${errors.company ? "error" : ""}`}>
                  <label htmlFor="company">Organisation / Company Name *</label>
                  <input
                    id="company"
                    placeholder="Organisation or development company"
                    value={company}
                    onChange={(e) => {
                      setCompany(e.target.value);
                      setErrors((prev) => ({ ...prev, company: "" }));
                    }}
                    autoComplete="organization"
                  />
                  {errors.company && <div className="field-error">{errors.company}</div>}
                </div>

                <div className="form-field">
                  <label htmlFor="role">Your Role / Title</label>
                  <input
                    id="role"
                    placeholder="e.g. Managing Director, Project Lead"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  />
                </div>
              </>
            )}

            <div className="form-field">
              <label htmlFor="projectType">Project Type *</label>
              <select
                id="projectType"
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                style={{
                  width: "100%",
                  background: "var(--surface, #0e0e14)",
                  color: "var(--white)",
                  border: "1px solid var(--border)",
                  padding: "14px 16px",
                  fontSize: 14,
                }}
              >
                {activeProjectTypes.map((pt) => (
                  <option key={pt} value={pt} style={{ background: "#0e0e14", color: "#fff" }}>
                    {pt}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="packageSelect">
                {pathway === "residential" ? "Service Tier" : "Engagement Package"}
              </label>
              <select
                id="packageSelect"
                value={packageId}
                onChange={(e) => setPackageId(e.target.value)}
                style={{
                  width: "100%",
                  background: "var(--surface, #0e0e14)",
                  color: "var(--white)",
                  border: "1px solid var(--border)",
                  padding: "14px 16px",
                  fontSize: 14,
                }}
              >
                {activeOptions.map((opt) => (
                  <option key={opt.id} value={opt.id} style={{ background: "#0e0e14", color: "#fff" }}>
                    {opt.name} — {displayPkgPrice(opt)}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <label htmlFor="timeline">Estimated Timeline</label>
              <select
                id="timeline"
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                style={{
                  width: "100%",
                  background: "var(--surface, #0e0e14)",
                  color: "var(--white)",
                  border: "1px solid var(--border)",
                  padding: "14px 16px",
                  fontSize: 14,
                }}
              >
                <option value="Immediate (0–1 month)" style={{ background: "#0e0e14" }}>Immediate (0–1 month)</option>
                <option value="1–3 months" style={{ background: "#0e0e14" }}>1–3 months</option>
                <option value="3–6 months" style={{ background: "#0e0e14" }}>3–6 months</option>
                <option value="6–12 months" style={{ background: "#0e0e14" }}>6–12 months</option>
                <option value="Exploratory / Planning" style={{ background: "#0e0e14" }}>Exploratory / Planning</option>
              </select>
            </div>
          </div>

          <div className="form-grid full" style={{ marginTop: 12 }}>
            <div className={`form-field ${errors.projectDescription ? "error" : ""}`}>
              <label htmlFor="projectDescription">Project Description &amp; Requirements *</label>
              <textarea
                id="projectDescription"
                rows={5}
                placeholder={
                  pathway === "residential"
                    ? "Describe your plot size, number of bedrooms/floors, architectural preferences, and key deliverables needed..."
                    : "Describe your development scale, site parameters, deliverables required (architecture, 3D visualization, digital platform, or workforce training), and target milestones..."
                }
                value={projectDescription}
                onChange={(e) => {
                  setProjectDescription(e.target.value);
                  setErrors((prev) => ({ ...prev, projectDescription: "" }));
                }}
              />
              {errors.projectDescription && (
                <div className="field-error">{errors.projectDescription}</div>
              )}
            </div>
          </div>

          {submitError && (
            <p style={{ color: "#e88", marginTop: 16, fontSize: 14 }}>{submitError}</p>
          )}

          <div className="form-nav-btns" style={{ justifyContent: "flex-end" }}>
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting
                ? "Submitting…"
                : pathway === "residential"
                  ? "Request Residential Design Consultation →"
                  : "Request Corporate Project Proposal →"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function ContactFormKeyed() {
  const searchParams = useSearchParams();
  return <ContactFormInner key={searchParams?.toString() ?? "default"} />;
}

export function ContactForm() {
  return (
    <Suspense fallback={<div className="contact-page" style={{ padding: 40, color: "var(--gold)" }}>Loading enquiry form...</div>}>
      <ContactFormKeyed />
    </Suspense>
  );
}
