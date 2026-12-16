'use client';

import { useActionState, useRef } from 'react';

import { sendContact, type ContactState } from '@/app/actions';
import { SectionLabel } from '@/components/SectionLabel';
import { useReveal } from '@/hooks/useReveal';

import { ContactForm } from './ContactForm';

const initialState: ContactState = { status: 'idle' };

export function Contact() {
    const root = useRef<HTMLElement>(null);
    const [state, formAction, pending] = useActionState(sendContact, initialState);
    useReveal(root);

    return (
        <footer ref={root} id="contact" className="scroll-mt-14 pt-20 sm:pt-24 lg:pt-8">
            <div className="mx-auto max-w-[100rem] gutter">
                <SectionLabel data-reveal>Contact</SectionLabel>
            </div>
            <div className="mx-auto mt-8 grid max-w-[100rem] gap-10 gutter lg:mt-6 lg:grid-cols-12 lg:items-center lg:gap-8">
                {/* On large screens the heading sits beside the form so it all fits one screen. */}
                <div className="lg:col-span-5">
                    <h2
                        data-split
                        className="font-display text-h2 leading-[0.95] font-semibold tracking-[-0.035em] text-balance lg:text-[clamp(2.75rem,4.6vw,5rem)]">
                        Let&rsquo;s build something <span className="text-accent">together.</span>
                    </h2>
                    <p
                        data-reveal
                        className="mt-6 max-w-md text-lead leading-relaxed text-muted lg:mt-8">
                        Open to new projects, roles and collaborations. Have an idea worth
                        exploring? Start the conversation here.
                    </p>
                </div>

                <div
                    data-reveal
                    className="rounded-3xl border border-line bg-surface p-5 shadow-card sm:p-6 lg:col-span-7">
                    {state.status === 'success' ? (
                        <p
                            role="status"
                            className="py-16 text-center font-display text-h3 leading-tight font-semibold tracking-tight">
                            {state.message}
                        </p>
                    ) : (
                        <ContactForm action={formAction} pending={pending} state={state} />
                    )}
                </div>
            </div>

            <div className="mx-auto mt-14 flex max-w-[100rem] flex-col gap-3 border-t border-line gutter py-5 text-sm text-muted sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
                <p>© {new Date().getFullYear()} Muriel Ganne</p>
                <a
                    href="#top"
                    aria-label="Back to top"
                    className="inline-flex size-11 items-center justify-center rounded-full border border-line text-lg transition-colors hover:border-fg hover:text-fg">
                    ↑
                </a>
            </div>
        </footer>
    );
}
