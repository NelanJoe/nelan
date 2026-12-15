import type { GetServerSideProps } from "next";
import { allPosts } from "content-collections";
import { getSiteUrl } from "@/lib/site-url";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const siteUrl = getSiteUrl();
  const routes = ["/", "/projects", "/blog", "/contact"];
  const urls = routes.flatMap((route) =>
    ["en", "id"].map((locale) => {
      const path =
        locale === "en" ? route : `/id${route === "/" ? "" : route}`;
      return { locale, path };
    }),
  );

  for (const post of allPosts) {
    const path =
      post.locale === "en"
        ? `/blog/${post.slug}`
        : `/id/blog/${post.slug}`;
    urls.push({ locale: post.locale, path });
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls
  .map(({ locale, path }) => {
    const url = new URL(path, siteUrl).toString();
    const alternateIdPath =
      locale === "id"
        ? path
        : `/id${path === "/" ? "" : path}`;
    const alternateEnPath =
      locale === "id"
        ? path.replace(/^\/id/, "") || "/"
        : path;

    return `  <url>
    <loc>${escapeXml(url)}</loc>
    <xhtml:link rel="alternate" hreflang="id" href="${escapeXml(new URL(alternateIdPath, siteUrl).toString())}" />
    <xhtml:link rel="alternate" hreflang="en" href="${escapeXml(new URL(alternateEnPath, siteUrl).toString())}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(new URL(alternateEnPath, siteUrl).toString())}" />
  </url>`;
  })
  .join("\n")}
</urlset>`;

  res.setHeader("Content-Type", "application/xml; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=3600, stale-while-revalidate");
  res.write(xml);
  res.end();
  return { props: {} };
};

export default function SitemapXml() {
  return null;
}
