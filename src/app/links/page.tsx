import {
  Calendar03Icon,
  Coffee01Icon,
  GithubIcon,
  Linkedin02Icon,
  MailEdit01Icon,
  OfficeIcon,
  WhatsappBusinessIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { PageHeading } from "@/features/PageHeading/PageHeading";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/shadcn/components/ui/item";

export const metadata = pageMetadata({
  title: "Links",
  description:
    "Book a call, or reach me by email, GitHub, LinkedIn and WhatsApp.",
  path: "/links",
});

const displayUrl = (url: string) => url.replace(/^https:\/\/(www\.)?|\/$/g, "");

const links = [
  {
    title: "Email",
    description: site.email,
    href: `mailto:${site.email}`,
    icon: MailEdit01Icon,
  },
  {
    title: "Book a call",
    description: "Free 30-minute video call",
    href: site.links.booking,
    icon: Calendar03Icon,
  },
  {
    title: "GitHub",
    description: displayUrl(site.links.github),
    href: site.links.github,
    icon: GithubIcon,
  },
  {
    title: "LinkedIn",
    description: displayUrl(site.links.linkedin),
    href: site.links.linkedin,
    icon: Linkedin02Icon,
  },
  {
    title: "WhatsApp Business",
    description: "Chat with me on WhatsApp",
    href: site.links.whatsapp,
    icon: WhatsappBusinessIcon,
  },
  {
    title: site.company.name,
    description: displayUrl(site.company.url),
    href: site.company.url,
    icon: OfficeIcon,
  },
  {
    title: "Buy Me a Coffee",
    description: displayUrl(site.links.buyMeACoffee),
    href: site.links.buyMeACoffee,
    icon: Coffee01Icon,
  },
];

export default function LinksPage() {
  return (
    <section>
      <PageHeading title="Links" subtitle="Connect with me across the web" />

      <ul className="mx-auto flex max-w-md flex-col gap-2">
        {links.map((link) => (
          <li key={link.title}>
            <Item
              variant="outline"
              render={
                <a
                  href={link.href}
                  target={
                    link.href.startsWith("mailto:") ? undefined : "_blank"
                  }
                  rel="noopener noreferrer"
                />
              }
            >
              <ItemMedia>
                <HugeiconsIcon icon={link.icon} />
              </ItemMedia>
              <ItemContent>
                <ItemTitle>{link.title}</ItemTitle>
                <ItemDescription>{link.description}</ItemDescription>
              </ItemContent>
            </Item>
          </li>
        ))}
      </ul>
    </section>
  );
}
