import type { Metadata } from "next";
import { getAllPosts } from "@/lib/posts";
import { PostItem } from "@/components/PostItem";

export const metadata: Metadata = {
    title: "Blog",
    description: "Essays, notes, and things I'm learning.",
};

export default function BlogPage() {
    const posts = getAllPosts();

    return (
        <div className="space-y-8">
            <header className="space-y-2">
                <h1 className="text-3xl font-semibold tracking-tight">Blog</h1>
                <p className="text-neutral-600 dark:text-neutral-400">
                    Thoughts on software, design, and what I&apos;m building.
                </p>
            </header>

            <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
                {posts.map((post) => (
                    <PostItem key={post.slug} post={post} />
                ))}
            </div>
        </div>
    );
}