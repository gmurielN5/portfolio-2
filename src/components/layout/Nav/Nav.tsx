import { site } from '@/data/content/content';

export function Nav() {
    return (
        <header className="fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-bg/70 backdrop-blur-md">
            <nav
                aria-label={site.nav.label}
                className="mx-auto flex h-14 max-w-[100rem] items-center justify-between gutter">
                <a href={site.nav.home} className="flex items-center font-display font-semibold">
                    {site.name}
                </a>
                <ul className="flex items-center gap-5 sm:gap-8">
                    {site.nav.links.map(({ href, label }) => (
                        <li key={href} className={href === '/#contact' ? '' : 'hidden sm:block'}>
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
