import Link from "next/link";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/projects", label: "Projects" },
    { href: "/blog", label: "Blog" },
];

export function Navbar() {
    return (
        <header className="border-b border-neutral-200 dark:border-neutral-800">
            <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-5">
                <Link
                    href="/"
                    className="text-sm font-semibold tracking-tight text-neutral-900 dark:text-neutral-100"
                >
                    Aidyn Arief
                </Link>

                <nav className="flex items-center gap-6 text-sm text-neutral-600 dark:text-neutral-400">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>
            </div>
        </header>
    );
}