'use client';

import { useRef } from 'react';

import { gsap, useGSAP } from '@/lib/gsap';

const LINES = [
    'With a passion for design,',
    'animation and interaction.',
    'Self-taught programmer',
    'who love to solve challenging',
    'problems and learn the latest',
    'technologies.'
];

export function About() {
    const root = useRef<HTMLElement>(null);

    useGSAP(
        () => {
            gsap.timeline({
                scrollTrigger: {
                    trigger: root.current,
                    start: 'top 75%',
                    end: 'center center',
                    scrub: true
                }
            })
                .from('[data-title]', { opacity: 0, x: 250 })
                .from('[data-subtitle]', { opacity: 0, y: 100 }, '+=0.5')
                .from('[data-line]', { opacity: 0, y: 100, stagger: 0.3 });
        },
        { scope: root }
    );

    return (
        <section
            ref={root}
            id="about"
            className="flex min-h-svh w-full items-center justify-center px-4 py-16 sm:px-8">
            <div className="w-full max-w-6xl rounded-xl bg-ink px-5 py-10 shadow-card sm:p-10 md:w-4/5">
                <header className="relative flex flex-col items-center overflow-hidden">
                    <h2
                        data-title
                        className="absolute top-0 text-display-sm leading-normal font-thin text-steel">
                        Full Stack
                    </h2>
                    <p
                        data-subtitle
                        className="text-display leading-[2.5] font-black text-mist uppercase">
                        Developer
                    </p>
                </header>
                <div>
                    {LINES.map((line) => (
                        <div key={line} className="overflow-hidden py-2 text-center">
                            <p
                                data-line
                                className="text-sm leading-[1.8] tracking-[0.15em] uppercase sm:text-base md:text-lg md:tracking-[0.2rem]">
                                {line}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
