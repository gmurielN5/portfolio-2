import clsx from 'clsx';
import type { ComponentProps } from 'react';

/** Editorial section opener: a full-width hairline with the section name beneath it. */
export function SectionLabel({ className, children, ...rest }: ComponentProps<'p'>) {
    return (
        <p className={clsx('border-t border-line pt-4 label text-fg', className)} {...rest}>
            {children}
        </p>
    );
}
