// @vitest-environment jsdom
import { act, renderHook } from '@testing-library/react';
import type { ReactNode } from 'react';
import { describe, expect, it, vi } from 'vitest';

import { CursorProvider, useCursor, useCursorHover } from './CursorContext';

const wrapper = ({ children }: { children: ReactNode }) => (
    <CursorProvider>{children}</CursorProvider>
);

describe('CursorContext', () => {
    it('starts with the default cursor', () => {
        const { result } = renderHook(() => useCursor(), { wrapper });

        expect(result.current.variant).toBe('default');
    });

    it('switches variant while hovering and back on leave', () => {
        const { result } = renderHook(
            () => ({ cursor: useCursor(), hover: useCursorHover('link') }),
            { wrapper }
        );

        act(() => result.current.hover.onPointerEnter());
        expect(result.current.cursor.variant).toBe('link');

        act(() => result.current.hover.onPointerLeave());
        expect(result.current.cursor.variant).toBe('default');
    });

    it('throws a clear error when used outside the provider', () => {
        vi.spyOn(console, 'error').mockImplementation(() => {});

        expect(() => renderHook(() => useCursor())).toThrow('inside <CursorProvider>');
    });
});
