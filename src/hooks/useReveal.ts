'use client';

import type { RefObject } from 'react';

import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';

/**
 * Fades `[data-reveal]` children up once as they enter the viewport.
 * Deliberately subtle and one-shot (not scrubbed to the scrollbar).
 */
export function useReveal(scope: RefObject<HTMLElement | null>) {
    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add('(prefers-reduced-motion: no-preference)', () => {
                const els = gsap.utils.toArray<HTMLElement>('[data-reveal]', scope.current);
                gsap.set(els, { opacity: 0, y: 24 });
                ScrollTrigger.batch(els, {
                    start: 'top 88%',
                    once: true,
                    onEnter: (els) =>
                        gsap.to(els, { opacity: 1, y: 0, duration: 0.9, stagger: 0.08 })
                });
            });
        },
        { scope }
    );
}
