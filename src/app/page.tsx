import type { Metadata } from "next";
import type { ProfilePage, WebSite, WithContext } from "schema-dts";
import { About } from "@/features/IndexPage/About";
import { CTA } from "@/features/IndexPage/CTA";
import { FAQ } from "@/features/IndexPage/FAQ";
import { Hero } from "@/features/IndexPage/Hero";
import { LatestPosts } from "@/features/IndexPage/LatestPosts";
import { author, JsonLD } from "@/features/JsonLD/JsonLD";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  ...pageMetadata({
    title: site.title,
    description: site.description,
    path: "/",
  }),
  // Skips the "%s | bakir.dev" template.
  title: { absolute: site.title },
};

const profileSchema: WithContext<ProfilePage> = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: site.url,
  mainEntity: {
    ...author,
    description: site.bio,
    jobTitle: site.jobTitle,
    email: `mailto:${site.email}`,
    image: `${site.url}${site.headshot}`,
    knowsLanguage: [...site.languages],
    homeLocation: {
      "@type": "Place",
      name: "Sarajevo, Bosnia and Herzegovina",
    },
    worksFor: {
      "@type": "Organization",
      "@id": `${site.company.url}/#organization`,
      name: site.company.name,
      url: site.company.url,
    },
    sameAs: [site.links.github, site.links.linkedin, site.links.buyMeACoffee],
  },
};

const webSiteSchema: WithContext<WebSite> = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  author: { "@id": author["@id"] },
};

export default function IndexPage() {
  return (
    <>
      <JsonLD code={profileSchema} />
      <JsonLD code={webSiteSchema} />

      <div className="mt-20 flex flex-col gap-25 md:gap-30">
        <Hero />
        <About />
        <LatestPosts />
        <FAQ />
        <CTA />
      </div>
    </>
  );
}
