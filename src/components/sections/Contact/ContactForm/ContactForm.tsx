import clsx from 'clsx';

import type { ContactField, ContactState } from '@/components/sections/Contact/actions';
import { RollText } from '@/components/ui/RollText';

interface ContactFormProps {
    action: (formData: FormData) => void;
    pending: boolean;
    state: ContactState;
}

const fields: {
    name: ContactField;
    label: string;
    type?: string;
    autoComplete?: string;
    multiline?: boolean;
    half?: boolean;
}[] = [
    { name: 'name', label: 'Name', type: 'text', autoComplete: 'name', half: true },
    { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', half: true },
    { name: 'subject', label: 'Subject', type: 'text' },
    { name: 'message', label: 'Message', multiline: true }
];

const inputClass =
    'w-full rounded-xl border border-line bg-bg px-4 text-fg outline-none transition-colors placeholder:text-muted/60 hover:border-muted focus:border-accent focus:ring-4 focus:ring-accent-soft aria-invalid:border-red-400';

export function ContactForm({ action, pending, state }: ContactFormProps) {
    const errors = state.status === 'error' ? state.fieldErrors : undefined;
    const values = state.status === 'error' ? state.values : undefined;

    return (
        // Re-key on each failed submit so defaultValue picks up the values the server echoed back.
        <form
            key={JSON.stringify(values)}
            action={action}
            className="relative grid gap-4 sm:grid-cols-2"
            noValidate>
            {fields.map(({ name, label, type, autoComplete, multiline, half }) => {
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
                            {label}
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

            {/* Honeypot field, hidden from people and assistive tech. */}
            <input
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden
                className="absolute -left-[9999px] size-px opacity-0"
            />

            <div className="flex flex-col-reverse gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                {state.status === 'error' && !errors ? (
                    <p role="alert" className="text-sm text-red-400">
                        {state.message}
                    </p>
                ) : (
                    <p className="text-sm text-muted">All fields are required.</p>
                )}
                <button
                    type="submit"
                    disabled={pending}
                    className="group inline-flex h-12 press items-center justify-center rounded-full bg-accent px-7 font-medium text-white shadow-accent hover:bg-fg hover:text-bg disabled:opacity-60">
                    <RollText>{pending ? 'Sending…' : 'Send message'}</RollText>
                </button>
            </div>
        </form>
    );
}
