/**
 * Hover "roll": each letter slides up and an identical copy rolls in from below,
 * staggered left to right. Triggered by a parent with the `group` class (link/button).
 * Pure CSS, so it works before hydration and respects reduced motion via globals.css.
 */
export function RollText({ children }: { children: string }) {
    return (
        <span className="relative inline-flex overflow-hidden">
            <span className="sr-only">{children}</span>
            <span aria-hidden className="flex">
                {[...children].map((char, i) => (
                    <span
                        key={i}
                        className="relative inline-block whitespace-pre transition-transform duration-500 ease-out-expo group-hover:-translate-y-full group-focus-visible:-translate-y-full"
                        style={{ transitionDelay: `${i * 15}ms` }}>
                        {char}
                        <span className="absolute top-full left-0">{char}</span>
                    </span>
                ))}
            </span>
        </span>
    );
}
