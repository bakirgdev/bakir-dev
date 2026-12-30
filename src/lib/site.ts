export const site = {
  name: "bakir.dev",
  // The home page <title>; every other page uses "<page title> | bakir.dev".
  title: "Bakir Gracić, Software Engineer from Sarajevo | bakir.dev",
  url: "https://bakir.dev",
  author: "Bakir Gracić",
  // Kept in sync with the LinkedIn headline and About section.
  headline: "Monetizing keyboard clicks",
  bio: "Software engineer from Sarajevo, Bosnia and Herzegovina, building products from idea to revenue.",
  languages: ["bs", "en", "de", "ar"],
  jobTitle: "Software Engineer",
  description:
    "Bakir Gracić is a software engineer from Sarajevo who takes web apps, infrastructure and AI integrations from idea to revenue. Notes, guides and credentials.",
  headshot: "/static/images/headshot.jpeg",
  // sRGB copies of --background and --primary, for places that cannot read CSS variables.
  colors: { background: "#0a0a0a", primary: "#8ad13c" },
  email: "me@bakir.dev",
  repository: "https://github.com/bakirgdev/bakir-dev",
  company: { name: "SanJackLee Digital", url: "https://sanjacklee.digital" },
  links: {
    github: "https://github.com/bakirgdev",
    linkedin: "https://www.linkedin.com/in/bakirgdev/",
    whatsapp: "https://wa.me/message/IOCLF6LNKAUWD1",
    // Google Calendar appointment page of the personal Google account.
    booking: "https://calendar.app.google/tUDccnH6m5cyLuZ29",
    buyMeACoffee: "https://buymeacoffee.com/bakirgdev",
  },
} as const;
