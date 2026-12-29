'use client';

import { useEffect, useRef, useState } from 'react';

import { gsap } from '@/lib/gsap/gsap';
import { intro } from '@/hooks/useIntro/useIntro';

import { hero, site } from '@/data/content/content';

const MIN_DURATION = 1.8; // seconds: long enough to read, short enough not to annoy
const MAX_WAIT = 10_000; // ms: reveal anyway if WebGL never reports ready
const WORD_INTERVAL = 380; // ms between tech words

/**
 * Intro shown until the 3D scene is ready: tech words cycle in the same face as the
 * 3D clouds while a gallery-style progress line fills. Ends on "ALIVE." and lifts
 * like a curtain while the camera flies into the starfield.
 * Scrolling stays locked meanwhile so visitors can't skip past the hero.
 * Without JavaScript, CSS hides it instead (see `.intro-loader` in globals.css).
 */
export function IntroLoader() {
    const root = useRef<HTMLDivElement>(null);
    const word = useRef<HTMLSpanElement>(null);
    const percent = useRef<HTMLSpanElement>(null);
    const bar = useRef<HTMLDivElement>(null);
    const content = useRef<HTMLDivElement>(null);
    const [gone, setGone] = useState(false);

    useEffect(() => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const html = document.documentElement;
        const el = root.current!;

        // Scripts arrived so late that the CSS fallback already revealed the page: leave it be.
        if (getComputedStyle(el).visibility === 'hidden') {
            intro.set({ active: false, done: true });
            return;
        }
        el.style.animation = 'none'; // JavaScript is in charge now

        // Start from the top; links to a section jump there just before the curtain lifts.
        history.scrollRestoration = 'manual';
        window.scrollTo(0, 0);
        html.classList.add('is-loading');
        intro.set({ active: true, done: false });

        // Pick up where the CSS-only pre-hydration animation left the bar.
        const startScale = new DOMMatrix(getComputedStyle(bar.current!).transform).a || 0;
        bar.current!.style.animation = 'none';
        const progress = { value: startScale * 100 };
        const render = () => {
            const v = Math.round(progress.value);
            if (percent.current) percent.current.textContent = `${String(v).padStart(3, '0')}%`;
            if (bar.current) bar.current.style.transform = `scaleX(${v / 100})`;
        };
        render();

        // Creep towards 90% while loading; the last 10% waits for the scene.
        const creep = gsap.to(progress, {
            value: 90,
            duration: reduce ? 0.4 : 3.5,
            ease: 'power2.out',
            onUpdate: render
        });

        // Cycle tech words, each sliding up through a mask.
        const show = (text: string, accent = false) => {
            if (!word.current) return;
            word.current.textContent = text;
            word.current.classList.toggle('text-accent', accent);
            if (!reduce) {
                gsap.fromTo(
                    word.current,
                    { yPercent: 105 },
                    { yPercent: 0, duration: 0.45, ease: 'expo.out', overwrite: true }
                );
            }
        };
        let index = 0;
        const cycle = window.setInterval(() => {
            index = (index + 1) % hero.words.length;
            show(hero.words[index]!);
        }, WORD_INTERVAL);

        let finished = false;
        const finish = () => {
            if (finished) return;
            finished = true;
            creep.kill();
            gsap.timeline({ delay: Math.max(0, MIN_DURATION - creep.time()) })
                .to(progress, { value: 100, duration: 0.5, ease: 'power2.inOut', onUpdate: render })
                .add(() => {
                    window.clearInterval(cycle);
                    show(hero.loader.finalWord, true);
                })
                // Hold "ALIVE." for a beat, then lift the curtain while the camera flies in.
                .add(() => {
                    html.classList.remove('is-loading');
                    intro.set({ done: true });
                    // Only now is the layout final: the pinned gallery adds height above Contact.
                    const id = window.location.hash.slice(1);
                    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
                }, '+=0.6')
                .to(
                    el,
                    reduce
                        ? { opacity: 0, duration: 0.4 }
                        : { yPercent: -100, duration: 1.4, ease: 'power4.inOut' },
                    '<'
                )
                // The content drifts up a little slower than the curtain for a soft parallax.
                .to(
                    content.current,
                    reduce ? {} : { yPercent: -35, opacity: 0, duration: 1.1, ease: 'power3.in' },
                    '<'
                )
                .add(() => setGone(true));
        };

        const unsubscribe = intro.subscribe(() => {
            if (intro.get().ready) finish();
        });
        if (intro.get().ready) finish();
        const timeout = window.setTimeout(finish, MAX_WAIT);

        return () => {
            unsubscribe();
            window.clearTimeout(timeout);
            window.clearInterval(cycle);
            creep.kill();
            html.classList.remove('is-loading');
        };
    }, []);

    if (gone) return null;

    return (
        <div
            ref={root}
            role="status"
            aria-label={hero.loader.label}
            className="intro-loader fixed inset-0 z-[60] flex flex-col bg-bg gutter pb-8 sm:pb-10">
            <noscript>
                <style>{`.intro-loader { display: none } .intro-gate .animate-rise { animation-delay: 0s !important }`}</style>
            </noscript>
            {/* Mirrors the nav bar exactly, so the name stays put when the page is revealed. */}
            <p className="flex h-14 shrink-0 items-center font-display font-semibold">
                {site.name}
            </p>

            <div ref={content} className="flex flex-1 items-center justify-center overflow-hidden">
                <span
                    ref={word}
                    aria-hidden
                    className="block font-['Bebas_Neue_Local'] text-[clamp(4.5rem,17vw,14rem)] leading-[0.9] tracking-wide">
                    {hero.words[0]}
                </span>
            </div>

            <div>
                <div className="mb-4 flex justify-end label">
                    <span ref={percent} className="text-fg tabular-nums">
                        000%
                    </span>
                </div>
                {/* Same thin line + cobalt fill as the gallery progress bar. */}
                <div className="h-px w-full bg-line">
                    <div
                        ref={bar}
                        className="h-full origin-left bg-accent"
                        style={{
                            transform: 'scaleX(0)',
                            animation: 'loader-pre 1.4s cubic-bezier(0.16, 1, 0.3, 1) forwards'
                        }}
                    />
                </div>
            </div>
        </div>
    );
}
