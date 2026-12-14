'use client';

import { Loader } from '@react-three/drei';
import dynamic from 'next/dynamic';
import { useRef } from 'react';

import { useCursorHover } from '@/components/cursor/CursorProvider';
import { gsap, useGSAP } from '@/lib/gsap';

// WebGL + WASM physics are client-only; keep them out of the server bundle.
const Scene = dynamic(() => import('./Scene'), { ssr: false });

const LINES = ['Hi!', "I'm", 'Muriel', 'Ganne'];

export function Hero() {
    const root = useRef<HTMLElement>(null);
    const scrollHover = useCursorHover('scroll');

    useGSAP(
        () => {
            gsap.to('[data-hero-line]', {
                opacity: 0,
                x: -250,
                stagger: 0.15,
                ease: 'power1.in',
                scrollTrigger: {
                    trigger: root.current,
                    start: 'top top',
                    end: 'bottom 25%',
                    scrub: true
                }
            });
        },
        { scope: root }
    );

    return (
        <section ref={root} className="relative h-svh w-full overflow-hidden">
            <div className="absolute inset-0">
                <Scene />
            </div>
            <Loader />

            <h1 className="pointer-events-none absolute top-[max(4.5rem,12svh)] left-6 z-10 font-display text-[clamp(3.5rem,min(22vw,17svh),8rem)] leading-[0.95] uppercase text-shadow-lg sm:left-12 lg:left-20">
                {LINES.map((line) => (
                    <span key={line} data-hero-line className="block">
                        {[...line].map((char, i) => (
                            <span
                                key={i}
                                className="inline-block animate-letter-in opacity-0"
                                style={{ animationDelay: `${0.5 + i / 3}s` }}>
                                {char}
                            </span>
                        ))}
                    </span>
                ))}
            </h1>

            <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 z-10 hidden h-[35%] pointer-fine:block"
                {...scrollHover}
            />
        </section>
    );
}
