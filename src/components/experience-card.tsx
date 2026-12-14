import { Building2Icon, CalendarRangeIcon } from "lucide-react";
import type { Experience } from "@/types";
import { useTranslations } from "next-intl";

export default function ExperienceCard({
  experience,
}: {
  experience: Experience;
}) {
  const t = useTranslations("Experiences");

  return (
    <article className="relative pb-6 pl-10 last:pb-0 sm:pl-12">
      <div className="bg-accent ring-background absolute top-5 left-px flex size-9 -translate-x-1/2 items-center justify-center rounded-full ring-8">
        <Building2Icon aria-hidden="true" className="size-5" />
      </div>
      <div className="bg-card/70 space-y-4 rounded-xl border p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 space-y-1.5">
            <h3 className="text-lg leading-snug font-semibold sm:text-xl">
              {t(`${experience.id}.title`)}
            </h3>
            <p className="text-muted-foreground text-sm font-medium">
              {experience.company}
            </p>
          </div>
          <div className="bg-muted text-muted-foreground inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium">
            <CalendarRangeIcon aria-hidden="true" className="size-3.5" />
            <span>{t(`${experience.id}.date`)}</span>
          </div>
        </div>
        <p className="text-muted-foreground border-t pt-3 text-sm leading-6 text-pretty">
          {t(`${experience.id}.description`)}
        </p>
      </div>
    </article>
  );
}
