'use client';

import clsx from 'clsx';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

import { work } from '@/data/content/content';
import { gsap } from '@/lib/gsap/gsap';

import { useCursor } from '@/context/CursorContext/CursorContext';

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

const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, label';

function Cursor() {
    const { variant } = useCursor();
    const dot = useRef<HTMLDivElement>(null);
    const ring = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);
    const [overInteractive, setOverInteractive] = useState(false);

    useEffect(() => {
        const dotEl = dot.current;
        const ringEl = ring.current;
        if (!dotEl || !ringEl) return;

        document.documentElement.classList.add('has-custom-cursor');

        // quickTo moves the cursor without re-rendering React on every mousemove.
        // The dot is near-instant; the ring trails behind for a soft, weighted feel.
        const dotX = gsap.quickTo(dotEl, 'x', { duration: 0.08, ease: 'power3' });
        const dotY = gsap.quickTo(dotEl, 'y', { duration: 0.08, ease: 'power3' });
        const ringX = gsap.quickTo(ringEl, 'x', { duration: 0.45, ease: 'power3' });
        const ringY = gsap.quickTo(ringEl, 'y', { duration: 0.45, ease: 'power3' });

        const onMove = (e: PointerEvent) => {
            dotX(e.clientX);
            dotY(e.clientY);
            ringX(e.clientX);
            ringY(e.clientY);
            setVisible(true);
        };
        const onOver = (e: PointerEvent) => {
            setOverInteractive(!!(e.target as Element | null)?.closest?.(INTERACTIVE));
        };
        const onLeave = () => setVisible(false);

        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerover', onOver);
        document.documentElement.addEventListener('pointerleave', onLeave);
        return () => {
            document.documentElement.classList.remove('has-custom-cursor');
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerover', onOver);
            document.documentElement.removeEventListener('pointerleave', onLeave);
        };
    }, []);

    const view = variant === 'link';
    const state = view ? 'view' : overInteractive ? 'hover' : 'idle';

    return (
        <div
            aria-hidden
            className="pointer-events-none fixed inset-0 z-1000 transition-opacity duration-200"
            style={{ opacity: visible ? 1 : 0 }}>
            <div ref={ring} className="absolute top-0 left-0">
                <div
                    className={clsx(
                        'flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-500 ease-out-expo',
                        state === 'idle' && 'size-9 border-fg/40',
                        state === 'hover' && 'size-14 border-accent bg-accent/15',
                        state === 'view' && 'size-0 border-transparent'
                    )}
                />
            </div>
            <div ref={dot} className="absolute top-0 left-0">
                {view && <LinkCursor />}
                <span
                    className={clsx(
                        'block size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-fg transition-opacity duration-200',
                        view && 'opacity-0'
                    )}
                />
            </div>
        </div>
    );
}

/** Spinning "View Project" badge shown over project images (from the original site). */
function LinkCursor() {
    return (
        <svg
            viewBox="0 0 500 500"
            className="absolute top-0 left-0 size-40 -translate-x-1/2 -translate-y-1/2 animate-spin-slow">
            <defs>
                <path id="cursor-circle" d="M250,400 a150,150 0 0,1 0,-300 a150,150 0 0,1 0,300Z" />
            </defs>
            <text
                textLength="900"
                fontSize="70"
                className="fill-accent font-['Bebas_Neue_Local'] tracking-wide">
                <textPath href="#cursor-circle">{work.card.cursor}</textPath>
            </text>
        </svg>
    );
}
