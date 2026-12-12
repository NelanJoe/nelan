import type { NextConfig } from "next";
import { withContentCollections } from "@content-collections/next";
import { resolveSiteUrl } from "./src/lib/site-url";

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_SITE_URL: resolveSiteUrl({
      publicSiteUrl: process.env.NEXT_PUBLIC_SITE_URL,
      netlifyUrl: process.env.URL,
      vercelProductionUrl: process.env.VERCEL_PROJECT_PRODUCTION_URL,
      vercelUrl: process.env.VERCEL_URL,
      nodeEnv: process.env.NODE_ENV,
    }),
  },
  allowedDevOrigins: ['127.0.0.1'],
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.pexels.com",
        pathname: "/**",
      },
    ],
  },
  i18n: {
    locales: ["id", "en"],
    defaultLocale: "en",
    localeDetection: false,
  },
};

export default withContentCollections(nextConfig);
