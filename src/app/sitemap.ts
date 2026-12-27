import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/blog";
import { pages } from "@/lib/pages";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();

  return [
    ...pages.map(({ path }) => ({
      url: new URL(path, site.url).href,
      ...(path === "/blog" && { lastModified: posts[0]?.published }),
    })),
    ...posts.map((post) => ({
      url: `${site.url}/blog/${post.slug}`,
      lastModified: post.updated ?? post.published,
    })),
  ];
}
