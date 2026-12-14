'use client';

import Image from 'next/image';

import { useCursorHover } from '@/components/cursor/CursorProvider';
import { StackIcon } from '@/components/StackIcon';
import type { Project } from '@/lib/projects';

export function ProjectPanel({ project }: { project: Project }) {
    const { title, services, description, stack, image, link, repo } = project;
    const linkHover = useCursorHover('link');

    return (
        <article
            data-card
            className="grid w-full max-w-3xl gap-5 rounded-xl bg-ink p-5 shadow-card sm:p-8 gallery:h-[90%] gallery:w-[90%] gallery:max-w-none gallery:grid-cols-[minmax(16rem,1fr)_3fr] gallery:grid-rows-[auto_minmax(0,1fr)] gallery:gap-x-8">
            <h3 className="text-center font-display text-[clamp(3rem,12vw,5rem)] leading-none sm:text-left gallery:col-span-2 gallery:text-[clamp(3.5rem,6vw,7rem)]">
                {title}
            </h3>

            <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left gallery:min-h-0 gallery:justify-between">
                <ul className="hidden sm:block">
                    {services.map((service) => (
                        <li
                            key={service}
                            className="text-sm leading-normal font-extralight tracking-[0.2rem] uppercase">
                            {service}
                        </li>
                    ))}
                </ul>

                <p className="max-w-prose text-sm leading-[1.8] tracking-[0.12em] sm:text-base gallery:text-sm gallery:tracking-[0.2rem]">
                    {description}
                </p>

                <div>
                    <h4 className="font-display text-2xl">Stack</h4>
                    <ul className="mt-2 flex flex-wrap justify-center gap-3 text-mist sm:justify-start">
                        {stack.map((id) => (
                            <li key={id}>
                                <StackIcon id={id} />
                            </li>
                        ))}
                    </ul>
                </div>

                {repo && (
                    <a
                        href={repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 font-display text-2xl hover:text-slate">
                        <StackIcon id="github" />
                        Source code
                    </a>
                )}
            </div>

            <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${title}`}
                className="relative row-start-2 block aspect-video overflow-hidden rounded-xl gallery:row-start-auto gallery:aspect-auto"
                {...linkHover}>
                <Image
                    src={image}
                    alt={`${title} screenshot`}
                    fill
                    sizes="(min-width: 1024px) 65vw, (min-width: 832px) 768px, 92vw"
                    className="object-cover"
                />
            </a>
        </article>
    );
}
