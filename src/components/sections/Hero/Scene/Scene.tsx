'use client';

import { Stars } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { Physics } from '@react-three/rapier';
import { Suspense, useEffect, useRef } from 'react';
import type { Group } from 'three';

import { intro } from '@/hooks/useIntro/useIntro';

import { Bounds } from './Bounds/Bounds';
import { FOV, REST_Z } from './restViewport';
import { Rig } from './Rig/Rig';
import { WordSpheres } from './WordSpheres/WordSpheres';
import { hero } from '@/data/content/content';

// Single-accent palette: cobalt, a lighter cobalt and cool white.
const COLORS = ['#4F6BFF', '#4F6BFF', '#8FA0FF', '#E8ECF5'];

const BG = '#0b1020';

/** Rendered inside Suspense, so it only mounts once fonts and physics have loaded. */
function Ready() {
    useEffect(() => {
        intro.set({ ready: true });
    }, []);
    return null;
}

/** Slowly turning starfield, so the background never feels frozen. */
function DriftingStars() {
    const ref = useRef<Group>(null);
    useFrame((_, delta) => {
        if (ref.current) ref.current.rotation.y += delta * 0.01;
    });
    return (
        <group ref={ref}>
            <Stars
                radius={300}
                depth={80}
                factor={7}
                count={4000}
                saturation={0}
                fade
                speed={0.6}
            />
        </group>
    );
}

export function Scene() {
    return (
        <Canvas
            dpr={[1, 2]}
            camera={{ position: [0, 0, 48], fov: FOV, near: 2.5, far: 1000 }}
            gl={{ antialias: false, stencil: false, powerPreference: 'high-performance' }}>
            <color attach="background" args={[BG]} />
            {/* Depth fog: far words fade into the navy and emerge as the camera flies in. */}
            <fog attach="fog" args={[BG, REST_Z + 3, REST_Z + 20]} />
            <Rig />
            <Suspense fallback={null}>
                <DriftingStars />
                {/* Zero gravity: words drift and bounce inside the viewport box. */}
                <Physics gravity={[0, 0, 0]}>
                    <Bounds />
                    <WordSpheres colors={COLORS} words={hero.words} count={9} />
                </Physics>
                <Ready />
            </Suspense>
        </Canvas>
    );
}
