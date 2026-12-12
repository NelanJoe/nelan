import Head from "next/head";
import { useRouter } from "next/router";
import { useTranslations } from "next-intl";
import { getCanonicalUrl, getSiteUrl } from "@/lib/site-url";

export default function MetaData({
  title,
  description,
}: {
  title?: string;
  description?: string;
}) {
  const t = useTranslations("Site");
  const router = useRouter();
  const pageTitle = title ? `${title} | ${t("title")}` : t("title");
  const metaDescription = description || t("description");
  const canonicalUrl = getCanonicalUrl(
    getSiteUrl(),
    router.asPath,
    router.locale,
    router.defaultLocale,
  );

  return (
    <Head>
      <title>{pageTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="author" content={t("author")} />
      <link rel="icon" type="image/svg+xml" href="/logo.svg" />
      <link rel="canonical" href={canonicalUrl} />

      {/* OPEN GRAPH (Untuk Preview di WA/Medsos) */}
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:image" content="/logo.svg" />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonicalUrl} />
    </Head>
  );
}
