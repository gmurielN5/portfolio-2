import Link from 'next/link';

import { RollText } from '@/components/ui/RollText';
export default function NotFound() {
    return (
        <main className="flex h-svh w-full flex-col items-start justify-center gap-6 gutter">
            <p className="label">Error 404</p>
            <h1 className="font-display text-h2 leading-[0.95] font-semibold tracking-[-0.035em]">
                This page drifted <span className="text-accent">off-screen.</span>
            </h1>
            <Link
                href="/"
                className="group inline-flex h-12 press items-center rounded-full bg-accent px-6 font-medium text-white shadow-accent hover:bg-fg hover:text-bg">
                <RollText>Back home</RollText>
            </Link>
        </main>
    );
}
