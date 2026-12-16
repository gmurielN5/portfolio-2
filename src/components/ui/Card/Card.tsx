import clsx from 'clsx';
import type { ComponentProps, ElementType } from 'react';

type CardProps<T extends ElementType> = { as?: T } & ComponentProps<T>;

/** Raised surface shared by the project cards and the contact form. Padding is set by the caller. */
export function Card<T extends ElementType = 'div'>({ as, className, ...rest }: CardProps<T>) {
    const Tag = as ?? 'div';
    return (
        <Tag
            className={clsx('rounded-3xl border border-line bg-surface shadow-card', className)}
            {...rest}
        />
    );
}
