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
            className="grid w-[90%] gap-4 rounded-xl bg-ink p-6 shadow-card md:h-[90%] md:grid-cols-[1fr_3fr] md:grid-rows-[auto_1fr] md:gap-x-6 md:p-8">
            <h3 className="text-center font-display text-[12vw] leading-none md:col-span-2 md:text-left md:text-[6vw]">
                {title}
            </h3>

            <div className="flex flex-col items-center gap-6 text-center md:items-start md:justify-between md:text-left">
                <ul className="hidden md:block">
                    {services.map((service) => (
                        <li
                            key={service}
                            className="text-sm leading-normal font-extralight tracking-[0.2rem] uppercase">
                            {service}
                        </li>
                    ))}
                </ul>

                <p className="text-sm leading-[1.8] tracking-[0.2rem]">{description}</p>

                <div>
                    <h4 className="font-display text-2xl">Stack</h4>
                    <ul className="mt-2 flex flex-wrap justify-center gap-3 text-mist md:justify-start">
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
                className="relative row-start-2 block aspect-video overflow-hidden rounded-xl md:row-start-auto md:aspect-auto"
                {...linkHover}>
                <Image
                    src={image}
                    alt={`${title} screenshot`}
                    fill
                    sizes="(min-width: 768px) 70vw, 90vw"
                    className="object-cover"
                />
            </a>
        </article>
    );
}
