'use client';

import dynamic from 'next/dynamic';

import { RollText } from '@/components/ui/RollText';
import { useIntro } from './intro';

import { IntroLoader } from './IntroLoader';

// WebGL + WASM physics are client-only; keep them out of the server bundle.
const Scene = dynamic(() => import('./Scene').then((m) => m.Scene), { ssr: false });

// [word, line] — each word rises in on load with a small stagger.
const HEADLINE: [string, number][] = [
    ['Interfaces', 0],
    ['that', 0],
    ['feel', 1],
    ['alive.', 1]
];

export function Hero() {
    const { done } = useIntro();

    return (
        <section
            id="top"
            className={`relative h-svh min-h-[34rem] w-full overflow-hidden ${done ? '' : 'intro-gate'}`}>
            <IntroLoader />
            <div className="absolute inset-0">
                <Scene />
            </div>

            {/* Keeps copy legible over the word clouds and blends into the next section. */}
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-linear-to-t from-bg from-10% via-bg/70 via-45% to-transparent to-80%"
            />
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 hidden bg-linear-to-r from-bg/60 to-transparent to-60% md:block"
            />

            <div className="pointer-events-none relative z-10 mx-auto flex h-full max-w-[100rem] flex-col justify-end gutter pt-20 pb-[max(2.5rem,7svh)]">
                <p className="mb-5 animate-rise label sm:mb-7">Front-end developer</p>

                <h1 className="font-display text-hero leading-[0.95] font-semibold tracking-[-0.035em]">
                    {[0, 1].map((line) => (
                        <span key={line} className="block">
                            {HEADLINE.map(([word, l], i) =>
                                l === line ? (
                                    <span
                                        key={word}
                                        className="inline-block overflow-hidden pr-[0.25em] pb-[0.08em] align-bottom">
                                        <span
                                            className={`inline-block animate-rise ${word === 'alive.' ? 'text-accent' : ''}`}
                                            style={{ animationDelay: `${0.15 + i * 0.09}s` }}>
                                            {word}
                                        </span>
                                    </span>
                                ) : null
                            )}
                        </span>
                    ))}
                </h1>

                <div className="mt-8 flex flex-col gap-7 sm:mt-10 md:flex-row md:items-end md:justify-between">
                    <p
                        className="max-w-xl animate-rise text-lead leading-relaxed text-muted"
                        style={{ animationDelay: '0.55s' }}>
                        Real-time, interactive interfaces built with React, TypeScript and WebGL,
                        with a fine-arts eye for detail.
                    </p>
                    <div
                        className="pointer-events-auto flex animate-rise flex-wrap gap-3"
                        style={{ animationDelay: '0.7s' }}>
                        <a
                            href="#work"
                            className="group inline-flex h-12 press items-center rounded-full bg-accent px-6 font-medium text-white shadow-accent hover:bg-fg hover:text-bg">
                            <RollText>View work</RollText>
                        </a>
                        <a
                            href="#contact"
                            className="group inline-flex h-12 press items-center rounded-full border border-line bg-bg/40 px-6 font-medium backdrop-blur hover:border-fg">
                            <RollText>Get in touch</RollText>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
