export function Callout({ children }: { children: React.ReactNode }) {
    return (
        <div className="my-6 rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 [&>p]:m-0">
            {children}
        </div>
    );
}