// @vitest-environment jsdom
import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { intro, useIntro } from './useIntro';

describe('intro store', () => {
    it('merges updates and notifies subscribers', () => {
        const listener = vi.fn();
        const unsubscribe = intro.subscribe(listener);

        intro.set({ active: true });
        intro.set({ ready: true });

        expect(intro.get()).toMatchObject({ active: true, ready: true, done: false });
        expect(listener).toHaveBeenCalledTimes(2);

        unsubscribe();
        intro.set({ done: true });
        expect(listener).toHaveBeenCalledTimes(2);
    });

    it('re-renders components using useIntro when the state changes', () => {
        const { result } = renderHook(() => useIntro());

        act(() => intro.set({ done: false }));
        expect(result.current.done).toBe(false);

        act(() => intro.set({ done: true }));
        expect(result.current.done).toBe(true);
    });
});
