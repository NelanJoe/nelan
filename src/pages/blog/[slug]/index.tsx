import Link from "next/link";
import Image from "next/image";
import type {
  GetStaticPropsContext,
  GetStaticPaths,
  InferGetStaticPropsType,
} from "next";
import { allPosts } from "content-collections";
import { MDXContent } from "@content-collections/mdx/react";
import { ArrowLeftIcon } from "lucide-react";

import DefaultLayout from "@/layouts/default";
import { Button } from "@/components/ui/button";
import { CopyCodeBlock } from "@/components/copy-code-block";
import { getMessages } from "@/lib/messages";
import { getSiteUrl } from "@/lib/site-url";

export const getStaticPaths = (async () => {
  const paths = allPosts.map((post) => ({
    params: {
      slug: post.slug,
    },
    locale: post.locale,
  }));

  return {
    paths,
    fallback: false,
  };
}) satisfies GetStaticPaths;

export const getStaticProps = async ({
  params,
  locale,
}: GetStaticPropsContext) => {
  const post = allPosts.find(
    (post) => post.slug === params?.slug && post.locale === locale,
  );

  if (!post) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      messages: await getMessages(locale),
      post,
    },
  };
};

export default function Post({
  post,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  const siteUrl = getSiteUrl();
  const articleUrl = new URL(
    `${post.locale === "en" ? "" : `/${post.locale}`}/blog/${post.slug}`,
    siteUrl,
  ).toString();
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.summary,
    image: new URL(post.cover, siteUrl).toString(),
    mainEntityOfPage: articleUrl,
    author: {
      "@type": "Person",
      name: "Nelan",
      url: siteUrl,
    },
  };

  return (
    <DefaultLayout
      title={post.title}
      description={post.summary}
      image={post.cover}
      type="article"
      jsonLd={articleJsonLd}
    >
      <section>
        <div className="my-10 px-4.5">
          <Button variant="link" asChild size="sm">
            <Link href="/blog" className="inline-flex items-center gap-2">
              <ArrowLeftIcon />
              <span>Back</span>
            </Link>
          </Button>
        </div>
        <div className="space-y-4">
          <div>
            <h2 className="animate-in fade-in text-center text-2xl leading-relaxed font-semibold duration-150">
              {post.title}
            </h2>
          </div>
          <div className="relative my-16 h-96 w-full overflow-hidden rounded-md">
            <Image
              src={post.cover}
              alt={post.title}
              fill
              sizes="(min-width: 48rem) 46rem, calc(100vw - 2rem)"
              className="object-cover"
              priority
            />
          </div>
          <article className="prose dark:prose-invert prose-h1:font-bold prose-a:text-blue-600 prose-p:text-justify prose-img:rounded-md prose-headings:underline mx-auto pb-10">
            <MDXContent code={post.mdx} components={{ pre: CopyCodeBlock }} />
          </article>
        </div>
      </section>
    </DefaultLayout>
  );
}
