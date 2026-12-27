import type { Metadata } from "next";
import { site } from "@/lib/site";

export const rssAlternate = { "application/rss+xml": "/blog/rss.xml" };

export function pageMetadata({
  title,
  description,
  path,
  article,
}: {
  title: string;
  description: string;
  path: string;
  // Posts have their own opengraph-image file; explicit `images` would replace it.
  article?: { publishedTime: string; modifiedTime: string };
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path, types: rssAlternate },
    openGraph: {
      siteName: site.name,
      locale: "en_US",
      title,
      description,
      url: path,
      ...(article
        ? { type: "article", authors: [site.url], ...article }
        : {
            type: "website",
            images: {
              url: "/opengraph-image.jpg",
              width: 1200,
              height: 630,
              alt: site.title,
            },
          }),
    },
  };
}
