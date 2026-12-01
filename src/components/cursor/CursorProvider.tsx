'use client';

import { createContext, use, useState, type ReactNode } from 'react';

export type CursorVariant = 'default' | 'scroll' | 'link';

interface CursorContextValue {
    variant: CursorVariant;
    setVariant: (variant: CursorVariant) => void;
}

const CursorContext = createContext<CursorContextValue | null>(null);

export function CursorProvider({ children }: { children: ReactNode }) {
    const [variant, setVariant] = useState<CursorVariant>('default');
    return <CursorContext value={{ variant, setVariant }}>{children}</CursorContext>;
}

export function useCursor() {
    const ctx = use(CursorContext);
    if (!ctx) throw new Error('useCursor must be used inside <CursorProvider>');
    return ctx;
}

/** Spread onto an element to switch the cursor variant while hovering it. */
export function useCursorHover(variant: CursorVariant) {
    const { setVariant } = useCursor();
    return {
        onPointerEnter: () => setVariant(variant),
        onPointerLeave: () => setVariant('default')
    };
}
