import clsx from 'clsx';
import type { ComponentProps } from 'react';

interface SectionLabelProps extends ComponentProps<'p'> {
    index: string;
}

/** "(01) About"-style eyebrow shared by every section. */
export function SectionLabel({ index, className, children, ...rest }: SectionLabelProps) {
    return (
        <p className={clsx('flex items-center gap-3 label', className)} {...rest}>
            <span className="text-accent">({index})</span>
            <span aria-hidden className="h-px w-8 bg-line" />
            {children}
        </p>
    );
}
