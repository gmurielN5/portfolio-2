'use server';

import { z } from 'zod';

import { contact } from '@/data/content/content';
import { sendContactEmail } from '@/lib/mailer/mailer';

const { validation } = contact.messages;

const contactSchema = z.object({
    name: z.string().trim().min(1, validation.name).max(100),
    email: z.email(validation.email),
    subject: z.string().trim().min(1, validation.subject).max(200),
    message: z.string().trim().min(1, validation.message).max(5000)
});

export type ContactField = keyof z.infer<typeof contactSchema>;

export type ContactState =
    | { status: 'idle' }
    | { status: 'success'; message: string }
    | {
          status: 'error';
          message: string;
          fieldErrors?: Partial<Record<ContactField, string[]>>;
          values?: Partial<Record<ContactField, string>>;
      };

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
    if (formData.get('hp_check')) {
        console.warn('Contact form: honeypot filled, message not sent');
        return { status: 'success', message: contact.messages.success };
    }

    const raw = Object.fromEntries(
        (['name', 'email', 'subject', 'message'] as const).map((k) => [
            k,
            String(formData.get(k) ?? '')
        ])
    ) as Record<ContactField, string>;

    const parsed = contactSchema.safeParse(raw);
    if (!parsed.success) {
        return {
            status: 'error',
            message: contact.messages.invalid,
            fieldErrors: z.flattenError(parsed.error).fieldErrors,
            values: raw
        };
    }

    try {
        await sendContactEmail(parsed.data);
        return { status: 'success', message: contact.messages.success };
    } catch (error) {
        console.error('Contact form: failed to send email', error);
        return {
            status: 'error',
            message: contact.messages.failed,
            values: raw
        };
    }
}
