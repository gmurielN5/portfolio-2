// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { RollText } from './RollText';

describe('RollText', () => {
    it('gives the button a clean accessible name despite the duplicated letters', () => {
        render(
            <button className="group">
                <RollText>View work</RollText>
            </button>
        );

        expect(screen.getByRole('button', { name: 'View work' })).toBeTruthy();
    });

    it('renders each letter twice inside a hidden layer for the roll', () => {
        const { container } = render(<RollText>Hi</RollText>);

        const hidden = container.querySelector('[aria-hidden]');
        expect(hidden?.textContent).toBe('HHii');
    });
});
