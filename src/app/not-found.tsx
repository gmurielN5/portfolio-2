import Link from 'next/link';

export default function NotFound() {
    return (
        <main className="flex h-svh w-full flex-col items-center justify-center gap-6">
            <h1 className="font-display text-7xl">404 - Page Not Found</h1>
            <Link href="/" className="font-display text-2xl underline-offset-4 hover:underline">
                Back home
            </Link>
        </main>
    );
}
