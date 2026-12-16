// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Card } from './Card';

describe('Card', () => {
    it('renders a div with the card surface and merges extra classes', () => {
        render(<Card className="p-6">Content</Card>);

        const card = screen.getByText('Content');
        expect(card.tagName).toBe('DIV');
        expect(card.className).toContain('rounded-3xl');
        expect(card.className).toContain('p-6');
    });

    it('can render as another element', () => {
        render(<Card as="article">Project</Card>);

        expect(screen.getByRole('article').textContent).toBe('Project');
    });
});
