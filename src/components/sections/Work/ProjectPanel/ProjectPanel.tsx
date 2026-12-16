'use client';

import Image from 'next/image';
import { FiArrowUpRight } from 'react-icons/fi';

import { useCursorHover } from '@/components/cursor/CursorProvider';
import { RollText } from '@/components/ui/RollText';
import { StackIcon, stackLabel } from '@/components/ui/StackIcon';
import type { Project } from '@/data/projects';

interface ProjectPanelProps {
    project: Project;
}

export function ProjectPanel({ project }: ProjectPanelProps) {
    const { title, services, description, stack, image, link, repo } = project;
    const linkHover = useCursorHover('link');

    return (
        <article className="grid w-full max-w-3xl gap-6 rounded-3xl border border-line bg-surface p-4 shadow-card sm:p-6 gallery:h-full gallery:max-w-none gallery:grid-cols-[minmax(19rem,1fr)_2.4fr] gallery:gap-8 gallery:p-8">
            <div className="flex flex-col gap-6 p-2 sm:p-0 gallery:min-h-0 gallery:justify-between">
                <div data-card-item>
                    <h3 className="font-display text-h3 leading-none font-semibold tracking-[-0.03em]">
                        {title}
                    </h3>
                    <ul className="mt-5 flex flex-wrap gap-2">
                        {services.map((service) => (
                            <li
                                key={service}
                                className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                                {service}
                            </li>
                        ))}
                    </ul>
                </div>

                <p data-card-item className="max-w-prose leading-relaxed text-muted">
                    {description}
                </p>

                <div data-card-item className="flex flex-col gap-6">
                    <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
                        {stack.map((id) => (
                            <li
                                key={id}
                                className="inline-flex items-center gap-2 rounded-lg bg-surface-2 px-2.5 py-1.5 text-xs">
                                <StackIcon id={id} size={14} className="text-accent" />
                                {stackLabel(id)}
                            </li>
                        ))}
                    </ul>

                    <div className="flex flex-wrap gap-3">
                        <a
                            href={link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex h-11 press items-center gap-1.5 rounded-full bg-fg px-5 text-sm font-medium text-bg hover:bg-accent hover:text-white hover:shadow-accent">
                            <RollText>View project</RollText>
                            <FiArrowUpRight className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                        {repo && (
                            <a
                                href={repo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex h-11 press items-center gap-2 rounded-full border border-line px-5 text-sm font-medium hover:border-fg">
                                <StackIcon id="github" size={16} />
                                <RollText>Source</RollText>
                            </a>
                        )}
                    </div>
                </div>
            </div>

            <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${title}`}
                tabIndex={-1}
                className="group relative order-first block aspect-video overflow-hidden rounded-2xl bg-surface-2 gallery:order-none gallery:aspect-auto"
                {...linkHover}>
                {/* Wider than its frame so the gallery can slide it for an inner parallax. */}
                <div data-parallax className="absolute -inset-x-[8%] inset-y-0">
                    <Image
                        src={image}
                        alt={`${title} screenshot`}
                        fill
                        sizes="(min-width: 1024px) 75vw, (min-width: 832px) 830px, 100vw"
                        className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                    />
                </div>
            </a>
        </article>
    );
}
