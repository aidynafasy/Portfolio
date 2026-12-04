import Link from "next/link";
import { formatDate, type PostMeta } from "@/lib/posts";

export function PostItem({ post }: { post: PostMeta }) {
    return (
        <Link
            href={`/blog/${post.slug}`}
            className="group block py-4 transition-colors"
        >
            <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                <h3 className="text-base font-medium text-neutral-900 underline-offset-4 group-hover:underline dark:text-neutral-100">
                    {post.title}
                </h3>
                <span className="shrink-0 text-xs text-neutral-500">
                    {formatDate(post.date)} · {post.readingTime}
                </span>
            </div>
            <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                {post.summary}
            </p>
        </Link>
    );
}