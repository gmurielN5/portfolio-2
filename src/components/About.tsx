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
            className="flex min-h-svh w-full items-center justify-center px-4 pt-12">
            <div className="w-full max-w-6xl rounded-xl bg-ink p-8 shadow-card md:w-4/5">
                <header className="relative flex flex-col items-center overflow-hidden">
                    <h2
                        data-title
                        className="absolute top-0 text-[7.5vw] leading-normal font-thin text-steel">
                        Full Stack
                    </h2>
                    <p
                        data-subtitle
                        className="text-[8vw] leading-[2.5] font-black text-mist uppercase">
                        Developer
                    </p>
                </header>
                <div>
                    {LINES.map((line) => (
                        <div key={line} className="overflow-hidden py-2 text-center">
                            <p
                                data-line
                                className="text-sm leading-[1.8] tracking-[0.2rem] uppercase md:text-lg">
                                {line}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
