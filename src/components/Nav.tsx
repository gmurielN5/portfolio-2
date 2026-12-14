const LINKS = [
    { href: '#about', label: 'About' },
    { href: '#work', label: 'Work' },
    { href: '#contact', label: 'Contact' }
];

export function Nav() {
    return (
        <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-bg/70 backdrop-blur-md">
            <nav
                aria-label="Main"
                className="mx-auto flex h-14 max-w-[100rem] items-center justify-between gutter">
                <a href="#top" className="flex items-center gap-2.5 font-display font-semibold">
                    <span aria-hidden className="size-2 animate-pulse-dot rounded-full bg-accent" />
                    Muriel Ganne
                </a>
                <ul className="flex items-center gap-5 sm:gap-8">
                    {LINKS.map(({ href, label }) => (
                        <li key={href} className={href === '#contact' ? '' : 'hidden sm:block'}>
                            <a
                                href={href}
                                className="label transition-colors hover:text-fg focus-visible:text-fg">
                                {label}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
}
