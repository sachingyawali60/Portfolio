import { services } from "@/data/services";
import { createPageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/json-ld";
import {
  createBreadcrumbSchema,
  createWebPageSchema,
} from "@/lib/json-ld";

export const metadata = createPageMetadata(
  "Services",
  "SEO, local SEO, Google Ads, Meta Ads, content, and digital marketing services by Sachin Gyawali.",
  "/services",
);

export default function ServicesPage() {
  const pageSchema = createWebPageSchema(
    "Services",
    "SEO, local SEO, Google Ads, Meta Ads, content, and digital marketing services by Sachin Gyawali.",
    "/services",
  );
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", path: "" },
    { name: "Services", path: "/services" },
  ]);

  return (
    <main>
      <JsonLd data={pageSchema} />
      <JsonLd data={breadcrumbSchema} />
      <section className="page-hero">
        <div className="container page-intro">
          <span className="eyebrow">Services</span>
          <h1>SEO and digital marketing services.</h1>
          <p>Work across organic search, technical improvement, content, Google Ads, and Meta Ads.</p>
        </div>
      </section>
      <section className="section">
        <div className="container service-category-grid">
          {services.map((service, index) => (
            <article
              className="service-category-card"
              id={service.id}
              key={service.title}
            >
              <span className="eyebrow">0{index + 1}</span>
              <h2>{service.title}</h2>
              <p>{service.description}</p>
              <ul className="service-focus">
                {service.focus.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
