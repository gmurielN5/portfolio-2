// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import type { ContactState } from '@/components/sections/Contact/actions';

import { ContactForm } from './ContactForm';

const values = { name: 'Ada', email: 'nope', subject: 'Hi', message: '' };

function submitWith(result: ContactState) {
    const props = { action: vi.fn(), pending: false };
    const { rerender } = render(<ContactForm {...props} state={{ status: 'idle' }} />);
    rerender(<ContactForm {...props} state={result} />);
}

describe('ContactForm', () => {
    afterEach(cleanup);

    it('does not take focus on first render', () => {
        render(<ContactForm action={vi.fn()} pending={false} state={{ status: 'idle' }} />);

        expect(document.activeElement).toBe(document.body);
    });

    it('announces invalid fields and focuses the first one', () => {
        submitWith({
            status: 'error',
            message: 'Check the fields',
            fieldErrors: { email: ['Bad email'], message: ['Missing'] },
            values
        });

        expect(screen.getByRole('alert').textContent).toBe('Check the fields');
        expect(document.activeElement).toBe(screen.getByLabelText('Email'));
    });

    it('announces a failed send and focuses the button to retry', () => {
        submitWith({ status: 'error', message: 'Sending failed', values });

        expect(screen.getByRole('alert').textContent).toBe('Sending failed');
        expect(document.activeElement).toBe(screen.getByRole('button'));
    });
});
