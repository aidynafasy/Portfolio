import type { Project } from "@/data/projects";

export function ProjectCard({ project }: { project: Project }) {
    return (
        <article className="group flex flex-col justify-between rounded-xl border border-neutral-200 p-5 transition-colors hover:border-neutral-400 dark:border-neutral-800 dark:hover:border-neutral-600">
            <div>
                <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-base font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
                        {project.title}
                    </h3>
                    <span className="text-xs text-neutral-500">{project.year}</span>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {project.description}
                </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-neutral-100 dark:border-neutral-900">
                <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                        <span
                            key={tag}
                            className="rounded-md bg-neutral-100 px-2 py-0.5 text-xs text-neutral-700 dark:bg-neutral-900 dark:text-neutral-300"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                <div className="flex items-center gap-3 text-xs font-medium">
                    {project.liveUrl && (
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-neutral-900 underline-offset-4 hover:underline dark:text-neutral-100"
                        >
                            Live ↗
                        </a>
                    )}
                    {project.githubUrl && (
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-neutral-600 underline-offset-4 hover:text-neutral-900 hover:underline dark:text-neutral-400 dark:hover:text-neutral-100"
                        >
                            Code ↗
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
}