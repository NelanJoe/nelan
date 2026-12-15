import type { GetStaticPropsContext } from "next";
import Link from "next/link";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { Mascot } from "page-mascot";
import { DownloadIcon } from "lucide-react";

import DefaultLayout from "@/layouts/default";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { Button } from "@/components/ui/button";
import ExperienceCard from "@/components/experience-card";
import { EXPERIENCES, PROJECTS } from "@/constants";
import { getMessages } from "@/lib/messages";
import Image from "next/image";
import { getSiteUrl } from "@/lib/site-url";

export default function Home() {
  const t = useTranslations("Index");
  const siteUrl = getSiteUrl();
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Nelan",
    url: siteUrl,
    image: new URL("/logo.svg", siteUrl).toString(),
    jobTitle: "Full Stack Web Developer",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Karawang",
      addressRegion: "West Java",
      addressCountry: "Indonesia",
    },
    sameAs: [
      "https://github.com/nelanjoe",
      "https://www.linkedin.com/in/nelan17/",
      "https://www.instagram.com/nelan_17",
    ],
  };

  return (
    <DefaultLayout
      title={t("meta_title")}
      description={t("about").replace(/<[^>]*>/g, "")}
      jsonLd={personJsonLd}
    >
      <motion.section
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          ease: "easeInOut",
          duration: 0.5,
        }}
        className="space-y-20 py-10"
      >
        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-[140px_minmax(0,1fr)] sm:items-start">
          <div className="sm:row-span-2">
            <Mascot
              directions="/mascots/cap-directions.webp"
              reactions="/mascots/cap-reactions.webp"
            />
          </div>
          <div className="space-y-3">
            <h1 className="animate-in fade-in text-4xl leading-tight font-semibold tracking-tight duration-150 sm:text-5xl">
              {t("name")}
            </h1>
            <p className="text-muted-foreground text-lg font-medium">
              {t("tagline")}
            </p>
            <p className="text-muted-foreground max-w-2xl text-base leading-7 text-pretty">
              {t.rich("about", {
                highlight: (chunks) => (
                  <span className="bg-underline relative inline-block bg-transparent transition-colors duration-300 before:absolute before:bottom-0 before:left-0 before:h-1 before:w-full before:bg-indigo-500 hover:bg-indigo-200 before:dark:bg-indigo-400">
                    {chunks}
                  </span>
                ),
              })}
            </p>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="mt-1 h-11 w-fit"
            >
              <Link
                href="/resume/Nelan-CV.pdf"
                download="Nelan-CV.pdf"
                aria-label={t("resume_download_label")}
              >
                <DownloadIcon aria-hidden="true" />
                {t("resume_download")}
              </Link>
            </Button>
          </div>
        </div>

        {/* Projects Section */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg leading-relaxed font-semibold">
              {t("projects_title")}
            </h2>
            <Button variant="ghost" asChild>
              <Link href="/projects">{t("see_more")}</Link>
            </Button>
          </div>

          <BentoGrid>
            {PROJECTS.slice(0, 3).map((project) => (
              <BentoGridItem
                key={project.id}
                title={project.title}
                href={project.href}
                className={project.className}
                description={project.description}
                cover={
                  <Image
                    src={project.cover}
                    alt={project.title}
                    width={500}
                    height={300}
                    loading="eager"
                    className="h-full w-full object-cover object-center"
                  />
                }
                badge={
                  <div className="flex flex-wrap gap-2">
                    {project.tags?.map((tag, idx) => (
                      <span
                        key={idx}
                        className="rounded-full border px-2 py-0.5 text-xs text-[10px] font-medium text-neutral-500 dark:text-neutral-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                }
              />
            ))}
          </BentoGrid>
        </div>

        {/* Experience Section */}
        <div className="space-y-8">
          <h2 className="text-lg leading-relaxed font-semibold">
            {t("experience_title")}
          </h2>
          <div className="relative ml-4">
            <div className="absolute inset-y-0 left-0 border-l-2" />
            {EXPERIENCES.map((experience) => (
              <ExperienceCard key={experience.id} experience={experience} />
            ))}
          </div>
        </div>
      </motion.section>
    </DefaultLayout>
  );
}

export async function getStaticProps({ locale }: GetStaticPropsContext) {
  return {
    props: {
      messages: await getMessages(locale),
    },
  };
}
