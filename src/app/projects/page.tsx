import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";

export const metadata = {
  title: "Projects",
  description:
    "Data Science and AI projects: problem, dataset, model, results, and code.",
};

/**
 * Projects page: grid of project cards.
 * Each card shows problem, dataset, model, results, and GitHub link.
 */
export default function ProjectsPage() {
  return (
    <div className="section-container">
      <h1 className="text-2xl font-semibold text-neutral-900 md:text-3xl">
        Projects
      </h1>
      <p className="mt-2 text-neutral-600">
        Selected Data Science and AI work: from problem definition to results
        and code.
      </p>
      <ul className="mt-10 grid gap-6 sm:grid-cols-1 lg:grid-cols-2">
        {projects.map((project) => (
          <li key={project.id}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </div>
  );
}
