import { NextResponse } from "next/server";
import { publishedProperties } from "@/lib/properties";
import { seoPageList } from "@/lib/seo-pages";
import { absoluteUrl } from "@/lib/site";

export function GET() {
  const urls = [
    { loc: absoluteUrl("/"), changefreq: "weekly", priority: "1.0" },
    { loc: absoluteUrl("/about"), changefreq: "monthly", priority: "0.8" },
    { loc: absoluteUrl("/properties"), changefreq: "weekly", priority: "0.9" },
    ...publishedProperties.map((property) => ({
      loc: absoluteUrl(`/properties/${property.slug}`),
      changefreq: "monthly",
      priority: property.isComingSoon ? "0.75" : "0.9",
    })),
    ...seoPageList.map((page) => ({
      loc: absoluteUrl(page.path),
      changefreq: "monthly",
      priority: "0.8",
    })),
    { loc: absoluteUrl("/privacy-policy"), changefreq: "yearly", priority: "0.3" },
    { loc: absoluteUrl("/terms"), changefreq: "yearly", priority: "0.3" },
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map(
      (url) => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`,
    )
    .join("\n")}\n</urlset>`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml",
    },
  });
}

