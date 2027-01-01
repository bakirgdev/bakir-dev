# CLAUDE.md

Personal website and blog for [bakir.dev](https://bakir.dev). Public OSS repo: code MIT, content CC BY-NC 4.0 (`LICENSES/`).

Stack: Next.js 16 App Router (Turbopack), React 19, TypeScript, Tailwind CSS 4, shadcn/ui (Vercel UI SDK primitives, beta, `ui-sdk-vega` style, Hugeicons), `@next/mdx`, Biome, pnpm 12.

## Commands

```bash
pnpm dev       # dev server
pnpm build     # production build (also type-checks)
pnpm start     # serve the production build
pnpm lint      # biome check (lint + format check)
pnpm format    # biome format --write
```

Verify a change with `pnpm lint`, then `pnpm build`. There are no tests. `./node_modules/.bin/biome check --write` applies safe fixes.

## Layout

- `src/app/`: routes. Every page is statically prerendered; keep it that way (no request-time APIs).
- `src/content/blog/*.mdx`: blog posts.
- `src/features/<Feature>/`: one directory per UI section. Components use named exports (Next file conventions in `src/app/` keep default exports). MDX element overrides are in `src/features/MDX/`, wired in `src/mdx-components.tsx`.
- `src/lib/site.ts`: site URL, author, home title and description, headline, bio, email, company, colors, social links. Single source for these values; there are no env vars. Headline and bio mirror the LinkedIn profile; the site names no employer other than SanJackLee Digital and lists no work history or education.
- `src/lib/blog.ts`: post discovery, validation, reading time.
- `src/lib/pages.ts`: the static pages. The navbar, sitemap and `/llms.txt` derive from it, so a new page needs its route plus an entry there.
- `src/lib/metadata.ts`: `pageMetadata()`, used by every indexable page.
- `src/shadcn/`: shadcn/ui components exactly as the CLI generates them. Never edit them: customize at the call site (`className`, `render`, `buttonVariants()`), and update with `pnpm dlx shadcn@latest add <name> --overwrite`. The CLI does not install `@ui-sdk/react` and `@ui-sdk/core`: update both together with pnpm. UI SDK docs ship in `node_modules/@ui-sdk/react/docs/`. `cn` comes from the `cn` package (shadcn's replacement for clsx + tailwind-merge); `@/shadcn/lib/utils` re-exports it.
- `public/static/images/`: images, referenced by string path (`src="/static/images/..."`) with explicit `width`/`height`.

Only the `@/*` -> `src/*` path alias exists.

## Blog posts

Adding a post = adding `src/content/blog/<slug>.mdx`. No registry. It must start with:

```mdx
export const metadata = {
  title: "...",
  description: "...",
  published: "YYYY-MM-DD",
  // updated: "YYYY-MM-DD",
};
```

`getPosts()` reads the directory and validates `metadata` with Zod, so a bad field fails the build. The slug, sitemap, RSS (`/blog/rss.xml`), `/llms.txt`, OG image and prev/next links derive from it.

Code fences are highlighted at build time by `rehype-pretty-code` (Shiki). Headings get ids and anchor links from `rehype-slug` and `rehype-autolink-headings`.

## Projects

`src/features/Projects/lib.ts` lists the projects on `/projects`, ordered by impact; square icons live in `public/static/images/projects/`. List a project only once it has a public site or repo to link to: most of my repos are private, and a card without a link is not wanted. No status labels.

## Credentials

`src/features/Credentials/lib.ts` lists every credential from every issuer; images live in one folder per issuer under `public/static/images/credentials/`. An entry without a verifiable record sets `course: true` and links to the course page. The card clamps titles to two lines and descriptions to three: check that nothing is cut off at every breakpoint.

### Claude Academy badges

These steps apply only to badges from `academy.claude.com`:

- Verify link: on the signed-in badge page (`/badges/<id>`), the `certUrl` parameter of the "Add to LinkedIn" link is the public `https://academy.claude.com/verify/<code>` page.
- Image: open that verify page in a logged-out browser at device pixel ratio 2 with reduced motion. Show only the card (`main [class*="rounded-2xl"]` wider than 300px) on a black background, hide its shine overlay (`span.pointer-events-none.absolute.inset-0`), and save a PNG screenshot named `<slug>.png`. Then run `uv run scripts/claude-academy-badge.py public/static/images/credentials/anthropic <slug>.png...`.
- Order: group badges by card color (clay, then sage, then lavender); within a color, the most technical and largest courses come first. Academy courses without a badge (`course: true`, image from the course's `og:image`) go after all badges.
- Names follow the badge title; drop a subtitle or "(beta)" only when the title would not fit two lines.

## Gotchas

- MDX plugins in `next.config.ts` are referenced by string name with JSON-serializable options. Turbopack cannot take plugin functions.
- Segments that set `openGraph` replace the parent's object entirely. Always build page metadata with `pageMetadata()`. Pass `article` for blog posts: it leaves `images` out so the post's `opengraph-image.tsx` is used.
- Dynamic metadata image routes need their own `generateStaticParams` (see `src/app/blog/[slug]/opengraph-image.tsx`) or they render on demand.
- Scroll reveals use the `reveal` utility in `src/css/global.css`: a native scroll-driven animation (`animation-timeline: view()`), no JS. Translate only: fading text fails contrast mid-scroll. Never animate the LCP element (hero, page `h1`) or the footer (too close to the page end to finish).
- Links styled as buttons use `buttonVariants()` on `<Link>`/`<a>`. Never nest a `<Button>` inside a link.
- For lists of link `Item`s use `<ul>`/`<li>`, not `ItemGroup`: its `role="list"` does not allow `<a>` children (fails axe `aria-required-children`).
- JSON-LD author references use the shared `author` object (stable `@id`) from `src/features/JsonLD/JsonLD.tsx`.
- Dark mode only: `dark` is hardcoded on `<html>` and the color tokens in `src/css/global.css` have no light values.
- `@layer ui-sdk;` must stay the first line of `src/css/global.css`, or UI SDK's own styles override Tailwind utilities.
- The navbar is one `<nav>`: its list is a native `popover` below `md` (placed by the `popover-below` utility) and an inline row from `md`.
- The FAQ accordion uses `hiddenUntilFound`, which keeps the answers in the HTML for crawlers and find-in-page.
- Biome skips `public/`, `src/shadcn/` and `pnpm-lock.yaml` (see `biome.json`).

## Deployment

Dokploy on a VPS builds the `Dockerfile` on every push to `main` and serves port 3000 behind Cloudflare, which sets the HSTS header (not `next.config.ts`). No env vars or build args are needed.

The Dockerfile follows Next's `with-docker` example on `node:26-slim`. Node 25+ ships without corepack, so it installs the pnpm version from `packageManager` with npm. pnpm 12 fails with `ERR_PNPM_UNRECOGNIZED_WORKSPACE_SETTINGS` on unknown keys in `pnpm-workspace.yaml`.

@AGENTS.md
