import clsx from 'clsx';
import { useEffect, useRef } from 'react';

import type { ContactField, ContactState } from '@/components/sections/Contact/actions';
import { contact } from '@/data/content/content';

interface ContactFormProps {
    action: (formData: FormData) => void;
    pending: boolean;
    state: ContactState;
}

const fields: {
    name: ContactField;
    type?: string;
    autoComplete?: string;
    multiline?: boolean;
    half?: boolean;
}[] = [
    { name: 'name', type: 'text', autoComplete: 'name', half: true },
    { name: 'email', type: 'email', autoComplete: 'email', half: true },
    { name: 'subject', type: 'text' },
    { name: 'message', multiline: true }
];

const inputClass =
    'w-full rounded-xl border border-line bg-bg px-4 text-fg outline-none transition-colors placeholder:text-muted/60 hover:border-muted focus:border-accent focus:ring-4 focus:ring-accent-soft aria-invalid:border-red-400';

export function ContactForm({ action, pending, state }: ContactFormProps) {
    const errors = state.status === 'error' ? state.fieldErrors : undefined;
    const values = state.status === 'error' ? state.values : undefined;

    // A rejected submit remounts the form (see `key`), which drops focus. Put it back on the
    // first invalid field, or on the button when sending failed and a retry is all it takes.
    const form = useRef<HTMLFormElement>(null);
    useEffect(() => {
        if (state.status !== 'error') return;
        form.current
            ?.querySelector<HTMLElement>(
                state.fieldErrors ? '[aria-invalid="true"]' : 'button[type="submit"]'
            )
            ?.focus();
    }, [state]);

    return (
        <form
            ref={form}
            key={JSON.stringify(values)}
            action={action}
            className="relative grid gap-4 sm:grid-cols-2"
            noValidate>
            {fields.map(({ name, type, autoComplete, multiline, half }) => {
                const error = errors?.[name]?.[0];
                const common = {
                    id: name,
                    name,
                    required: true,
                    autoComplete,
                    defaultValue: values?.[name],
                    'aria-invalid': error ? true : undefined,
                    'aria-describedby': error ? `${name}-error` : undefined,
                    className: clsx(
                        inputClass,
                        multiline ? 'h-32 resize-none py-3 sm:h-36' : 'h-11'
                    )
                };
                return (
                    <div
                        key={name}
                        className={clsx('flex flex-col gap-1.5', !half && 'sm:col-span-2')}>
                        <label htmlFor={name} className="text-sm font-medium">
                            {contact.form.fields[name]}
                        </label>
                        {multiline ? <textarea {...common} /> : <input type={type} {...common} />}
                        {error && (
                            <p id={`${name}-error`} className="text-sm text-red-400">
                                {error}
                            </p>
                        )}
                    </div>
                );
            })}

            {/* Honeypot, hidden from people and assistive tech. The name must not look like a
                real field, or browser autofill may fill it. Keep in sync with actions.ts. */}
            <input
                type="text"
                name="hp_check"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden
                className="absolute -left-[9999px] size-px opacity-0"
            />

            <div className="flex flex-col-reverse gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                {state.status === 'error' ? (
                    <p role="alert" className="text-sm text-red-400">
                        {state.message}
                    </p>
                ) : (
                    <p className="text-sm text-muted">{contact.form.required}</p>
                )}
                <button
                    type="submit"
                    disabled={pending}
                    className="inline-flex h-12 press items-center justify-center rounded-full bg-accent px-7 font-medium text-white shadow-accent hover:bg-fg hover:text-bg disabled:opacity-60">
                    {pending ? contact.form.sending : contact.form.submit}
                </button>
            </div>
        </form>
    );
}
