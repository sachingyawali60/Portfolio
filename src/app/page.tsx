import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ChevronDown } from "lucide-react";
import { CountUp } from "@/components/count-up";
import { HeroActions, HeroCopy, HeroHeadline, HeroPortrait } from "@/components/hero-motion";
import { JsonLd } from "@/components/json-ld";
import { MotionProvider } from "@/components/motion-provider";
import { Reveal, RevealGroup, SectionHeading } from "@/components/reveal";
import { ResumeLink } from "@/components/resume-link";
import { Stagger, StaggerItem } from "@/components/stagger";
import { about } from "@/data/about";
import { experiences } from "@/data/experience";
import { expertise } from "@/data/expertise";
import { media } from "@/data/media";
import { personal } from "@/data/personal";
import { skillGroups } from "@/data/skills";
import { createWebPageSchema } from "@/lib/json-ld";

export default function Home() {
  const tools = skillGroups.find((group) => group.title === "Analytics and Tools");
  const pageSchema = createWebPageSchema(
    "Sachin Gyawali | SEO & Growth Marketing Specialist",
    "Sachin Gyawali is an SEO and growth marketing specialist in Nepal with experience in technical SEO, content strategy, analytics, Google Ads, and Meta Ads.",
    "",
  );

  return (
    <MotionProvider>
      <main className="home-page">
        <JsonLd data={pageSchema} />
        <section className="home-hero">
          <div className="container home-hero-grid">
            <div className="home-hero-copy">
              <span className="hero-kicker">
                <span className="hero-role">{personal.title}</span>
                <span className="hero-kicker-separator" aria-hidden="true">·</span>
                <span className="hero-location">{personal.location}</span>
              </span>
              <HeroHeadline lines={["Make search ", "work harder"]} />
              <HeroCopy>
                <div className="hero-copy">
                  <p className="hero-intro-full">{personal.intro}</p>
                  <p className="hero-intro-mobile">
                    I connect search, content, and paid media with intent.
                  </p>
                  <div className="availability-row">
                    <span className="availability-dot" aria-hidden="true" />
                    <span>{personal.availabilityLabel}</span>
                    <strong>{personal.availability}</strong>
                  </div>
                </div>
              </HeroCopy>
              <HeroActions>
                <Link className="button button-primary" href="/contact">
                  Let&apos;s work together <ArrowRight size={17} aria-hidden="true" />
                </Link>
                <div className="hero-links">
                  <Link className="button button-quiet" href="/experience">
                    View experience <ArrowRight size={17} aria-hidden="true" />
                  </Link>
                  <ResumeLink href={media.resume} className="resume-text-link hero-resume-link" />
                </div>
              </HeroActions>
            </div>

            <div className="home-hero-visual">
              <HeroPortrait>
                <Image
                  src={media.portrait.src}
                  width={media.portrait.width}
                  height={media.portrait.height}
                  alt={media.portrait.alt}
                  sizes="(max-width: 767px) 78vw, (max-width: 1199px) 38vw, 34vw"
                  preload
                  fetchPriority="high"
                />
              </HeroPortrait>
              <div className="portrait-caption">
                <span>SEO <i /> CONTENT <i /> PAID MEDIA</span>
                <span>{personal.location}</span>
              </div>
            </div>
          </div>
          <a className="hero-scroll-link" href="#about">
            Scroll to explore <ArrowDown size={15} aria-hidden="true" />
          </a>
        </section>

        <section className="stats-row" aria-label="Professional experience">
          <div className="container stats-grid">
            <div><CountUp to={4} suffix="+" /><span>years in SEO</span></div>
            <div><CountUp to={1.5} suffix="+" decimals={1} /><span>years in Meta Ads</span></div>
            <div><CountUp to={1.5} suffix="+" decimals={1} /><span>years in Google Ads</span></div>
          </div>
        </section>

        <section className="section home-about" id="about">
          <RevealGroup className="container home-about-grid">
            <Reveal className="home-about-visual">
              <Image
                src={media.outdoor.src}
                width={media.outdoor.width}
                height={media.outdoor.height}
                alt={media.outdoor.alt}
                sizes="(max-width: 767px) 88vw, (max-width: 1199px) 42vw, 34vw"
                loading="lazy"
              />
              <span className="image-index">KATHMANDU, NEPAL <i /> 27°43&apos;N</span>
            </Reveal>
            <div className="home-about-copy">
              <SectionHeading eyebrow="01 / A little about me" title="Curiosity, clarity, and work that compounds." />
              <Reveal>
                <div className="prose">
                  <p>{about.introduction}</p>
                  <p>{about.careerJourney[0].text}</p>
                  <Link className="inline-link" href="/about">
                    More about Sachin <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </RevealGroup>
        </section>

        <section className="section home-expertise">
          <RevealGroup className="container">
            <div className="section-intro-row">
              <SectionHeading
                eyebrow="02 / What I do"
                title="Find the signal. Build from there."
                description="A practical mix of organic search, content, and paid media—focused on the work that moves a business forward."
              />
              <span className="section-side-note">RESEARCH <i /> EXECUTION <i /> MEASUREMENT</span>
            </div>
            <Stagger className="expertise-list">
              {expertise.map((item, index) => (
                <StaggerItem className="expertise-item" key={item.title}>
                  <span className="expertise-number">0{index + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <ArrowRight className="expertise-arrow" size={17} aria-hidden="true" />
                </StaggerItem>
              ))}
            </Stagger>
            <div className="expertise-accordion">
              {expertise.map((item, index) => (
                <details className="expertise-disclosure" key={item.title}>
                  <summary>
                    <span className="expertise-number">0{index + 1}</span>
                    <span>{item.title}</span>
                    <ChevronDown size={18} aria-hidden="true" />
                  </summary>
                  <p>{item.description}</p>
                </details>
              ))}
            </div>
          </RevealGroup>
        </section>

        <section className="section home-experience" id="experience">
          <RevealGroup className="container">
            <div className="experience-heading-row">
              <SectionHeading
                eyebrow="03 / Experience"
                title="A career built across search and growth."
              />
              <Link className="inline-link" href="/experience">
                Full experience <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div className="home-timeline">
              <Stagger className="home-timeline-list">
                {experiences.map((item, index) => (
                  <StaggerItem className="home-timeline-item" key={item.company}>
                    <span className="timeline-index">0{index + 1}</span>
                    <div className="timeline-role">
                      <span className="timeline-date">{item.employment}</span>
                      <h3>{item.position}</h3>
                    </div>
                    <div className="timeline-detail">
                      <strong>{item.company}</strong>
                      <p>{item.overview}</p>
                    </div>
                    <ArrowRight className="timeline-arrow" size={18} aria-hidden="true" />
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </RevealGroup>
        </section>

        <section className="section home-tools">
          <RevealGroup className="container home-tools-grid">
            <SectionHeading
              eyebrow="04 / In my toolkit"
              title="Tools for thoughtful decisions."
              description="The platforms I use to research, measure, and improve digital performance."
            />
            <Reveal>
              <div className="tool-list">
                {tools?.skills.map((tool, index) => (
                  <span key={tool}><i>0{index + 1}</i>{tool}</span>
                ))}
              </div>
            </Reveal>
          </RevealGroup>
        </section>

        <section className="home-contact">
          <RevealGroup className="container contact-panel">
            <span className="eyebrow">Have a good challenge?</span>
            <div className="contact-panel-main">
              <h2>Let&apos;s make the next move count.</h2>
              <div className="contact-panel-action">
                <p>Open to remote and freelance work.</p>
                <Link className="button button-primary" href="/contact">
                  Let&apos;s work together <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </RevealGroup>
        </section>
      </main>
    </MotionProvider>
  );
}
