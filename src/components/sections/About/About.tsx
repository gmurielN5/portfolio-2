'use client';

import { useRef } from 'react';

import { Card } from '@/components/ui/Card/Card';
import { SectionLabel } from '@/components/ui/SectionLabel/SectionLabel';
import { about } from '@/data/content/content';
import { useReveal } from '@/hooks/useReveal/useReveal';

export function About() {
    const root = useRef<HTMLElement>(null);
    useReveal(root);

    return (
        <section
            ref={root}
            id="about"
            aria-labelledby="about-title"
            className="mx-auto max-w-[100rem] scroll-mt-14 gutter py-24 sm:py-32 lg:py-40">
            <SectionLabel data-reveal>About</SectionLabel>

            <div className="mt-10 grid gap-10 sm:mt-14 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-9 lg:col-start-4">
                    <h2
                        id="about-title"
                        data-split
                        className="font-display text-[clamp(1.75rem,3.6vw,3.5rem)] leading-[1.12] font-medium tracking-[-0.025em] text-balance">
                        {about.heading.lead}{' '}
                        <span className="text-muted">{about.heading.rest}</span>
                    </h2>

                    <p
                        data-reveal
                        className="mt-8 max-w-2xl text-lead leading-relaxed text-muted sm:mt-10">
                        {about.intro}
                    </p>

                    <dl className="mt-14 grid gap-4 sm:mt-20 sm:grid-cols-2">
                        {about.facts.map(({ title, body }) => (
                            <Card key={title} data-reveal className="p-6 sm:p-7">
                                <dt className="font-mono text-xs tracking-[0.08em] text-accent uppercase">
                                    {title}
                                </dt>
                                <dd className="mt-3 leading-relaxed">{body}</dd>
                            </Card>
                        ))}
                    </dl>
                </div>
            </div>
        </section>
    );
}
