import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { formatDate, getAllPosts, getPostBySlug } from "@/lib/posts";
import { Callout } from "@/components/Callout";

type PageProps = {
    params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
    return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const post = getPostBySlug(slug);
    if (!post) return {};

    return {
        title: post.title,
        description: post.summary,
    };
}

export default async function BlogPostPage({ params }: PageProps) {
    const { slug } = await params;
    const post = getPostBySlug(slug);

    if (!post) {
        notFound();
    }

    return (
        <div className="space-y-8">
            <Link
                href="/blog"
                className="inline-block text-sm text-neutral-500 transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
            >
                ← Back to blog
            </Link>

            <header className="space-y-3 border-b border-neutral-200 pb-6 dark:border-neutral-800">
                <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                    {post.title}
                </h1>
                <div className="flex flex-wrap items-center gap-3 text-sm text-neutral-500">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    <span>·</span>
                    <span>{post.readingTime}</span>
                </div>
                {post.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                        {post.tags.map((tag) => (
                            <span
                                key={tag}
                                className="rounded-md bg-neutral-100 px-2 py-0.5 text-xs text-neutral-700 dark:bg-neutral-900 dark:text-neutral-300"
                            >
                                #{tag}
                            </span>
                        ))}
                    </div>
                )}
            </header>

            <article className="prose prose-neutral max-w-none dark:prose-invert">
                <MDXRemote source={post.content} components={{ Callout }} />
            </article>
        </div>
    );
}