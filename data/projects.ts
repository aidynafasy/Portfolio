export type Project = {
    title: string;
    description: string;
    year: string;
    tags: string[];
    githubUrl?: string;
    liveUrl?: string;
    featured?: boolean;
};

export const projects: Project[] = [
    {
        title: "Personal Blog & Portfolio",
        description:
            "A minimal editorial website built with Next.js, Tailwind CSS, and MDX for writing articles and showcasing work.",
        year: "2026",
        tags: ["Next.js", "TypeScript", "Tailwind CSS", "MDX"],
        githubUrl: "https://github.com/aidynafasy/portfolio",
        featured: true,
    },

];