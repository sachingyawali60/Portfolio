import Image from "next/image";
import { about } from "@/data/about";
import { personal } from "@/data/personal";
import { media } from "@/data/media";
import { createPageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/json-ld";
import {
  createBreadcrumbSchema,
  createProfilePageSchema,
  createWebPageSchema,
} from "@/lib/json-ld";

export const metadata = createPageMetadata(
  "About",
  "Learn about Sachin Gyawali's SEO and digital marketing experience, education, and languages.",
  "/about",
);

export default function AboutPage() {
  const pageSchema = createWebPageSchema(
    "About",
    "Learn about Sachin Gyawali's SEO and digital marketing experience, education, and languages.",
    "/about",
  );
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", path: "" },
    { name: "About", path: "/about" },
  ]);

  return (
    <main>
      <JsonLd data={pageSchema} />
      <JsonLd data={createProfilePageSchema()} />
      <JsonLd data={breadcrumbSchema} />
      <section className="page-hero">
        <div className="container page-intro">
          <span className="eyebrow">About Sachin</span>
          <h1>SEO and digital marketing, grounded in practical work.</h1>
          <p>{about.introduction}</p>
        </div>
      </section>

      <section className="section">
        <div className="container prose-grid">
          <aside><span className="eyebrow">Professional profile</span></aside>
          <article className="prose">
            <h2>Career journey</h2>
            {about.careerJourney.map((item) => (
              <div key={item.heading}>
                <h3>{item.heading}</h3>
                <p>{item.text}</p>
              </div>
            ))}

            <h2>Professional approach</h2>
            <p>I view SEO and digital marketing as connected disciplines: audience needs, technical foundations, useful content, paid acquisition, and performance analysis should work together.</p>
            <ul>
              {about.approach.map((item) => <li key={item}>{item}</li>)}
            </ul>

            <h2>Professional expertise</h2>
            <ul>
              {about.expertise.map((item) => <li key={item}>{item}</li>)}
            </ul>

            <h2>Career interests</h2>
            <p>{about.interests}</p>

            <h2>Education</h2>
            <ul>
              {personal.education.map((item) => <li key={item}>{item}</li>)}
            </ul>

            <h2>Languages</h2>
            <p>{personal.languages.join(", ")}</p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="container media-band">
          <div className="media-frame">
            <Image
              src={media.outdoor.src}
              width={media.outdoor.width}
              height={media.outdoor.height}
              alt={media.outdoor.alt}
              sizes="(max-width: 820px) 100vw, 1152px"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
