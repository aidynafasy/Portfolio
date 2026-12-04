import Link from "next/link";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { getAllPosts } from "@/lib/posts";
import { PostItem } from "@/components/PostItem";
export default function HomePage() {
  const featuredProjects = projects.filter((p) => p.featured);
  const latestPosts = getAllPosts().slice(0, 3);
  return (
    <div className="space-y-16">
      {/* Intro */}
      <section className="space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Hi, I&apos;m Aidyn.
        </h1>
        <p className="max-w-xl text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
          I build thoughtful software and write about what I learn along the way.
          This is my corner of the internet for projects, notes, and experiments.
        </p>
      </section>

      {/* Featured Projects */}
      <section className="space-y-5">
        <div className="flex items-baseline justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
            Featured Projects
          </h2>
          <Link
            href="/projects"
            className="text-sm text-neutral-600 underline-offset-4 hover:text-neutral-900 hover:underline dark:text-neutral-400 dark:hover:text-neutral-100"
          >
            All projects →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>

      {/* Latest Writing (we'll plug in real MDX posts in Milestone D) */}
      <section className="space-y-5">
        <div className="flex items-baseline justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
            Latest Writing
          </h2>
          <Link
            href="/blog"
            className="text-sm text-neutral-600 underline-offset-4 hover:text-neutral-900 hover:underline dark:text-neutral-400 dark:hover:text-neutral-100"
          >
            All posts →
          </Link>
        </div>

        <p className="text-sm text-neutral-500">
          <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
            {latestPosts.map((post) => (
              <PostItem key={post.slug} post={post} />
            ))}
          </div>
        </p>
      </section>
    </div>
  );
}
