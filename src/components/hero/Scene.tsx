'use client';

import { Stars } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { Physics } from '@react-three/rapier';
import { Suspense } from 'react';

import { Bounds } from './Bounds';
import { WordSpheres } from './WordSpheres';

// Single-accent palette: cobalt, a lighter cobalt and cool white.
const COLORS = ['#4F6BFF', '#4F6BFF', '#8FA0FF', '#E8ECF5'];
const WORDS = ['REACT', 'TYPESCRIPT', 'WEBGL', 'THREE.JS', 'GSAP', 'NODE.JS', 'REAL-TIME'];

export default function Scene() {
    return (
        <Canvas
            dpr={[1, 2]}
            camera={{ position: [0, 0, 5], fov: 75, near: 2.5 }}
            gl={{ antialias: false, stencil: false, powerPreference: 'high-performance' }}>
            <color attach="background" args={['#0b1020']} />
            <Suspense fallback={null}>
                <Stars radius={400} factor={8} count={2500} saturation={0} fade />
                {/* Zero gravity: words drift and bounce inside the viewport box. */}
                <Physics gravity={[0, 0, 0]}>
                    <Bounds />
                    <WordSpheres colors={COLORS} words={WORDS} count={9} />
                </Physics>
            </Suspense>
        </Canvas>
    );
}
