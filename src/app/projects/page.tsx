import { PageHeading } from "@/features/PageHeading/PageHeading";
import { myProjects } from "@/features/Projects/lib";
import { ProjectCard } from "@/features/Projects/ProjectCard";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Projects",
  description:
    "Apps and open-source tools I have built and released, with links to try them.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <section>
      <PageHeading
        title="Projects"
        subtitle="Apps and open-source tools I have released"
      />

      <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {myProjects.map((project) => (
          <li key={project.name}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </section>
  );
}
