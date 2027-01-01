// Every page except blog posts, in navbar order. The navbar, sitemap and /llms.txt derive from it.
export const pages = [
  { title: "Home", path: "/", summary: "Who I am and what I do" },
  { title: "Blog", path: "/blog", summary: "All posts, newest first" },
  {
    title: "Projects",
    path: "/projects",
    summary: "Apps and open-source tools I have released, with links",
  },
  {
    title: "Links",
    path: "/links",
    summary:
      "Email, call booking, GitHub, LinkedIn, WhatsApp and company website",
  },
  {
    title: "Credentials",
    path: "/credentials",
    summary: "Certifications, badges and completed courses",
  },
] as const;
