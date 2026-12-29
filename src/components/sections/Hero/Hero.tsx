'use client';

import dynamic from 'next/dynamic';

import { hero, site } from '@/data/content/content';

import { useIntro } from '@/hooks/useIntro/useIntro';

import { IntroLoader } from './IntroLoader/IntroLoader';
import { SceneBoundary } from './SceneBoundary/SceneBoundary';

// WebGL + WASM physics are client-only; keep them out of the server bundle.
const Scene = dynamic(() => import('./Scene/Scene').then((m) => m.Scene), { ssr: false });

// Running index across lines, so each headline word rises in with a small stagger.
const headline = hero.headline.lines.map((words, line) =>
    words.map((word, i) => ({
        word,
        order: hero.headline.lines.slice(0, line).flat().length + i
    }))
);

export function Hero() {
    const { done } = useIntro();

    return (
        <section
            id="top"
            className={`relative h-svh min-h-[34rem] w-full overflow-hidden ${done ? '' : 'intro-gate'}`}>
            <IntroLoader />
            <div className="absolute inset-0">
                <SceneBoundary>
                    <Scene />
                </SceneBoundary>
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
                <p className="mb-5 animate-rise label sm:mb-7">{site.role}</p>

                {/* Words are spaced with padding, so give screen readers the real sentence. */}
                <h1
                    aria-label={hero.headline.lines.flat().join(' ')}
                    className="font-display text-hero leading-[0.95] font-semibold tracking-[-0.035em]">
                    {headline.map((words, line) => (
                        <span key={line} className="block">
                            {words.map(({ word, order }) => (
                                <span
                                    key={word}
                                    className="inline-block overflow-hidden pr-[0.25em] pb-[0.08em] align-bottom">
                                    <span
                                        className={`inline-block animate-rise ${word === hero.headline.accent ? 'text-accent' : ''}`}
                                        style={{ animationDelay: `${0.15 + order * 0.09}s` }}>
                                        {word}
                                    </span>
                                </span>
                            ))}
                        </span>
                    ))}
                </h1>

                <div className="mt-8 flex flex-col gap-7 sm:mt-10 md:flex-row md:items-end md:justify-between">
                    <p
                        className="max-w-xl animate-rise text-lead leading-relaxed text-muted"
                        style={{ animationDelay: '0.55s' }}>
                        {hero.intro}
                    </p>
                    <div
                        className="pointer-events-auto flex animate-rise flex-wrap gap-3"
                        style={{ animationDelay: '0.7s' }}>
                        <a
                            href={hero.actions.primary.href}
                            className="inline-flex h-12 press items-center rounded-full bg-accent px-6 font-medium text-white shadow-accent hover:bg-fg hover:text-bg">
                            {hero.actions.primary.label}
                        </a>
                        <a
                            href={hero.actions.secondary.href}
                            className="inline-flex h-12 press items-center rounded-full border border-line bg-bg/40 px-6 font-medium backdrop-blur hover:border-fg">
                            {hero.actions.secondary.label}
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
