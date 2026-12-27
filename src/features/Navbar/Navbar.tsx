"use client";

import { Menu09Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { pages } from "@/lib/pages";
import { site } from "@/lib/site";
import { Button, buttonVariants } from "@/shadcn/components/ui/button";
import { cn } from "@/shadcn/lib/utils";

const closeMenu = () => document.getElementById("site-menu")?.hidePopover();

function isActive(pathname: string, path: string) {
  return pathname === path || (path !== "/" && pathname.startsWith(`${path}/`));
}

export function Navbar() {
  const pathname = usePathname();

  // An open popover would stay in the top layer after resizing to the inline layout.
  useEffect(() => {
    const wide = matchMedia("(width >= 48rem)");
    wide.addEventListener("change", closeMenu);
    return () => wide.removeEventListener("change", closeMenu);
  }, []);

  return (
    <header className="relative flex items-center justify-between gap-6 py-4 md:justify-start">
      <Link href="/" aria-label={`${site.name} home`}>
        <Image
          src="/static/images/logo.png"
          alt=""
          width={25}
          height={25}
          loading="eager"
        />
      </Link>

      <nav aria-label="Main">
        <Button
          variant="ghost"
          size="icon-lg"
          popoverTarget="site-menu"
          aria-controls="site-menu"
          aria-label="Menu"
          className="md:hidden"
        >
          <HugeiconsIcon icon={Menu09Icon} />
        </Button>

        <ul
          id="site-menu"
          popover="auto"
          className="absolute inset-auto top-18 right-4 w-[min(80dvw,20rem)] flex-col gap-1 rounded-xl border bg-popover p-2 text-popover-foreground shadow-lg open:flex md:static md:flex md:w-auto md:flex-row md:overflow-visible md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none"
        >
          {pages.map(({ title, path }) => (
            <li key={path}>
              <Link
                href={path}
                onNavigate={closeMenu}
                aria-current={isActive(pathname, path) ? "page" : undefined}
                className={cn(
                  buttonVariants({ variant: "ghost" }),
                  "h-11 w-full justify-start text-muted-foreground aria-[current=page]:text-foreground md:h-9 md:w-auto",
                )}
              >
                {title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
