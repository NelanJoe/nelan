interface SiteUrlEnvironment {
  publicSiteUrl?: string;
  netlifyUrl?: string;
  vercelProductionUrl?: string;
  vercelUrl?: string;
  nodeEnv?: string;
}

export function resolveSiteUrl({
  publicSiteUrl,
  netlifyUrl,
  vercelProductionUrl,
  vercelUrl,
  nodeEnv,
}: SiteUrlEnvironment): string {
  const configuredUrl =
    publicSiteUrl?.trim() ||
    netlifyUrl?.trim() ||
    (vercelProductionUrl && `https://${vercelProductionUrl}`) ||
    (vercelUrl && `https://${vercelUrl}`) ||
    (nodeEnv === "development" ? "http://localhost:3000" : undefined);

  if (!configuredUrl) {
    throw new Error(
      "Set NEXT_PUBLIC_SITE_URL or provide a hosting platform URL for production builds",
    );
  }

  const url = new URL(configuredUrl);
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("The site URL must use HTTP or HTTPS");
  }

  return url.origin;
}

export function getSiteUrl(): string {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (!siteUrl) {
    throw new Error("NEXT_PUBLIC_SITE_URL is missing from the Next.js config");
  }

  return siteUrl;
}

export function getCanonicalUrl(
  siteUrl: string,
  asPath: string,
  locale?: string,
  defaultLocale?: string,
): string {
  const pathname = asPath.split(/[?#]/, 1)[0] || "/";
  const localizedPath =
    locale && locale !== defaultLocale
      ? `/${locale}${pathname.startsWith("/") ? pathname : `/${pathname}`}`
      : pathname;

  return new URL(localizedPath, siteUrl).toString();
}

export function getAlternateUrls(
  siteUrl: string,
  asPath: string,
  locales: readonly string[] = ["id", "en"],
  defaultLocale = "en",
): Record<string, string> {
  const pathname = asPath.split(/[?#]/, 1)[0] || "/";
  const unlocalizedPath = pathname.replace(/^\/(id|en)(?=\/|$)/, "") || "/";

  return Object.fromEntries(
    locales.map((locale) => [
      locale,
      new URL(
        locale === defaultLocale
          ? unlocalizedPath
          : `/${locale}${unlocalizedPath === "/" ? "" : unlocalizedPath}`,
        siteUrl,
      ).toString(),
    ]),
  );
}
