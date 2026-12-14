import clsx from 'clsx';

import type { ContactField, ContactState } from '@/app/actions';

interface ContactFormProps {
    action: (formData: FormData) => void;
    pending: boolean;
    state: ContactState;
}

const fields: { name: ContactField; label: string; type?: string; multiline?: boolean }[] = [
    { name: 'name', label: 'Name', type: 'text' },
    { name: 'email', label: 'Email', type: 'email' },
    { name: 'subject', label: 'Subject', type: 'text' },
    { name: 'message', label: 'Message', multiline: true }
];

const inputClass =
    'w-full border border-mist bg-transparent p-4 text-mist outline-none transition-colors focus:bg-mist focus:text-ink aria-invalid:border-red-400';

export function ContactForm({ action, pending, state }: ContactFormProps) {
    const errors = state.status === 'error' ? state.fieldErrors : undefined;
    const values = state.status === 'error' ? state.values : undefined;

    return (
        // Re-key on each failed submit so defaultValue picks up the values the server echoed back.
        <form
            key={JSON.stringify(values)}
            action={action}
            className="relative flex flex-col gap-2 pb-28"
            noValidate>
            {fields.map(({ name, label, type, multiline }) => {
                const error = errors?.[name]?.[0];
                const common = {
                    id: name,
                    name,
                    required: true,
                    defaultValue: values?.[name],
                    'aria-invalid': error ? true : undefined,
                    'aria-describedby': error ? `${name}-error` : undefined,
                    className: clsx(inputClass, multiline ? 'h-48 resize-none sm:h-64' : 'h-12')
                };
                return (
                    <div key={name}>
                        <label
                            htmlFor={name}
                            className="font-display text-xl leading-[2.75rem] sm:text-2xl sm:leading-[3rem]">
                            {label}:
                        </label>
                        {multiline ? <textarea {...common} /> : <input type={type} {...common} />}
                        {error && (
                            <p id={`${name}-error`} className="mt-1 text-sm text-red-400">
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

            {state.status === 'error' && !errors && (
                <p role="alert" className="text-sm text-red-400">
                    {state.message}
                </p>
            )}

            <button
                type="submit"
                disabled={pending}
                className="absolute right-0 bottom-0 size-20 rounded-full bg-mist font-display text-2xl text-ink transition-colors duration-700 hover:bg-slate disabled:opacity-60 sm:size-24">
                {pending ? 'Sending…' : 'Send'}
            </button>
        </form>
    );
}
