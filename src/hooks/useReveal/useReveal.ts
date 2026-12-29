'use client';

import type { RefObject } from 'react';

import { gsap, ScrollTrigger, SplitText, useGSAP } from '@/lib/gsap/gsap';

/**
 * One-shot entrance motion (never scrubbed to the scrollbar):
 * - `[data-split]` headings slide up line by line from behind a mask.
 * - `[data-reveal]` elements fade up.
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

                gsap.utils.toArray<HTMLElement>('[data-split]', scope.current).forEach((el) => {
                    // autoSplit re-splits after fonts load / resizes; onSplit returns the tween
                    // so SplitText can carry its progress over to the new lines.
                    SplitText.create(el, {
                        type: 'lines',
                        mask: 'lines',
                        autoSplit: true,
                        onSplit: (self) => {
                            // Tight line heights are shorter than p, g and j: extend each mask
                            // below its line, without moving the layout, so tails aren't cut off.
                            gsap.set(self.masks, {
                                paddingBottom: '0.2em',
                                marginBottom: '-0.2em'
                            });
                            return gsap.from(self.lines, {
                                yPercent: 135, // past the extended mask
                                duration: 1.1,
                                ease: 'expo.out',
                                stagger: 0.09,
                                scrollTrigger: { trigger: el, start: 'top 88%', once: true }
                            });
                        }
                    });
                });
            });
        },
        { scope }
    );
}
