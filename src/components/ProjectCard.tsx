import Link from "next/link";
import type { ProjectCard as ProjectCardType } from "@/types";

interface ProjectCardProps {
  project: ProjectCardType;
}

/**
 * Card for a single Data Science / AI project.
 * Displays problem, dataset, model, results, and GitHub link in a clear grid-like layout.
 */
export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="border border-neutral-200 bg-white p-6 transition-shadow hover:shadow-md">
      <h3 className="text-lg font-semibold text-neutral-900">{project.title}</h3>
      {project.tags && project.tags.length > 0 && (
        <ul className="mt-2 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded bg-neutral-100 px-2 py-0.5 text-xs font-mono text-neutral-600"
            >
              {tag}
            </li>
          ))}
        </ul>
      )}
      <dl className="mt-4 grid gap-2 text-sm">
        <div>
          <dt className="font-medium text-neutral-500">Problem</dt>
          <dd className="text-neutral-800">{project.problem}</dd>
        </div>
        <div>
          <dt className="font-medium text-neutral-500">Dataset</dt>
          <dd className="text-neutral-800">{project.dataset}</dd>
        </div>
        <div>
          <dt className="font-medium text-neutral-500">Model</dt>
          <dd className="text-neutral-800">{project.model}</dd>
        </div>
        <div>
          <dt className="font-medium text-neutral-500">Results</dt>
          <dd className="text-neutral-800">{project.results}</dd>
        </div>
      </dl>
      <Link
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-block text-sm font-medium text-neutral-700 underline underline-offset-2 hover:text-neutral-900"
      >
        View on GitHub →
      </Link>
    </article>
  );
}
