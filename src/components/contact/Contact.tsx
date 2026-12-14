'use client';

import { useActionState, useRef } from 'react';

import { sendContact, type ContactState } from '@/app/actions';
import { StackIcon } from '@/components/StackIcon';
import { gsap, useGSAP } from '@/lib/gsap';
import { GITHUB_PROFILE } from '@/lib/projects';

import { ContactForm } from './ContactForm';

const initialState: ContactState = { status: 'idle' };

export function Contact() {
    const root = useRef<HTMLElement>(null);
    const [state, formAction, pending] = useActionState(sendContact, initialState);

    useGSAP(
        () => {
            gsap.timeline({
                scrollTrigger: {
                    trigger: root.current,
                    start: 'top center',
                    end: 'center center',
                    scrub: true
                }
            })
                .from('[data-heading]', { clipPath: 'inset(0% 100% 0% 0%)', opacity: 0 })
                .from('[data-subheading]', { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0 }, '<50%')
                .from('[data-social]', { opacity: 0, y: 100 }, '+=0.3')
                .from('[data-form]', { opacity: 0 }, '<');
        },
        { scope: root }
    );

    return (
        <footer
            ref={root}
            id="contact"
            className="mx-auto flex min-h-svh w-full max-w-7xl flex-col justify-center gap-10 px-5 py-16 sm:px-10 lg:flex-row lg:items-center lg:gap-16 lg:px-16">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:gap-6">
                {/* Reads bottom-to-top on large screens; writing-mode keeps the box size honest. */}
                <div className="lg:rotate-180 lg:[writing-mode:vertical-rl]">
                    <h2
                        data-heading
                        className="text-[clamp(2.75rem,8vw,8.5rem)] leading-[1.1] font-black uppercase">
                        Contact
                    </h2>
                    <p
                        data-subheading
                        className="font-display text-[clamp(2rem,6vw,6rem)] leading-none">
                        me
                    </p>
                </div>
                <div data-social>
                    <a
                        href={GITHUB_PROFILE}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub profile"
                        className="inline-flex size-11 items-center justify-center hover:text-slate">
                        <StackIcon id="github" size={32} />
                    </a>
                </div>
            </div>

            <div data-form className="w-full lg:flex-1">
                {state.status === 'success' ? (
                    <p
                        role="status"
                        className="font-display text-[clamp(2rem,6vw,5rem)] leading-none">
                        {state.message}
                    </p>
                ) : (
                    <ContactForm action={formAction} pending={pending} state={state} />
                )}
            </div>
        </footer>
    );
}
