import { useRouter } from "next/router";
import { useLocale, useTranslations } from "next-intl";

import { Button } from "./ui/button";

const LOCALES = ["id", "en"] as const;
type SupportedLocale = (typeof LOCALES)[number];

export default function LocaleSwitcher() {
  const activeLocale = useLocale() === "id" ? "id" : "en";
  const router = useRouter();
  const t = useTranslations("LocaleSwitcher");

  const handleSwitch = (targetLocale: SupportedLocale) => {
    if (targetLocale === activeLocale) return;
    const { pathname, query, asPath } = router;
    const asPathWithoutLocale =
      asPath.replace(/^\/(?:id|en)(?=\/|$)/, "") || "/";

    router.replace({ pathname, query }, asPathWithoutLocale, {
      locale: targetLocale,
      scroll: false,
    });
  };

  return (
    // biome-ignore lint/a11y/useSemanticElements: This labeled group contains toggle buttons, not form controls.
    <div
      role="group"
      aria-label={t("label")}
      className="inline-flex h-9 items-center gap-0.5 rounded-xl border border-border/70 bg-background/80 p-0.5 shadow-sm"
    >
      {LOCALES.map((locale) => {
        const isActive = locale === activeLocale;

        return (
          <Button
            key={locale}
            type="button"
            variant="ghost"
            size="sm"
            aria-label={t(locale)}
            aria-pressed={isActive}
            onClick={() => handleSwitch(locale)}
            className={`h-8 min-w-8 cursor-pointer rounded-lg px-2 text-[11px] font-semibold tracking-wide transition-colors ${
              isActive
                ? "bg-accent text-accent-foreground shadow-sm hover:bg-accent"
                : "text-muted-foreground hover:bg-accent hover:text-foreground"
            }`}
          >
            {locale.toUpperCase()}
          </Button>
        );
      })}
    </div>
  );
}
