import fs from "fs";
import path from "path";
import matter from "gray-matter";

const postsDir = path.join(process.cwd(), "content", "posts");

export type PostMeta = {
    slug: string;
    title: string;
    date: string;
    summary: string;
    tags: string[];
    readingTime: string;
};

export type Post = PostMeta & {
    content: string;
};

function estimateReadingTime(text: string): string {
    const words = text.trim().split(/\s+/).length;
    const minutes = Math.max(1, Math.ceil(words / 200));
    return `${minutes} min read`;
}

export function formatDate(dateStr: string): string {
    const date = new Date(`${dateStr}T00:00:00`);
    return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
}

export function getAllPosts(): PostMeta[] {
    if (!fs.existsSync(postsDir)) return [];

    const files = fs.readdirSync(postsDir).filter((f) => f.endsWith(".mdx"));

    return files
        .map((file) => {
            const slug = file.replace(/\.mdx$/, "");
            const raw = fs.readFileSync(path.join(postsDir, file), "utf8");
            const { data, content } = matter(raw);

            return {
                slug,
                title: String(data.title ?? slug),
                date: String(data.date ?? ""),
                summary: String(data.summary ?? ""),
                tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
                readingTime: estimateReadingTime(content),
            };
        })
        .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): Post | null {
    const fullPath = path.join(postsDir, `${slug}.mdx`);
    if (!fs.existsSync(fullPath)) return null;

    const raw = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(raw);

    return {
        slug,
        title: String(data.title ?? slug),
        date: String(data.date ?? ""),
        summary: String(data.summary ?? ""),
        tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
        readingTime: estimateReadingTime(content),
        content,
    };
}