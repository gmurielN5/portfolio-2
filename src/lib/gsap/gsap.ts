'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
gsap.defaults({ duration: 1, ease: 'power4.out' });

/** When the horizontal project gallery applies. Keep in sync with the `gallery` variant in globals.css. */
export const GALLERY_QUERY =
    '(min-width: 64rem) and (min-height: 37.5rem) and (prefers-reduced-motion: no-preference)';

export { gsap, ScrollTrigger, SplitText, useGSAP };
