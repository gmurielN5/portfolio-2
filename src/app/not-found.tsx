import Link from 'next/link';

import { notFound } from '@/data/content/content';

export default function NotFound() {
    return (
        <main className="flex h-svh w-full flex-col items-start justify-center gap-6 gutter">
            <p className="label">{notFound.label}</p>
            <h1 className="font-display text-h2 leading-[0.95] font-semibold tracking-[-0.035em]">
                {notFound.heading.lead}{' '}
                <span className="text-accent">{notFound.heading.accent}</span>
            </h1>
            <Link
                href="/"
                className="inline-flex h-12 press items-center rounded-full bg-accent px-6 font-medium text-white shadow-accent hover:bg-fg hover:text-bg">
                {notFound.cta}
            </Link>
        </main>
    );
}
