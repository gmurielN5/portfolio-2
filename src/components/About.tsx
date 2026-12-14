'use client';

import { useRef } from 'react';

import { SectionLabel } from '@/components/SectionLabel';
import { useReveal } from '@/hooks/useReveal';

const FACTS = [
    {
        title: 'Focus',
        body: 'Real-time dashboards, control surfaces and monitoring tools, plus interactive 3D and motion for the web.'
    },
    {
        title: 'Toolkit',
        body: 'React, TypeScript, Next.js, Node.js, Three.js / React Three Fiber, GSAP, Tailwind CSS.'
    },
    {
        title: 'Background',
        body: 'Trained in fine arts and fashion marketing, then years of brand and digital design before moving into code.'
    }
];

export function About() {
    const root = useRef<HTMLElement>(null);
    useReveal(root);

    return (
        <section
            ref={root}
            id="about"
            aria-labelledby="about-title"
            className="mx-auto max-w-[100rem] scroll-mt-14 gutter py-24 sm:py-32 lg:py-40">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
                <SectionLabel index="01" className="lg:col-span-3" data-reveal>
                    About
                </SectionLabel>

                <div className="lg:col-span-9">
                    <h2
                        id="about-title"
                        data-reveal
                        className="font-display text-[clamp(1.75rem,3.6vw,3.5rem)] leading-[1.12] font-medium tracking-[-0.025em] text-balance">
                        I build interfaces for software that runs live,{' '}
                        <span className="text-muted">
                            where every millisecond, every state change and every pixel of motion is
                            felt by the person using it.
                        </span>
                    </h2>

                    <p
                        data-reveal
                        className="mt-8 max-w-2xl text-lead leading-relaxed text-muted sm:mt-10">
                        My path into code came through design, so I sit comfortably between the
                        Figma file and the render loop: shaping components, systems and animation
                        that feel as good as they look.
                    </p>

                    <dl className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line shadow-card sm:mt-20 sm:grid-cols-3">
                        {FACTS.map(({ title, body }) => (
                            <div key={title} data-reveal className="bg-bg p-6 sm:p-7">
                                <dt className="font-mono text-xs tracking-[0.08em] text-accent uppercase">
                                    {title}
                                </dt>
                                <dd className="mt-3 leading-relaxed">{body}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </section>
    );
}
