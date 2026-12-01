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
            className="flex min-h-svh w-full flex-col items-center justify-center gap-8 px-6 py-16 lg:flex-row">
            <div className="flex w-full flex-col justify-center px-2 lg:w-1/2 lg:-rotate-90">
                <h2 data-heading className="text-[8vw] leading-[1.2] font-black uppercase">
                    Contact
                </h2>
                <p data-subheading className="font-display text-[6vw] leading-none">
                    me
                </p>
                <div data-social className="mt-4">
                    <a
                        href={GITHUB_PROFILE}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub profile"
                        className="inline-block hover:text-slate">
                        <StackIcon id="github" size={32} />
                    </a>
                </div>
            </div>

            <div data-form className="w-full lg:w-1/2">
                {state.status === 'success' ? (
                    <p role="status" className="font-display text-[6vw] leading-none">
                        {state.message}
                    </p>
                ) : (
                    <ContactForm action={formAction} pending={pending} state={state} />
                )}
            </div>
        </footer>
    );
}
