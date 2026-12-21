import { CalendarDays, MapPin, Briefcase } from "lucide-react";
import { experiences } from "@/data/experience";
import { createPageMetadata } from "@/lib/metadata";
import { Reveal, RevealGroup } from "@/components/reveal";
import { MotionProvider } from "@/components/motion-provider";
import { TimelineProgress } from "@/components/timeline-progress";
import { JsonLd } from "@/components/json-ld";
import {
  createBreadcrumbSchema,
  createWebPageSchema,
} from "@/lib/json-ld";

export const metadata = createPageMetadata(
  "Experience",
  "Review Sachin Gyawali's SEO and digital marketing experience in Kathmandu.",
  "/experience",
);

export default function ExperiencePage() {
  const pageSchema = createWebPageSchema(
    "Experience",
    "Review Sachin Gyawali's SEO and digital marketing experience in Kathmandu.",
    "/experience",
  );
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", path: "" },
    { name: "Experience", path: "/experience" },
  ]);

  return (
    <MotionProvider>
      <main>
      <JsonLd data={pageSchema} />
      <JsonLd data={breadcrumbSchema} />
      <section className="page-hero">
        <div className="container page-intro">
          <span className="eyebrow">Professional experience</span>
          <h1>SEO and digital marketing experience.</h1>
          <p>Two roles, with work in SEO, content, Google Ads, Meta Ads, social campaigns, and lead generation.</p>
        </div>
      </section>

      <section className="section">
        <RevealGroup className="container timeline">
          <TimelineProgress className="timeline">
            {experiences.map((item, index) => (
              <Reveal key={item.company}>
              <article className="timeline-item">
                <aside className="timeline-meta">
                  <span className="timeline-index">0{index + 1}</span>
                  <strong><CalendarDays size={14} /> {item.employment}</strong>
                  <span><Briefcase size={14} /> Professional experience</span>
                  <span><MapPin size={14} /> {item.location}</span>
                </aside>
                <div className="timeline-content">
                  <span className="eyebrow">{item.company}</span>
                  <h2>{item.position}</h2>
                  <p className="timeline-summary">{item.overview}</p>
                  <h3>Key responsibilities</h3>
                  <ul className="responsibilities">
                    {item.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}
                  </ul>
                  <div className="core-expertise">
                    <span>Core expertise</span>
                    {item.coreFocus.map((skill) => <b key={skill}>{skill}</b>)}
                  </div>
                </div>
              </article>
              </Reveal>
            ))}
          </TimelineProgress>
        </RevealGroup>
      </section>
      </main>
    </MotionProvider>
  );
}
