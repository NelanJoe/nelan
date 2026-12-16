// biome-ignore-all lint/security/noDangerouslySetInnerHtml: JSON-LD is serialized and escapes "<" before embedding.
import Head from "next/head";
import { useRouter } from "next/router";
import { useTranslations } from "next-intl";
import { getAlternateUrls, getCanonicalUrl, getSiteUrl } from "@/lib/site-url";

export default function MetaData({
  title,
  description,
  image,
  type = "website",
  jsonLd,
}: {
  title?: string;
  description?: string;
  image?: string;
  type?: "website" | "article";
  jsonLd?: Record<string, unknown>;
}) {
  const t = useTranslations("Site");
  const router = useRouter();
  const pageTitle = title ? `${title} | ${t("title")}` : t("title");
  const metaDescription = description || t("description");
  const siteUrl = getSiteUrl();
  const canonicalUrl = getCanonicalUrl(
    siteUrl,
    router.asPath,
    router.locale,
    router.defaultLocale,
  );
  const alternateUrls = getAlternateUrls(
    siteUrl,
    router.asPath,
    router.locales,
    router.defaultLocale,
  );
  const imageUrl = new URL(image || "/logo.svg", siteUrl).toString();
  const locale = router.locale === "id" ? "id_ID" : "en_US";

  return (
    <Head>
      <title>{pageTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="author" content={t("author")} />
      <meta name="robots" content="index, follow" />
      <link rel="icon" type="image/svg+xml" href="/logo.svg" />
      <link rel="canonical" href={canonicalUrl} />
      {Object.entries(alternateUrls).map(([language, href]) => (
        <link key={language} rel="alternate" hrefLang={language} href={href} />
      ))}
      <link rel="alternate" hrefLang="x-default" href={alternateUrls.en} />

      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:alt" content={title || t("title")} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content={t("title")} />
      <meta property="og:locale" content={locale} />
      {router.locale === "id" ? (
        <meta property="og:locale:alternate" content="en_US" />
      ) : (
        <meta property="og:locale:alternate" content="id_ID" />
      )}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={imageUrl} />

      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      ) : null}
    </Head>
  );
}
