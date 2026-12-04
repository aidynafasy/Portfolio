import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";

export const metadata: Metadata = {
    title: "Projects",
    description: "A collection of things I've built.",
};

export default function ProjectsPage() {
    return (
        <div className="space-y-8">
            <header className="space-y-2">
                <h1 className="text-3xl font-semibold tracking-tight">Projects</h1>
                <p className="text-neutral-600 dark:text-neutral-400">
                    Selected software, experiments, and things I&apos;ve built.
                </p>
            </header>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {projects.map((project) => (
                    <ProjectCard key={project.title} project={project} />
                ))}
            </div>
        </div>
    );
}