import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { extname, join, relative, resolve } from "node:path";

const root = resolve(".");
const outDir = join(root, "out");
const siteUrl = "https://www.sachingyawali.com.np";
const failures = [];

function fail(message) {
  failures.push(message);
}

function walk(directory) {
  return readdirSync(directory).flatMap((name) => {
    const path = join(directory, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

function decode(value) {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function attribute(tag, name) {
  const match = tag.match(
    new RegExp(`\\b${name}\\s*=\\s*(?:["']([^"']*)["']|([^\\s>]+))`, "i"),
  );
  return match ? decode(match[1] ?? match[2]) : null;
}

function routeForFile(file) {
  const path = relative(outDir, file).replaceAll("\\", "/");
  if (path === "index.html") return "/";
  if (path.endsWith("/index.html")) {
    return `/${path.slice(0, -"index.html".length)}`;
  }
  return `/${path}`;
}

function fileForUrl(url) {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(url, siteUrl).pathname);
  } catch {
    return null;
  }
  if (pathname === "/") return join(outDir, "index.html");
  if (extname(pathname)) return join(outDir, pathname.slice(1));
  return join(outDir, pathname.slice(1), "index.html");
}

function normalizeRoute(url) {
  const pathname = new URL(url, siteUrl).pathname;
  return pathname.replace(/\/+$/, "") || "/";
}

function hasType(data, type) {
  const types = Array.isArray(data["@type"])
    ? data["@type"]
    : [data["@type"]];
  return types.includes(type);
}

if (!existsSync(outDir)) {
  fail("out/ directory is missing; run npm run build first");
} else {
  const htmlFiles = walk(outDir).filter((file) => file.endsWith(".html"));
  const htmlRoutes = new Map(
    htmlFiles.map((file) => [routeForFile(file), readFileSync(file, "utf8")]),
  );
  const titles = new Map();
  const descriptions = new Map();

  if (!existsSync(join(outDir, "404.html"))) {
    fail("out/404.html was not generated");
  }

  for (const [route, html] of htmlRoutes) {
    if (
      route === "/404.html" ||
      route === "/404/" ||
      route === "/_not-found/"
    ) {
      continue;
    }

    const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    const title = titleMatch ? decode(titleMatch[1]).trim() : "";
    if (!title) fail(`${route}: missing title`);
    if (title && titles.has(title)) {
      fail(`${route}: duplicate title "${title}" (also ${titles.get(title)})`);
    } else if (title) titles.set(title, route);

    const metaTags = html.match(/<meta\b[^>]*>/gi) ?? [];
    const descriptionTag = metaTags.find((tag) =>
      /(?:^|\s)name=["']description["']/i.test(tag),
    );
    const description = descriptionTag
      ? attribute(descriptionTag, "content")
      : null;
    if (!description) fail(`${route}: missing description`);
    if (description && descriptions.has(description)) {
      fail(
        `${route}: duplicate description (also ${descriptions.get(description)})`,
      );
    } else if (description) descriptions.set(description, route);

    const h1Count = (html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi) ?? []).length;
    if (h1Count !== 1) fail(`${route}: expected exactly one H1, found ${h1Count}`);

    const linkTags = html.match(/<link\b[^>]*>/gi) ?? [];
    const canonicalTag = linkTags.find((tag) =>
      (attribute(tag, "rel") ?? "").split(/\s+/).includes("canonical"),
    );
    const canonical = canonicalTag ? attribute(canonicalTag, "href") : null;
    if (!canonical || !/^https:\/\/www\.sachingyawali\.com\.np(?:\/|$)/.test(canonical)) {
      fail(`${route}: missing absolute canonical`);
    }

    const expectedPageUrl = `${siteUrl}${route}`;
    const openGraphUrlTag = metaTags.find(
      (tag) => attribute(tag, "property") === "og:url",
    );
    const openGraphUrl = openGraphUrlTag
      ? attribute(openGraphUrlTag, "content")
      : null;
    if (openGraphUrl !== expectedPageUrl) {
      fail(`${route}: og:url must be ${expectedPageUrl}`);
    }

    const openGraphImageTag = metaTags.find(
      (tag) => attribute(tag, "property") === "og:image",
    );
    const openGraphImage = openGraphImageTag
      ? attribute(openGraphImageTag, "content")
      : null;
    if (openGraphImage !== `${siteUrl}/images/og.png`) {
      fail(`${route}: og:image must use the www site URL`);
    }

    for (const imageTag of html.match(/<img\b[^>]*>/gi) ?? []) {
      if (!attribute(imageTag, "alt")) {
        fail(`${route}: image missing alt`);
      }
    }

    const jsonLdScripts = html.match(
      /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
    ) ?? [];
    const jsonLd = [];
    for (const script of jsonLdScripts) {
      const body = script.replace(/^<script\b[^>]*>|<\/script>$/gi, "");
      try {
        jsonLd.push(JSON.parse(decode(body)));
      } catch {
        fail(`${route}: invalid JSON-LD`);
      }
    }

    if (!jsonLd.some((data) => hasType(data, "Person"))) {
      fail(`${route}: missing Person JSON-LD`);
    }
    if (!jsonLd.some((data) => hasType(data, "WebSite"))) {
      fail(`${route}: missing WebSite JSON-LD`);
    }
    if (!jsonLd.some((data) => hasType(data, "WebPage"))) {
      fail(`${route}: missing WebPage JSON-LD`);
    }
    if (route === "/about/") {
      if (!jsonLd.some((data) => hasType(data, "ProfilePage"))) {
        fail("/about/: missing ProfilePage JSON-LD");
      }
    }
    if (route !== "/") {
      if (!jsonLd.some((data) => hasType(data, "BreadcrumbList"))) {
        fail(`${route}: missing BreadcrumbList JSON-LD`);
      }
    }
    if (route.startsWith("/blog/") && route !== "/blog/") {
      if (!jsonLd.some((data) => hasType(data, "BlogPosting"))) {
        fail(`${route}: missing BlogPosting JSON-LD`);
      }
    }

    for (const anchorTag of html.match(/<a\b[^>]*>/gi) ?? []) {
      const href = attribute(anchorTag, "href");
      if (!href) continue;
      if (href.includes("/case-studies") || href.includes("case-studies")) {
        fail(`${route}: link to case-studies route`);
      }
      if (href.startsWith("#")) {
        const anchor = decodeURIComponent(href.slice(1));
        if (!html.includes(`id="${anchor}"`)) {
          fail(`${route}: broken anchor ${href}`);
        }
        continue;
      }
      if (/^(mailto|tel):/.test(href)) continue;

      let url;
      try {
        url = new URL(href, siteUrl);
      } catch {
        fail(`${route}: invalid link ${href}`);
        continue;
      }
      if (url.hostname === "www.linkedin.com") continue;
      if (
        url.hostname !== "www.sachingyawali.com.np" &&
        url.hostname !== "localhost"
      ) {
        fail(`${route}: non-site URL ${href}`);
        continue;
      }
      if (url.hostname === "sachingyawali.com.np" || url.protocol !== "https:") {
        fail(`${route}: invalid self URL ${href}`);
      }
      const targetFile = fileForUrl(url);
      if (!targetFile || !existsSync(targetFile)) {
        fail(`${route}: broken internal link ${href}`);
      } else if (url.hash) {
        const anchor = decodeURIComponent(url.hash.slice(1));
        const targetHtml = readFileSync(targetFile, "utf8");
        if (!targetHtml.includes(`id="${anchor}"`)) {
          fail(`${route}: broken internal anchor ${href}`);
        }
      }
    }
  }

  const person = [...htmlRoutes.values()]
    .flatMap((html) =>
      (html.match(
        /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi,
      ) ?? []).map((script) =>
        JSON.parse(
          decode(script.replace(/^<script\b[^>]*>|<\/script>$/gi, "")),
        ),
      ),
    )
    .find((data) => hasType(data, "Person"));
  if (!person) {
    fail("missing Person JSON-LD");
  } else {
    if (person.image !== `${siteUrl}/images/og.png`) {
      fail("Person image must point to /images/og.png");
    }
    if (
      !Array.isArray(person.sameAs) ||
      person.sameAs.length !== 1 ||
      new URL(person.sameAs[0]).hostname !== "www.linkedin.com"
    ) {
      fail("Person sameAs must contain LinkedIn only");
    }
  }

  const sitemapPath = join(outDir, "sitemap.xml");
  if (!existsSync(sitemapPath)) {
    fail("out/sitemap.xml is missing");
  } else {
    const sitemap = readFileSync(sitemapPath, "utf8");
    const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
      (match) => decode(match[1]),
    );
    const lastmods = [...sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map(
      (match) => match[1],
    );
    if (locations.length !== lastmods.length) {
      fail("sitemap has missing lastmod values");
    }
    for (const lastmod of lastmods) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(lastmod) || Number.isNaN(Date.parse(lastmod))) {
        fail(`invalid sitemap lastmod ${lastmod}`);
      }
    }
    const expectedRoutes = [...htmlRoutes.keys()].filter(
      (route) =>
        route !== "/404.html" &&
        route !== "/_not-found/" &&
        route !== "/404/",
    );
    const sitemapRoutes = locations.map(normalizeRoute);
    for (const route of expectedRoutes) {
      if (!sitemapRoutes.includes(normalizeRoute(route))) {
        fail(`sitemap missing real route ${route}`);
      }
    }
    for (const route of sitemapRoutes) {
      if (!expectedRoutes.map(normalizeRoute).includes(route)) {
        fail(`sitemap contains non-indexable route ${route}`);
      }
    }
  }

  const robotsPath = join(outDir, "robots.txt");
  if (!existsSync(robotsPath)) {
    fail("out/robots.txt is missing");
  } else {
    const robots = readFileSync(robotsPath, "utf8");
    if (!robots.includes(`Sitemap: ${siteUrl}/sitemap.xml`)) {
      fail("robots.txt does not point to the live sitemap");
    }
  }

  const notFound = htmlRoutes.get("/404.html");
  if (
    !notFound ||
    !/<meta\b[^>]*name=["']robots["'][^>]*content=["']noindex,\s*nofollow["']/i.test(
      notFound,
    )
  ) {
    fail("404 page is missing noindex,nofollow");
  }

  const ogPath = join(outDir, "images", "og.png");
  if (!existsSync(ogPath)) {
    fail("out/images/og.png is missing");
  } else {
    const buffer = readFileSync(ogPath);
    const width = buffer.readUInt32BE(16);
    const height = buffer.readUInt32BE(20);
    if (width !== 1200 || height !== 630) {
      fail(`OG image is ${width}x${height}, expected 1200x630`);
    }
  }
}

if (failures.length) {
  console.error(`SEO check failed (${failures.length}):`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("SEO check passed");
