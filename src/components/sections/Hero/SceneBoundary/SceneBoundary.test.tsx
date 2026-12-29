// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { intro } from '@/hooks/useIntro/useIntro';

import { SceneBoundary } from './SceneBoundary';

function Broken(): never {
    throw new Error('WebGL unavailable');
}

describe('SceneBoundary', () => {
    beforeEach(() => {
        intro.set({ active: true, ready: false, done: false });
        vi.spyOn(console, 'error').mockImplementation(() => {});
    });
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('keeps the rest of the page and releases the intro when the scene throws', () => {
        render(
            <>
                <SceneBoundary>
                    <Broken />
                </SceneBoundary>
                <p>Page content</p>
            </>
        );

        expect(screen.getByText('Page content')).toBeTruthy();
        expect(intro.get().ready).toBe(true);
    });

    it('renders a working scene without marking it ready early', () => {
        render(<SceneBoundary>Scene</SceneBoundary>);

        expect(screen.getByText('Scene')).toBeTruthy();
        expect(intro.get().ready).toBe(false);
    });
});
