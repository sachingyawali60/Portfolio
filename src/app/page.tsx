import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  ChartNoAxesCombined,
  FileText,
  Gauge,
  Megaphone,
  MousePointerClick,
  Search,
} from "lucide-react";
import { CountUp } from "@/components/count-up";
import { DrawLine } from "@/components/draw-line";
import { MotionProvider } from "@/components/motion-provider";
import {
  HeroActions,
  HeroCopy,
  HeroHeadline,
  HeroPortrait,
} from "@/components/hero-motion";
import { Reveal, RevealGroup, SectionHeading } from "@/components/reveal";
import { ResumeLink } from "@/components/resume-link";
import { Stagger, StaggerItem } from "@/components/stagger";
import { experiences } from "@/data/experience";
import { expertise } from "@/data/expertise";
import { media } from "@/data/media";
import { personal } from "@/data/personal";
import { skillGroups } from "@/data/skills";
import { JsonLd } from "@/components/json-ld";
import { createWebPageSchema } from "@/lib/json-ld";

const expertiseIcons = [
  Gauge,
  Search,
  MousePointerClick,
  ChartNoAxesCombined,
  FileText,
  BarChart3,
  Megaphone,
  ChartNoAxesCombined,
];

const processSteps = [
  { title: "Understand the goal", text: "Define the goal, audience, and current situation." },
  { title: "Audit and measure", text: "Review the site and use data to set priorities." },
  { title: "Fix and publish", text: "Make the changes and publish useful work." },
  { title: "Review and adjust", text: "Measure the result and adjust the plan." },
];

export default function Home() {
  const tools = skillGroups.find((group) => group.title === "Analytics and Tools");
  const pageSchema = createWebPageSchema(
    "Sachin Gyawali | SEO & Growth Marketing Specialist",
    "Sachin Gyawali is an SEO and growth marketing specialist in Nepal with experience in technical SEO, content strategy, analytics, Google Ads, and Meta Ads.",
    "",
  );

  return (
    <MotionProvider>
      <main>
      <JsonLd data={pageSchema} />
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="hero-kicker">{personal.name} · {personal.title}</span>
            <HeroHeadline
              lines={[
                "Driving sustainable",
                "growth through SEO",
                "and performance",
                "marketing.",
              ]}
            />
            <HeroCopy>
              <p>{personal.intro}</p>
              <p>{personal.supportingIntro}</p>
              {personal.showAvailability && (
                <div className="availability-row">
                  <span className="availability-dot" aria-hidden="true" />
                  <span>{personal.availabilityLabel}</span>
                  <strong>{personal.availability}</strong>
                </div>
              )}
            </HeroCopy>
            <HeroActions>
              <Link className="button button-primary" href="/experience">
                View my work <ArrowRight size={17} />
              </Link>
              <ResumeLink
                href={media.resume}
                className="button button-secondary"
              />
              <Link className="button button-secondary" href="/contact">
                Contact me
              </Link>
              <a
                className="text-link"
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <ArrowRight size={16} />
              </a>
            </HeroActions>
          </div>

          <HeroPortrait>
            <Image
              src={media.portrait.src}
              width={media.portrait.width}
              height={media.portrait.height}
              alt={media.portrait.alt}
              sizes="(min-width: 768px) 320px, 70vw"
              preload
              fetchPriority="high"
            />
          </HeroPortrait>
        </div>
      </section>

      <section className="stats-row" aria-label="Experience summary">
        <DrawLine />
        <div className="container stats-grid">
          <div><CountUp to={4} suffix="+" /><span>years in SEO</span></div>
          <div><CountUp to={1.5} suffix="+" decimals={1} /><span>years in Meta Ads</span></div>
          <div><CountUp to={1.5} suffix="+" decimals={1} /><span>years in Google Ads</span></div>
        </div>
      </section>

      <section className="section">
        <RevealGroup className="container introduction-grid">
          <SectionHeading
            eyebrow="01 · Introduction"
            title="Plain, practical digital marketing."
          />
          <Reveal>
            <div className="prose">
              <p>{personal.intro}</p>
              <p>{personal.supportingIntro}</p>
              <p>I use clear priorities and honest measurement to decide what to fix next.</p>
            </div>
          </Reveal>
        </RevealGroup>
      </section>

      <section className="section section-tinted">
        <RevealGroup className="container">
          <SectionHeading eyebrow="02 · Expertise" title="What I work on" />
          <div className="card-grid">
            <Stagger className="stagger-group">
              {expertise.slice(0, 4).map((item, index) => {
                const Icon = expertiseIcons[index];
                return (
                  <StaggerItem className="card" key={item.title}>
                    <div className="card-icon"><Icon size={20} /></div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <ArrowRight className="card-arrow" size={17} />
                  </StaggerItem>
                );
              })}
            </Stagger>
            <Stagger className="stagger-group">
              {expertise.slice(4).map((item, index) => {
                const Icon = expertiseIcons[index + 4];
                return (
                  <StaggerItem className="card" key={item.title}>
                    <div className="card-icon"><Icon size={20} /></div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <ArrowRight className="card-arrow" size={17} />
                  </StaggerItem>
                );
              })}
            </Stagger>
          </div>
        </RevealGroup>
      </section>

      <section className="section">
        <RevealGroup className="container">
          <SectionHeading eyebrow="03 · Process" title="How I work" />
          <Reveal>
            <ol className="process-grid">
              {processSteps.map((step, index) => (
                <li key={step.title}>
                  <span>0{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </RevealGroup>
      </section>

      <section className="section section-tinted">
        <RevealGroup className="container">
          <SectionHeading
            eyebrow="04 · Experience"
            title="Two roles, one clear path."
          />
          <Stagger className="experience-preview">
            {experiences.map((item) => (
              <StaggerItem className="experience-card" key={item.company}>
                <span className="date">{item.employment}</span>
                <h3>{item.position}</h3>
                <p>{item.company} · {item.location}</p>
                <p>{item.overview}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <Link className="button button-secondary" href="/experience">
            View complete experience <ArrowRight size={17} />
          </Link>
        </RevealGroup>
      </section>

      <section className="section">
        <RevealGroup className="container">
          <SectionHeading
            eyebrow="05 · Tools"
            title="Tools I use professionally"
          />
          <div className="tools-grid">
            {tools?.skills.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        </RevealGroup>
      </section>

      <section className="cta-section">
        <RevealGroup className="container">
          <div className="cta-panel">
            <div>
              <span className="eyebrow">Start a conversation</span>
              <h2>Let&apos;s build sustainable digital growth.</h2>
              <p>Contact me about SEO, digital marketing, remote work, or freelance work.</p>
            </div>
            <div className="cta-actions">
              <Link className="button button-primary" href="/contact">
                Contact me <ArrowRight size={17} />
              </Link>
              <a
                className="button button-secondary"
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </RevealGroup>
      </section>
      </main>
    </MotionProvider>
  );
}
