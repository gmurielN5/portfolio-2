'use client';

import { useSyncExternalStore } from 'react';

/**
 * Tiny shared state for the intro sequence.
 * - active: a loader is on the page (so scrolling should wait for it)
 * - ready:  the WebGL scene (fonts + physics) has mounted
 * - done:   the loader has started revealing the page
 * Read with `intro.get()` inside render loops, or `useIntro()` in components.
 */
export interface IntroState {
    active: boolean;
    ready: boolean;
    done: boolean;
}

const SERVER_STATE: IntroState = { active: false, ready: false, done: false };
let state: IntroState = SERVER_STATE;
const listeners = new Set<() => void>();

export const intro = {
    get: () => state,
    set(patch: Partial<IntroState>) {
        state = { ...state, ...patch };
        listeners.forEach((listener) => listener());
    },
    subscribe(listener: () => void) {
        listeners.add(listener);
        return () => {
            listeners.delete(listener);
        };
    }
};

export function useIntro() {
    return useSyncExternalStore(intro.subscribe, intro.get, () => SERVER_STATE);
}
