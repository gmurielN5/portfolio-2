import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const sendMail = vi.fn();

vi.mock('server-only', () => ({}));
vi.mock('nodemailer', () => ({ default: { createTransport: () => ({ sendMail }) } }));

const { sendContactEmail } = await import('./mailer');

const message = {
    name: 'Ada "The Countess" Lovelace',
    email: 'ada@example.com',
    subject: 'Hello',
    message: '<script>alert(1)</script>\nSecond line & more'
};

describe('sendContactEmail', () => {
    beforeEach(() => {
        sendMail.mockReset();
        vi.stubEnv('MAIL_USERNAME', 'inbox@example.com');
    });
    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it('sends to the configured inbox with the sender as reply-to', async () => {
        await sendContactEmail(message);

        const mail = sendMail.mock.calls[0]![0];
        expect(mail.to).toBe('inbox@example.com');
        expect(mail.replyTo).toEqual({ name: message.name, address: message.email });
        expect(mail.subject).toBe('Hello');
        expect(mail.text).toBe(message.message);
    });

    it('escapes HTML in the message body and keeps line breaks', async () => {
        await sendContactEmail(message);

        const { html } = sendMail.mock.calls[0]![0];
        expect(html).not.toContain('<script>');
        expect(html).toContain('&lt;script&gt;');
        expect(html).toContain('<br>Second line &amp; more');
    });

    it('strips quotes from the display name so the from header stays valid', async () => {
        await sendContactEmail(message);

        expect(sendMail.mock.calls[0]![0].from).toBe(
            '"Ada The Countess Lovelace via portfolio" <inbox@example.com>'
        );
    });

    it('throws when no inbox is configured', async () => {
        vi.stubEnv('MAIL_USERNAME', '');

        await expect(sendContactEmail(message)).rejects.toThrow('MAIL_USERNAME');
        expect(sendMail).not.toHaveBeenCalled();
    });
});
