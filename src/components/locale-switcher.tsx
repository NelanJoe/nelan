import { useRouter } from "next/router";
import { useLocale } from "next-intl";
import { Button } from "./ui/button";


const LOCALE_LABELS: Record<"en" | "id", string> = {
  en: "En",
  id: "Id",
};

export default function LocaleSwitcher() {
  const locale = useLocale();
  const router = useRouter();

  const targetLocale = locale === "id" ? "en" : "id";

  const handleSwitch = () => {
    const { pathname, query, asPath } = router;

    const asPathWithoutLocale = asPath.replace(new RegExp(`^/${locale}`), "") || "";

    router.replace({ pathname, query }, asPathWithoutLocale, {
      locale: targetLocale,
      scroll: false,
    });
  };

  return (
    <div>
      <Button variant="outline" size="sm" onClick={handleSwitch}>
        {LOCALE_LABELS[targetLocale]}
      </Button>
    </div>
  );
}
