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
      <div className="absolute top-5 left-px flex size-9 -translate-x-1/2 items-center justify-center rounded-full bg-accent ring-8 ring-background">
        <Building2Icon aria-hidden="true" className="size-5" />
      </div>
      <div className="space-y-4 rounded-xl border bg-card/70 p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 space-y-1.5">
            <h3 className="text-lg leading-snug font-semibold sm:text-xl">
              {t(`${experience.id}.title`)}
            </h3>
            <p className="text-sm font-medium text-muted-foreground">
              {experience.company}
            </p>
          </div>
          <div className="inline-flex w-fit items-center gap-1.5 rounded-full bg-muted px-2.5 py-1.5 text-xs font-medium text-muted-foreground">
            <CalendarRangeIcon aria-hidden="true" className="size-3.5" />
            <span>{t(`${experience.id}.date`)}</span>
          </div>
        </div>
        <p className="border-t pt-3 text-sm leading-6 text-pretty text-muted-foreground">
          {t(`${experience.id}.description`)}
        </p>
      </div>
    </article>
  );
}
