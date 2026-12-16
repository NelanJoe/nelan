import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import type { GetStaticPropsContext } from "next";
import { useTranslations } from "next-intl";

import DefaultLayout from "@/layouts/default";
import { Badge } from "@/components/ui/badge";
import { PROJECTS } from "@/constants";
import { getMessages } from "@/lib/messages";

export default function ProjectsPage() {
  const tPage = useTranslations("ProjectsPage");
  const tProjects = useTranslations("Projects");

  return (
    <DefaultLayout
      title={tPage("meta_title")}
      description={tPage("description")}
    >
      <motion.section
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ ease: "easeInOut", duration: 0.5 }}
        className="space-y-8 py-10"
      >
        <div>
          <h2 className="text-2xl leading-relaxed font-semibold duration-150">
            {tPage("title")}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {tPage("description")}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-1 lg:grid-cols-2">
          {PROJECTS.map((project) => (
            <Link
              key={project.id}
              href={project.href}
              target="_blank"
              className="group space-y-4 overflow-hidden rounded-md shadow-lg transition-all duration-150 ease-in-out hover:outline-1"
            >
              <div>
                <Image
                  src={project.cover}
                  alt={tProjects(`${project.id}.title`)}
                  width={400}
                  height={250}
                  className="aspect-video w-full rounded-t-md object-cover transition-all duration-150 group-hover:scale-105"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
              <div className="space-y-4 p-4">
                <div>
                  <h2 className="text-lg font-semibold">
                    {tProjects(`${project.id}.title`)}
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {tProjects(`${project.id}.description`)}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, idx) => (
                    <Badge key={idx} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="place-items-end">
                  <p className="text-xs text-slate-400">{project.date}</p>
                </div>
              </div>
            </Link>
          ))}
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
