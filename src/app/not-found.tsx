import Link from 'next/link';

export default function NotFound() {
    return (
        <main className="flex h-svh w-full flex-col items-start justify-center gap-6 gutter">
            <p className="label">Error 404</p>
            <h1 className="font-display text-h2 leading-[0.95] font-semibold tracking-[-0.035em]">
                This page drifted <span className="text-accent">off-screen.</span>
            </h1>
            <Link
                href="/"
                className="inline-flex h-12 items-center rounded-full bg-accent px-6 font-medium text-white shadow-accent transition-colors hover:bg-fg hover:text-bg">
                Back home
            </Link>
        </main>
    );
}
