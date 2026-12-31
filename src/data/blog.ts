import type { Article } from "./types";

export const articles: Article[] = [
  {
    slug: "technical-seo-audit-practical-guide",
    title: "Technical SEO Audit: A Practical Order of Work",
    excerpt:
      "How to run a technical SEO audit in a sensible order: indexing, crawling, duplication, page experience and prioritisation.",
    category: "Technical SEO",
    author: "Sachin Gyawali",
    date: "2026-12-21",
    updated: "2026-12-21",
    readingTime: "8 min read",
    relatedArticle: "keyword-research-search-intent",
    relatedService: "technical-seo",
    published: true,
    content: `## Start with what Google has indexed

Open the Page indexing report in Google Search Console. Compare the number of indexed pages with the number you want indexed. A big gap in either direction is your first clue. If far more pages are indexed than you expected, look for filter URLs, parameter pages or old test pages. If fewer, look at the reasons Search Console lists, such as "Crawled - currently not indexed" or "Duplicate without user-selected canonical".

Then use URL Inspection on five or six important pages. Check three things: whether the page is indexed, which canonical Google selected, and whether the rendered page shows your main content.

## Crawl the site yourself

Run a crawler such as Screaming Frog on the whole site. Export the results and look for:

- Internal links that return 4xx or 5xx errors
- Redirect chains and redirect loops
- Pages marked noindex by mistake
- Important pages that no internal link reaches
- Missing, duplicated or very long page titles
- Pages with no H1 or more than one

Compare the crawl with Search Console. A page that appears in one and not the other usually points to a linking or sitemap problem.

## Check robots rules and sitemaps

A robots.txt file controls crawling, not indexing. A blocked URL can still appear in results if other pages link to it. To keep a page out of search results, let Google crawl it and use a noindex directive. Blocking it in robots.txt hides the directive from Google.

Your XML sitemap should list only canonical URLs that return a 200 status and that you want indexed. Remove redirected, noindexed and error URLs from it.

## Resolve duplicate versions

Pick one version of every page: one protocol, one hostname and one trailing-slash style. Redirect the others with a 301, set self-referencing canonicals, and link internally to the chosen version only. Check that the www and non-www versions, and HTTP and HTTPS, all end up in the same place.

## Review site structure

Look at how many clicks it takes to reach key pages from the homepage. Important pages buried deep in the site are easy to miss. Make sure navigation, breadcrumbs and contextual links use normal crawlable links, not only scripts. Group related pages so the structure tells search engines which topics matter.

## Review page experience

Core Web Vitals has three measures. The "good" thresholds are an LCP of 2.5 seconds or less, an INP of 200 milliseconds or less and a CLS of 0.1 or less, judged at the 75th percentile of real visits. Prefer field data, such as the Core Web Vitals report in Search Console, over one lab test, because lab tests run on one device in one moment.

When something fails, fix the template, not the single page. A heavy hero image, a render-blocking script or an unsized banner usually affects hundreds of URLs at once.

## Check structured data and mobile rendering

Test your main templates in Google's Rich Results Test, and confirm the markup matches what is visible on the page. Then load the pages on a real phone. Check that text is readable, buttons are easy to tap and nothing is cut off.

## Prioritise before you report

Score every issue on two things: how many important pages it affects, and how hard it is to fix. Indexing blockers and broken key pages come first. Cosmetic warnings can wait or be ignored.

The deliverable is a short, ordered list. For each item, say what is wrong, where, why it matters, how to fix it and how to confirm the fix. After changes go live, request re-inspection of key URLs and watch the indexing and crawl reports over the following weeks.

An audit finds problems. It does not promise rankings. What it can do is remove obstacles so the content you publish has a fair chance to be found.

If you want a structured review of your own site, see my [technical SEO service](https://www.sachingyawali.com.np/services/#technical-seo).`,
  },
  {
    slug: "keyword-research-search-intent",
    title: "Keyword Research That Starts With Search Intent",
    excerpt:
      "A simple keyword research process: collect real queries, read the results page, group by intent and map each group to one URL.",
    category: "Keyword Research",
    author: "Sachin Gyawali",
    date: "2026-12-21",
    updated: "2026-12-21",
    readingTime: "8 min read",
    relatedArticle: "technical-seo-audit-practical-guide",
    relatedService: "keyword-research",
    published: true,
    content: `## Collect real queries

If the site already has history, begin with the Performance report in Google Search Console. It shows the queries people actually used to see your pages, with impressions, clicks and average position. Add ideas from Google Keyword Planner and Semrush, then ask sales or support staff what customers say in their own words. Those phrases are often missing from keyword tools.

Put everything in one sheet. Do not filter yet.

## Read the results page

Search your most important queries and read what ranks. The results show what Google currently treats as a good answer: how-to guides, product pages, category pages, local map results, videos or comparison articles.

If every result for a query is a step-by-step guide, a sales page is unlikely to compete. If every result is a service page, a long blog post is probably the wrong format. Match the format first, then improve on it.

## Group queries by intent

Sort each query into one of four groups:

- **Informational:** the person wants to learn how something works.
- **Commercial:** the person is comparing options before deciding.
- **Transactional:** the person is ready to buy, book or sign up.
- **Navigational:** the person is looking for a specific brand or page.

Many queries mix intents, so use the results page as the tiebreaker rather than guessing from the words alone.

## Map one group to one URL

Queries that bring up almost the same results usually belong on one page. Splitting them into near-identical pages makes your own URLs compete against each other and dilutes the page's signals.

For each URL, write down:

1. The main query and the intent it serves
2. Two to five supporting queries it should also answer
3. The page type (guide, service page, category page, location page)
4. The next step you want the reader to take

This keyword-to-page map is the most useful thing the research produces. It tells writers what to create and tells you what to update instead.

## Choose by business value, not volume alone

A query with 50 monthly searches from someone ready to enquire can be worth more than a query with 5,000 searches from someone who wants a definition. Rank your opportunities using three questions:

- Would an ideal customer search this?
- Can we answer it better or more credibly than the pages that rank today?
- How strong is the competition, and is the page realistic for our site to rank for?

Treat volume as a rough guide. Keyword tools estimate it, and the numbers differ between tools.

## Check what you already have

Before commissioning new content, look for pages that already get impressions but few clicks. Often the fix is a clearer title, a better match to intent or a few missing sections. Also look for pages that compete for the same query. Merge or differentiate them.

## Build topics, not isolated pages

Group related pages around a subject you can speak about credibly. Link them to each other with descriptive anchor text so that readers and search engines can see how the pieces connect. A small number of well-connected pages that cover a topic properly usually serves readers better than many thin ones.

## Review on a schedule

Search behaviour changes. Every few months, check which queries are rising, which pages have slipped and which intents have shifted. Update the map, then update the pages.

For help turning research into a content plan, see my [keyword research and strategy service](https://www.sachingyawali.com.np/services/#keyword-research). To check that the pages you plan to build can be crawled and indexed, read my [technical SEO audit guide](https://www.sachingyawali.com.np/blog/technical-seo-audit-practical-guide/).`,
  },
  {
    slug: "measure-seo-performance",
    title: "How to Measure SEO Performance Honestly",
    excerpt:
      "Which SEO metrics to track in Search Console and GA4, how to compare periods fairly and how to report decisions, not just charts.",
    category: "Growth Marketing",
    author: "Sachin Gyawali",
    date: "2026-12-21",
    updated: "2026-12-21",
    readingTime: "8 min read",
    relatedArticle: "keyword-research-search-intent",
    relatedService: "growth-strategy",
    published: true,
    content: `## Decide what success means first

Before opening any tool, agree the goal with the people who own the business. It might be enquiries, bookings, calls, sign-ups or downloads. Write it down. Every metric below is only useful if it points toward that goal.

## Use each tool for what it measures

**Google Search Console** shows how your site performs in Google Search: impressions, clicks, click-through rate and average position, by query, page, country and device. It does not tell you what visitors did after they arrived.

**Google Analytics 4** shows what visitors do on the site: sessions, engagement and the actions you mark as key events. It does not show which queries people typed.

The numbers from the two tools will not match exactly, because they count different things in different ways. That is normal. Use Search Console for visibility and GA4 for behaviour and outcomes.

## Separate brand from non-brand

People who search your business or personal name already know you. Their clicks say little about whether SEO is reaching new people. In Search Console, filter queries that contain your brand name and report brand and non-brand separately. Growth in non-brand impressions and clicks is the stronger sign of new visibility.

## Track outcomes, not just traffic

In GA4, mark the actions that matter, such as form submissions, calls, email clicks or resume downloads, as key events. With Google Tag Manager you can track clicks on buttons and links without changing site code each time. Then look at organic search sessions that led to those events. Visits that never lead to a business result are worth noting, but they are not a win by themselves.

Check that tracking works before judging any result. Submit a test enquiry, confirm the event appears and make sure your own visits are excluded where possible.

## Compare fairly

Many businesses have seasonal demand. Compare the same period with last year where you have the data, and otherwise compare with the previous period of equal length. Search Console keeps about 16 months of data, so export key reports regularly if you want a longer record.

Keep a simple change log: site updates, new pages, tracking changes, campaign launches and known Google updates. When a line moves, the log helps explain why.

## Be careful with averages

Average position can fall when you start to appear for many new, lower-ranking queries, even though that is usually progress. Look at your important pages and key query groups individually, and read the average alongside impressions and clicks.

Click-through rate depends on the type of query, the result layout and your title and description. Compare similar queries, not the whole site at once.

## Watch the pages, not only the totals

List your top pages by clicks and by conversions. Check which pages gained, which lost and what changed on them. Pages with many impressions and few clicks are good candidates for a better title or a closer match to intent. Pages that bring traffic but no outcomes may need a clearer next step.

## Report decisions, not charts

A useful monthly report fits on one page and answers four questions:

1. What changed?
2. What is the most likely reason?
3. What did it mean for enquiries or sales?
4. What will we do next?

Include things that did not work. An honest report builds more trust than a flattering one, and it leads to better decisions.

## Keep expectations realistic

SEO results usually take time to appear, and no one can promise a particular ranking or traffic number. What you can do is measure consistently, fix what the data points to and review the plan on a regular schedule.

If you want help setting up measurement or reviewing performance, see my [digital growth strategy service](https://www.sachingyawali.com.np/services/#seo-audits). To plan which pages to improve, start with my guide to [keyword research and search intent](https://www.sachingyawali.com.np/blog/keyword-research-search-intent/).`,
  },
];
