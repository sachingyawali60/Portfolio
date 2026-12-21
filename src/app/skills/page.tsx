import { skillGroups } from "@/data/skills";
import { createPageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/json-ld";
import {
  createBreadcrumbSchema,
  createWebPageSchema,
} from "@/lib/json-ld";

export const metadata = createPageMetadata(
  "Skills",
  "SEO, paid advertising, digital marketing, analytics, and search tools used by Sachin Gyawali.",
  "/skills",
);

export default function SkillsPage() {
  const pageSchema = createWebPageSchema(
    "Skills",
    "SEO, paid advertising, digital marketing, analytics, and search tools used by Sachin Gyawali.",
    "/skills",
  );
  const breadcrumbSchema = createBreadcrumbSchema([
    { name: "Home", path: "" },
    { name: "Skills", path: "/skills" },
  ]);

  return (
    <main>
      <JsonLd data={pageSchema} />
      <JsonLd data={breadcrumbSchema} />
      <section className="page-hero">
        <div className="container page-intro">
          <span className="eyebrow">Skills &amp; Tools</span>
          <h1>SEO, paid media, and analytics skills.</h1>
          <p>A practical skill set across organic search, paid media, content, and analytics.</p>
        </div>
      </section>
      <section className="section">
        <div className="container skill-category-grid">
          {skillGroups.map((group, index) => (
            <article className="skill-category" key={group.title}>
              <span className="eyebrow">0{index + 1}</span>
              <h2>{group.title}</h2>
              <div className="skill-tags">
                {group.skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
