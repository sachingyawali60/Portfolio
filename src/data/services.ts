import type { Service } from "./types";

export const services: Service[] = [
  {
    id: "technical-seo",
    title: "Technical SEO",
    description: "Review and improve the technical foundations that help search engines discover, interpret, and access important pages efficiently.",
    focus: ["Crawlability", "Indexation", "Website architecture", "Page speed", "Mobile optimization", "Core Web Vitals"],
  },
  {
    id: "on-page-seo",
    title: "On-Page SEO",
    description: "Strengthen individual pages through clear structure, relevant content, metadata, internal signals, and alignment with search intent.",
    focus: ["Page optimization", "Metadata", "Heading structure", "Internal linking", "Search intent"],
  },
  {
    id: "off-page-seo",
    title: "Off-Page SEO",
    description: "Support long-term authority and relevance through responsible link-building strategy, outreach planning, and external relevance analysis.",
    focus: ["Link-building strategy", "Authority analysis", "Competitor backlinks", "Outreach planning"],
  },
  {
    id: "local-seo",
    title: "Local SEO",
    description: "Improve local search visibility through location-focused content, business information consistency, and locally relevant optimization.",
    focus: ["Local visibility", "Location pages", "Search demand", "Business information"],
  },
  {
    id: "seo-audits",
    title: "SEO Audits",
    description: "Conduct structured technical, on-page, content, and search-visibility reviews to identify practical opportunities and priority issues.",
    focus: ["Technical audit", "On-page audit", "Content review", "Competitive analysis", "Prioritized actions"],
  },
  {
    id: "keyword-research",
    title: "Keyword Research",
    description: "Identify relevant search themes and keyword opportunities based on audience intent, topic relevance, competition, and business context.",
    focus: ["Keyword discovery", "Search intent", "Topic mapping", "Competitor research", "Content opportunities"],
  },
  {
    id: "content-seo",
    title: "Content SEO",
    description: "Plan and optimize useful, search-aligned content that supports audience needs while maintaining clear structure and editorial quality.",
    focus: ["Content strategy", "Search-aligned briefs", "Article optimization", "Landing pages", "Content refreshes"],
  },
  {
    id: "google-ads-management",
    title: "Google Ads Management",
    description: "Plan, manage, and review Google Ads activity around relevant search demand, lead-generation priorities, and ongoing campaign optimization.",
    focus: ["Campaign setup", "Search targeting", "Keyword management", "Campaign review", "Performance reporting"],
  },
  {
    id: "meta-ads-management",
    title: "Meta Ads Management",
    description: "Develop and manage Meta advertising activity across Facebook and Instagram, with structured targeting, creative coordination, and reporting.",
    focus: ["Audience strategy", "Campaign management", "Facebook Ads", "Instagram Ads", "Lead-generation support"],
  },
];
