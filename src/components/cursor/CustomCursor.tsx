'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

import { gsap } from '@/lib/gsap';

import { useCursor } from './CursorProvider';

const FINE_POINTER = '(hover: hover) and (pointer: fine)';

function subscribe(onChange: () => void) {
    const mql = window.matchMedia(FINE_POINTER);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
}

function useHasFinePointer() {
    return useSyncExternalStore(
        subscribe,
        () => window.matchMedia(FINE_POINTER).matches,
        () => false
    );
}

export function CustomCursor() {
    const enabled = useHasFinePointer();
    return enabled ? <Cursor /> : null;
}

function Cursor() {
    const { variant } = useCursor();
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        document.documentElement.classList.add('has-custom-cursor');

        // quickTo moves the cursor without re-rendering React on every mousemove.
        const xTo = gsap.quickTo(el, 'x', { duration: 0.15, ease: 'power3' });
        const yTo = gsap.quickTo(el, 'y', { duration: 0.15, ease: 'power3' });

        const onMove = (e: PointerEvent) => {
            xTo(e.clientX);
            yTo(e.clientY);
            setVisible(true);
        };
        const onLeave = () => setVisible(false);

        window.addEventListener('pointermove', onMove);
        document.documentElement.addEventListener('pointerleave', onLeave);
        return () => {
            document.documentElement.classList.remove('has-custom-cursor');
            window.removeEventListener('pointermove', onMove);
            document.documentElement.removeEventListener('pointerleave', onLeave);
        };
    }, []);

    return (
        <div
            ref={ref}
            aria-hidden
            className="pointer-events-none fixed top-0 left-0 z-1000 transition-opacity duration-200"
            style={{ opacity: visible ? 1 : 0 }}>
            <div className="-translate-x-1/2 -translate-y-1/2">
                {variant === 'scroll' && <ScrollCursor />}
                {variant === 'link' && <LinkCursor />}
                {variant === 'default' && <span className="block size-5 rounded-full bg-mist" />}
            </div>
        </div>
    );
}

function ScrollCursor() {
    return (
        <span className="flex size-48 items-center justify-center rounded-full border border-mist font-display text-xl tracking-wide">
            Scroll
        </span>
    );
}

function LinkCursor() {
    return (
        <svg viewBox="0 0 500 500" className="size-36 animate-spin-slow">
            <defs>
                <path id="cursor-circle" d="M250,400 a150,150 0 0,1 0,-300 a150,150 0 0,1 0,300Z" />
            </defs>
            <text
                textLength="900"
                fontSize="64"
                className="fill-mist stroke-ink font-display tracking-wide">
                <textPath href="#cursor-circle">View Project · View Project ·</textPath>
            </text>
        </svg>
    );
}
