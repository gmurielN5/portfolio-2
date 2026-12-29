'use client';

import { useRef } from 'react';

import { SectionLabel } from '@/components/ui/SectionLabel/SectionLabel';
import { useReveal } from '@/hooks/useReveal/useReveal';
import { GALLERY_QUERY, gsap, ScrollTrigger, useGSAP } from '@/lib/gsap/gsap';
import { projects } from '@/data/projects/projects';
import { work } from '@/data/content/content';

import { ProjectCard } from './ProjectCard/ProjectCard';

export function Work() {
    const root = useRef<HTMLElement>(null);
    const track = useRef<HTMLDivElement>(null);
    const progress = useRef<HTMLDivElement>(null);
    useReveal(root);

    useGSAP(
        () => {
            // Pinned horizontal gallery on large screens; a plain vertical stack elsewhere.
            const mm = gsap.matchMedia();
            mm.add(GALLERY_QUERY, () => {
                const panels = gsap.utils.toArray<HTMLElement>('[data-panel]');
                const snapToPanel = ScrollTrigger.snapDirectional(1 / (panels.length - 1));
                // Where keyboard focus last parked the page. Snapping would mistake that jump for
                // a fast flick and overshoot, so it holds still while the page is there.
                let parked: { top: number; progress: number } | undefined;

                // Scrolling drives the row now; `clip` also stops focus from shifting it sideways.
                gsap.set(track.current, { overflow: 'clip', scrollLeft: 0 });
                const horizontal = gsap.to(panels, {
                    xPercent: -100 * (panels.length - 1),
                    ease: 'none',
                    scrollTrigger: {
                        trigger: track.current,
                        pin: true,
                        scrub: 0.4,
                        snap: {
                            snapTo: (value, self) =>
                                parked && Math.round(self!.scroll()) === parked.top
                                    ? parked.progress
                                    : snapToPanel(value, self!.direction),
                            duration: { min: 0.2, max: 0.6 },
                            ease: 'power2.inOut'
                        },
                        end: () => `+=${track.current!.scrollWidth - window.innerWidth}`,
                        invalidateOnRefresh: true,
                        onUpdate: (self) => gsap.set(progress.current, { scaleX: self.progress })
                    }
                });

                panels.forEach((panel, i) => {
                    // Inner parallax: the image drifts slower than its card as it crosses the screen.
                    gsap.fromTo(
                        panel.querySelector('[data-parallax]'),
                        { xPercent: 6 },
                        {
                            xPercent: -6,
                            ease: 'none',
                            scrollTrigger: {
                                trigger: panel,
                                containerAnimation: horizontal,
                                start: 'left right',
                                end: 'right left',
                                scrub: true
                            }
                        }
                    );

                    // Title, text and links rise in once as each card arrives (first is already in view).
                    if (i === 0) return;
                    gsap.from(panel.querySelectorAll('[data-card-item]'), {
                        y: 40,
                        opacity: 0,
                        duration: 0.9,
                        ease: 'expo.out',
                        stagger: 0.08,
                        scrollTrigger: {
                            trigger: panel,
                            containerAnimation: horizontal,
                            start: 'left 65%',
                            once: true
                        }
                    });
                });

                // Tabbing to a link in another card scrolls the page to that card.
                const onFocus = (e: FocusEvent) => {
                    const target = e.target as HTMLElement;
                    const index = panels.findIndex((panel) => panel.contains(target));
                    if (index < 0 || !target.matches(':focus-visible')) return;
                    const { start, end } = horizontal.scrollTrigger!;
                    const progress = index / (panels.length - 1);
                    parked = { top: Math.round(start + (end - start) * progress), progress };
                    window.scrollTo({ top: parked.top, behavior: 'instant' });
                };
                const el = track.current!;
                el.addEventListener('focusin', onFocus);
                return () => el.removeEventListener('focusin', onFocus);
            });

            // Vertical stack (phones, small screens, reduced motion): each card's content rises in once as it scrolls into view.
            mm.add(`not all and ${GALLERY_QUERY}`, () => {
                const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                if (reduced) return;
                gsap.utils.toArray<HTMLElement>('[data-panel]').forEach((panel) => {
                    const items = panel.querySelectorAll('[data-card-item]');
                    gsap.from(items, {
                        y: 32,
                        opacity: 0,
                        duration: 0.9,
                        ease: 'expo.out',
                        stagger: 0.08,
                        scrollTrigger: { trigger: items[0], start: 'top 88%', once: true }
                    });
                });
            });
        },
        { scope: root }
    );

    return (
        <section ref={root} id="work" aria-labelledby="work-title" className="scroll-mt-14">
            <header className="mx-auto max-w-[100rem] gutter pb-10 lg:pb-4">
                <SectionLabel data-reveal>{work.label}</SectionLabel>
                <h2
                    id="work-title"
                    data-split
                    className="mt-6 font-display text-h2 leading-[0.95] font-semibold tracking-[-0.035em]">
                    {work.heading}
                </h2>
            </header>

            {/* Natively scrollable until the script takes over, so no project is ever unreachable. */}
            <div ref={track} className="relative gallery:h-svh gallery:overflow-x-auto">
                <div className="flex flex-col gap-6 gallery:h-full gallery:w-max gallery:flex-row gallery:gap-0">
                    {projects.map((project) => (
                        <div
                            key={project.title}
                            data-panel
                            className="flex w-full justify-center gutter gallery:h-full gallery:w-screen gallery:pt-20 gallery:pb-14">
                            <ProjectCard project={project} />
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
