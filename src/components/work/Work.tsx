'use client';

import { useRef } from 'react';

import { GALLERY_QUERY, gsap, useGSAP } from '@/lib/gsap';
import { projects } from '@/lib/projects';

import { ProjectPanel } from './ProjectPanel';

export function Work() {
    const root = useRef<HTMLElement>(null);
    const track = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            gsap.timeline({
                scrollTrigger: {
                    trigger: '[data-work-header]',
                    start: 'top 75%',
                    end: '+=50%',
                    scrub: true
                }
            })
                .from('[data-title]', { opacity: 0, x: 250 })
                .from('[data-subtitle]', { opacity: 0, y: 100 }, '+=0.5');

            // Horizontal gallery on desktop; a plain vertical stack on small screens.
            const mm = gsap.matchMedia();
            mm.add(`${GALLERY_QUERY} and (prefers-reduced-motion: no-preference)`, () => {
                const panels = gsap.utils.toArray<HTMLElement>('[data-panel]');
                const horizontal = gsap.to(panels, {
                    xPercent: -100 * (panels.length - 1),
                    ease: 'none',
                    scrollTrigger: {
                        trigger: track.current,
                        pin: true,
                        scrub: 0.1,
                        snap: 1 / (panels.length - 1),
                        end: () => `+=${track.current!.scrollWidth - window.innerWidth}`,
                        invalidateOnRefresh: true
                    }
                });

                panels.forEach((panel) => {
                    gsap.timeline({
                        scrollTrigger: {
                            trigger: panel,
                            containerAnimation: horizontal,
                            start: 'left center',
                            toggleActions: 'play pause resume reset'
                        }
                    })
                        .from(panel.querySelector('[data-card]'), {
                            opacity: 0,
                            x: 100,
                            duration: 1.5
                        })
                        .from(
                            panel.querySelector('img'),
                            { clipPath: 'inset(0% 0% 0% 100%)', scale: 1.3, duration: 1.5 },
                            '<'
                        );
                });
            });
        },
        { scope: root }
    );

    return (
        <section ref={root} id="work" aria-labelledby="work-title">
            <header
                data-work-header
                className="relative flex flex-col items-center overflow-hidden px-4 pt-12">
                <h2
                    id="work-title"
                    data-title
                    className="absolute top-12 text-display-sm leading-normal font-thin text-steel">
                    Selected
                </h2>
                <p data-subtitle className="text-display leading-[2.5] font-black uppercase">
                    Projects
                </p>
            </header>

            <div ref={track} className="flex flex-col gallery:h-svh gallery:w-max gallery:flex-row">
                {projects.map((project) => (
                    <div
                        key={project.title}
                        data-panel
                        className="flex w-full items-center justify-center overflow-hidden px-4 py-6 sm:px-8 sm:py-10 gallery:h-svh gallery:w-screen gallery:p-0">
                        <ProjectPanel project={project} />
                    </div>
                ))}
            </div>
        </section>
    );
}
