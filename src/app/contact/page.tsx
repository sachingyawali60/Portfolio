import { Mail, ExternalLink, MapPin } from "lucide-react";
import { personal } from "@/data/personal";
import { createPageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/json-ld";
import {
  createBreadcrumbSchema,
  createWebPageSchema,
} from "@/lib/json-ld";

export const metadata = createPageMetadata(
  "Contact",
  "Contact Sachin Gyawali for SEO, digital marketing, remote, and freelance work.",
  "/contact",
);

export default function ContactPage() {
  const pageSchema = createWebPageSchema(
    "Contact",
    "Contact Sachin Gyawali for SEO, digital marketing, remote, and freelance work.",
    "/contact",
  );
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", path: "" },
    { name: "Contact", path: "/contact" },
  ]);

  return (
    <main>
      <JsonLd data={pageSchema} />
      <JsonLd data={breadcrumbSchema} />
      <section className="page-hero">
        <div className="container page-intro">
          <span className="eyebrow">Contact</span>
          <h1>Contact Sachin Gyawali.</h1>
          <p>Use email or LinkedIn to discuss SEO, digital marketing, remote work, or freelance work.</p>
        </div>
      </section>
      <section className="section">
        <div className="container contact-grid">
          <a className="contact-card" href={`mailto:${personal.email}`}><Mail size={22} /><span>Email</span><strong>{personal.email}</strong></a>
          <a className="contact-card" href={personal.linkedin} target="_blank" rel="noopener noreferrer"><ExternalLink size={22} /><span>LinkedIn</span><strong>LinkedIn profile</strong></a>
          <div className="contact-card"><MapPin size={22} color="var(--accent)" /><span>Location</span><strong>{personal.location}</strong></div>
          {personal.showAvailability && <div className="contact-card"><span>{personal.availabilityLabel}</span><strong>{personal.availability}</strong></div>}
        </div>
      </section>
    </main>
  );
}
