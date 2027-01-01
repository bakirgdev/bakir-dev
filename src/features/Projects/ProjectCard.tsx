import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/features/Projects/lib";
import { buttonVariants } from "@/shadcn/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/shadcn/components/ui/card";
import { cn } from "@/shadcn/lib/utils";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="h-full pt-0 reveal">
      <div className="flex aspect-5/2 items-center justify-center bg-muted/50">
        {typeof project.visual === "string" ? (
          <Image src={project.visual} alt="" width={96} height={96} />
        ) : (
          <span className="flex size-24 items-center justify-center rounded-3xl border bg-background text-muted-foreground">
            <HugeiconsIcon icon={project.visual} size={40} />
          </span>
        )}
      </div>

      <CardHeader>
        <CardTitle className="text-xl">
          <h2>{project.name}</h2>
        </CardTitle>
      </CardHeader>

      <CardContent className="grow">
        <CardDescription className="text-base">
          {project.description}
        </CardDescription>
      </CardContent>

      <CardFooter className="gap-2">
        {project.links.map(({ label, href }) => {
          const className = cn(
            buttonVariants({ variant: "outline" }),
            "flex-1",
          );
          const ariaLabel = `${label}: ${project.name}`;

          return href.startsWith("/") ? (
            <Link
              key={href}
              href={href}
              aria-label={ariaLabel}
              className={className}
            >
              {label}
            </Link>
          ) : (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={ariaLabel}
              className={className}
            >
              {label}
              <HugeiconsIcon icon={ArrowUpRight01Icon} data-icon="inline-end" />
            </a>
          );
        })}
      </CardFooter>
    </Card>
  );
}
