import { List } from "@/components/list";
import type { Metadata } from "next";
import { getAllBlogPostsList } from "../db/blog";
import {
  FEED_URL,
  PERSON_REF,
  SITE_NAME,
  SITE_URL,
  WEBSITE_ID,
  baseOpenGraph,
  baseTwitter,
  jsonLd,
} from "@/lib/site";
import { PageTransition } from "@/components/transitions";

const TITLE = "Blog";
const DESCRIPTION = "Writing on software, the web, and building things.";
const PAGE_URL = `${SITE_URL}/blog`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    ...baseOpenGraph,
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
    url: PAGE_URL,
  },
  twitter: {
    ...baseTwitter,
    title: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
  },
  alternates: {
    canonical: PAGE_URL,
    types: {
      "application/rss+xml": FEED_URL,
    },
  },
};

export const dynamic = "force-static";

const monthYear = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
});

export default async function Blog() {
  const posts = await getAllBlogPostsList();

  const blogCollectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": PAGE_URL,
    name: `${TITLE} | ${SITE_NAME}`,
    description: DESCRIPTION,
    url: PAGE_URL,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: {
      "@type": "Blog",
      name: SITE_NAME,
      description: DESCRIPTION,
      author: PERSON_REF,
      blogPost: posts.map((post) => ({
        "@type": "BlogPosting",
        headline: post.metadata.title,
        url: `${SITE_URL}/blog/${post.slug}`,
        datePublished: post.metadata.publishedAt,
        description: post.metadata.summary,
        author: PERSON_REF,
      })),
    },
  };

  return (
    <PageTransition>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(blogCollectionJsonLd) }}
      />
      <h1 className="display">Blog</h1>
      <div className="mt-10">
        <List
          items={posts.map((post) => ({
            name: post.metadata.title,
            href: `/blog/${post.slug}`,
            text: (
              <time dateTime={post.metadata.publishedAt}>
                {monthYear.format(new Date(`${post.metadata.publishedAt}T12:00:00`))}
              </time>
            ),
          }))}
        />
      </div>
    </PageTransition>
  );
}
