'use client';

import Lenis from 'lenis';
import { useEffect, type ReactNode } from 'react';

import { gsap, ScrollTrigger } from '@/lib/gsap';
import { intro } from '@/components/sections/Hero/intro';

/**
 * Lenis smooth scrolling driven by GSAP's ticker so ScrollTrigger stays in sync.
 * Lenis uses native scroll, so ScrollTrigger needs no scrollerProxy.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const lenis = new Lenis({ autoRaf: false, anchors: { offset: -56 } });
        lenis.on('scroll', ScrollTrigger.update);

        const tick = (time: number) => lenis.raf(time * 1000);
        gsap.ticker.add(tick);
        gsap.ticker.lagSmoothing(0);

        // Hold scrolling while an intro loader is on screen.
        const syncIntro = () => {
            const { active, done } = intro.get();
            if (active && !done) lenis.stop();
            else lenis.start();
        };
        syncIntro();
        const unsubscribe = intro.subscribe(syncIntro);

        return () => {
            unsubscribe();
            gsap.ticker.remove(tick);
            lenis.destroy();
        };
    }, []);

    return children;
}
