'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger, useGSAP);
gsap.defaults({ duration: 1, ease: 'power4.out' });

export { gsap, ScrollTrigger, useGSAP };
