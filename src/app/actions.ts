'use server';

import { z } from 'zod';

import { sendContactEmail } from '@/lib/mailer';

const contactSchema = z.object({
    name: z.string().trim().min(1, 'Please enter your name.').max(100),
    email: z.email('Please enter a valid email.'),
    subject: z.string().trim().min(1, 'Please add a subject.').max(200),
    message: z.string().trim().min(1, 'Please write a message.').max(5000)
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
    // Honeypot: real users never fill this hidden field.
    if (formData.get('company')) {
        return { status: 'success', message: 'Thanks for your message' };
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
            message: 'Please fill out all fields.',
            fieldErrors: z.flattenError(parsed.error).fieldErrors,
            values: raw
        };
    }

    try {
        await sendContactEmail(parsed.data);
        return { status: 'success', message: 'Thanks for your message' };
    } catch (error) {
        console.error('[contact] failed to send email', error);
        return {
            status: 'error',
            message: 'An error occurred. Please try again.',
            values: raw
        };
    }
}
