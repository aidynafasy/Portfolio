export function Footer() {
    return (
        <footer className="border-t border-neutral-200 dark:border-neutral-800">
            <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-3 px-6 py-8 text-xs text-neutral-500 sm:flex-row">
                <p>©  Aidyn Arief. All rights reserved.</p>
                <div className="flex items-center gap-5">
                    <a
                        href="https://github.com/aidynafasy"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
                    >
                        GitHub
                    </a>
                    <a
                        href="https://linkedin.com/in/yourusername"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
                    >
                        LinkedIn
                    </a>
                    <a
                        href="mailto:aidynafasy@gmail.com"
                        className="transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
                    >
                        Email
                    </a>
                </div>
            </div>
        </footer>
    );
}