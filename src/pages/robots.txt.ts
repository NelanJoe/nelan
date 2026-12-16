import type { GetServerSideProps } from "next";
import { getSiteUrl } from "@/lib/site-url";

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  const sitemapUrl = new URL("/sitemap.xml", getSiteUrl()).toString();
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader(
    "Cache-Control",
    "public, s-maxage=3600, stale-while-revalidate",
  );
  res.write(`User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`);
  res.end();
  return { props: {} };
};

export default function RobotsTxt() {
  return null;
}
