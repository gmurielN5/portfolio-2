'use client';

import { useRef } from 'react';

import { SectionLabel } from '@/components/SectionLabel';
import { useReveal } from '@/hooks/useReveal';
import { GALLERY_QUERY, gsap, useGSAP } from '@/lib/gsap';
import { projects } from '@/lib/projects';

import { ProjectPanel } from './ProjectPanel';

export function Work() {
    const root = useRef<HTMLElement>(null);
    const track = useRef<HTMLDivElement>(null);
    const progress = useRef<HTMLDivElement>(null);
    useReveal(root);

    useGSAP(
        () => {
            // Pinned horizontal gallery on large screens; a plain vertical stack elsewhere.
            const mm = gsap.matchMedia();
            mm.add(`${GALLERY_QUERY} and (prefers-reduced-motion: no-preference)`, () => {
                const panels = gsap.utils.toArray<HTMLElement>('[data-panel]');
                gsap.to(panels, {
                    xPercent: -100 * (panels.length - 1),
                    ease: 'none',
                    scrollTrigger: {
                        trigger: track.current,
                        pin: true,
                        scrub: 0.4,
                        snap: {
                            snapTo: 1 / (panels.length - 1),
                            duration: { min: 0.2, max: 0.6 },
                            ease: 'power2.inOut'
                        },
                        end: () => `+=${track.current!.scrollWidth - window.innerWidth}`,
                        invalidateOnRefresh: true,
                        onUpdate: (self) => gsap.set(progress.current, { scaleX: self.progress })
                    }
                });
            });
        },
        { scope: root }
    );

    return (
        <section ref={root} id="work" aria-labelledby="work-title" className="scroll-mt-14">
            <header className="mx-auto max-w-[100rem] gutter pb-10 lg:pb-4">
                <SectionLabel index="02" data-reveal>
                    Selected work
                </SectionLabel>
                <h2
                    id="work-title"
                    data-reveal
                    className="mt-6 font-display text-h2 leading-[0.95] font-semibold tracking-[-0.035em]">
                    Things I&rsquo;ve built
                </h2>
            </header>

            <div ref={track} className="relative gallery:h-svh gallery:overflow-hidden">
                <div className="flex flex-col gap-6 gallery:h-full gallery:w-max gallery:flex-row gallery:gap-0">
                    {projects.map((project, i) => (
                        <div
                            key={project.title}
                            data-panel
                            className="flex w-full justify-center gutter gallery:h-full gallery:w-screen gallery:pt-20 gallery:pb-14">
                            <ProjectPanel project={project} index={i} total={projects.length} />
                        </div>
                    ))}
                </div>

                <div
                    aria-hidden
                    className="absolute inset-x-0 bottom-6 hidden gutter gallery:block">
                    <div className="h-px w-full bg-line">
                        <div ref={progress} className="h-full origin-left scale-x-0 bg-accent" />
                    </div>
                </div>
            </div>
        </section>
    );
}
