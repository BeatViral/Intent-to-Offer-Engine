import { writeFileSync } from "node:fs";

const rawSiteUrl =
  process.env.SITE_URL ??
  process.env.VITE_SITE_URL ??
  "https://beatviral.github.io/Intent-to-Offer-Engine/";
const siteUrl = rawSiteUrl.endsWith("/") ? rawSiteUrl : `${rawSiteUrl}/`;

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>
  <url>
    <loc>${siteUrl}agent/aspen-capabilities.json</loc>
    <changefreq>monthly</changefreq>
    <priority>0.4</priority>
  </url>
  <url>
    <loc>${siteUrl}agent/diagnostic-summary.json</loc>
    <changefreq>monthly</changefreq>
    <priority>0.4</priority>
  </url>
</urlset>
`;

const robots = `User-agent: *
Allow: /

Sitemap: ${siteUrl}sitemap.xml
`;

writeFileSync("public/sitemap.xml", sitemap);
writeFileSync("public/robots.txt", robots);
