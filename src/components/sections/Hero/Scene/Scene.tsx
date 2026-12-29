'use client';

import { Canvas } from '@react-three/fiber';
import { Physics } from '@react-three/rapier';
import { Suspense, useEffect, useState } from 'react';

import { hero } from '@/data/content/content';
import { intro } from '@/hooks/useIntro/useIntro';

import { Bounds } from './Bounds/Bounds';
import { DriftingStars } from './DriftingStars/DriftingStars';
import { FOV, REST_Z } from './restViewport';
import { Rig } from './Rig/Rig';
import { WordSpheres } from './WordSpheres/WordSpheres';

const COLORS = ['#4F6BFF', '#4F6BFF', '#8FA0FF', '#E8ECF5'];

const BG = '#0b1020';

/** Rendered inside Suspense, so it only mounts once fonts and physics have loaded. */
function Ready() {
    useEffect(() => {
        intro.set({ ready: true });
    }, []);
    return null;
}

export function Scene() {
    // Reduced motion: same composition, held still.
    const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    return (
        <Canvas
            dpr={[1, 2]}
            camera={{ position: [0, 0, 48], fov: FOV, near: 2.5, far: 1000 }}
            gl={{ antialias: false, stencil: false, powerPreference: 'high-performance' }}>
            <color attach="background" args={[BG]} />
            {/* Depth fog: far words fade into the navy and emerge as the camera flies in. */}
            <fog attach="fog" args={[BG, REST_Z + 3, REST_Z + 20]} />
            <Rig still={still} />
            <Suspense fallback={null}>
                <DriftingStars still={still} />
                {/* Zero gravity: words drift and bounce inside the viewport box. */}
                <Physics gravity={[0, 0, 0]} paused={still}>
                    <Bounds />
                    <WordSpheres colors={COLORS} words={hero.words} count={9} still={still} />
                </Physics>
                <Ready />
            </Suspense>
        </Canvas>
    );
}
