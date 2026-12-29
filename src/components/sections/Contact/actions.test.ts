import { beforeEach, describe, expect, it, vi } from 'vitest';

import { sendContactEmail } from '@/lib/mailer/mailer';

import { sendContact } from './actions';

vi.mock('@/lib/mailer/mailer', () => ({ sendContactEmail: vi.fn() }));

const idle = { status: 'idle' } as const;

function form(fields: Record<string, string>) {
    const data = new FormData();
    for (const [key, value] of Object.entries(fields)) data.set(key, value);
    return data;
}

const valid = {
    name: 'Ada Jones',
    email: 'ada@example.com',
    subject: 'Hello',
    message: 'A project idea.'
};

describe('sendContact', () => {
    beforeEach(() => {
        vi.mocked(sendContactEmail).mockReset();
    });

    it('sends a valid message and reports success', async () => {
        const result = await sendContact(idle, form(valid));

        expect(result.status).toBe('success');
        expect(sendContactEmail).toHaveBeenCalledWith(valid);
    });

    it('trims whitespace before sending', async () => {
        await sendContact(idle, form({ ...valid, name: '  Ada  ' }));

        expect(sendContactEmail).toHaveBeenCalledWith({ ...valid, name: 'Ada' });
    });

    it('returns field errors and keeps the values when fields are invalid', async () => {
        const input = { ...valid, email: 'not-an-email', message: '   ' };
        const result = await sendContact(idle, form(input));

        expect(result.status).toBe('error');
        if (result.status !== 'error') return;
        expect(Object.keys(result.fieldErrors ?? {}).sort()).toEqual(['email', 'message']);
        expect(result.values).toEqual(input);
        expect(sendContactEmail).not.toHaveBeenCalled();
    });

    it('accepts bots that fill the honeypot without sending, and logs it', async () => {
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
        const result = await sendContact(idle, form({ ...valid, hp_check: 'Spam Inc' }));

        expect(result.status).toBe('success');
        expect(sendContactEmail).not.toHaveBeenCalled();
        expect(warn).toHaveBeenCalledOnce();
        warn.mockRestore();
    });

    it('logs the cause but reports a generic error when the email fails to send', async () => {
        const log = vi.spyOn(console, 'error').mockImplementation(() => {});
        const cause = new Error('SMTP down');
        vi.mocked(sendContactEmail).mockRejectedValueOnce(cause);

        const result = await sendContact(idle, form(valid));

        expect(result).toMatchObject({ status: 'error', values: valid });
        if (result.status === 'error') expect(result.message).not.toContain('SMTP');
        expect(log).toHaveBeenCalledWith(expect.any(String), cause);
        log.mockRestore();
    });
});
