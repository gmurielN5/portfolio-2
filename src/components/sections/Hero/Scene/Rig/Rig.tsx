'use client';

import { useFrame } from '@react-three/fiber';
import { useRef, useState } from 'react';
import { MathUtils } from 'three';

import { intro } from '@/components/sections/Hero/intro';

import { REST_Z } from '@/components/sections/Hero/Scene/restViewport';

const START_Z = 48; // camera starts deep in the starfield…
const FLIGHT = 2.6; // …and flies in over this many seconds once the loader lifts

const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

/** Intro fly-in through the stars, then a gentle pointer parallax. */
export function Rig() {
    const start = useRef<number | null>(null);
    const [{ reduce, hover }] = useState(() => ({
        reduce: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        hover: window.matchMedia('(hover: hover)').matches
    }));

    useFrame(({ camera, clock, pointer }, delta) => {
        if (start.current === null && intro.get().done) start.current = clock.elapsedTime;
        const t =
            reduce || !intro.get().active
                ? 1
                : start.current === null
                  ? 0
                  : Math.min((clock.elapsedTime - start.current) / FLIGHT, 1);

        camera.position.z = REST_Z + (START_Z - REST_Z) * (1 - easeOutQuart(t));
        const px = hover ? pointer.x * 0.5 : 0;
        const py = hover ? pointer.y * 0.3 : 0;
        camera.position.x = MathUtils.damp(camera.position.x, px, 2.5, delta);
        camera.position.y = MathUtils.damp(camera.position.y, py, 2.5, delta);
        camera.lookAt(0, 0, 0);
    });

    return null;
}
