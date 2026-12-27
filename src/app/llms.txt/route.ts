import { getPosts } from "@/lib/blog";
import { pages } from "@/lib/pages";
import { site } from "@/lib/site";

export const dynamic = "force-static";

// https://llmstxt.org
export async function GET() {
  const posts = await getPosts();

  const body = `# ${site.name}

> ${site.description}

${site.author}: ${site.bio} Available for projects through [${site.company.name}](${site.company.url}). Contact: ${site.email}.

## Blog

${posts.map((post) => `- [${post.title}](${site.url}/blog/${post.slug}): ${post.description}`).join("\n")}

## Pages

${pages.map((page) => `- [${page.title}](${new URL(page.path, site.url).href}): ${page.summary}`).join("\n")}

## Optional

- [RSS feed](${site.url}/blog/rss.xml)
- [Source code](${site.repository})
`;

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
