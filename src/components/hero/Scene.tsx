'use client';

import { Stars } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { Physics } from '@react-three/rapier';
import { Suspense } from 'react';

import { Bounds } from './Bounds';
import { WordSpheres } from './WordSpheres';

const COLORS = ['#F24D2E', '#46F248', '#16D6F2', '#F22287', '#F28B3A'];
const WORDS = ['JAVASCRIPT', 'CSS', 'HTML', 'Node.Js', 'Three.js'];

export default function Scene() {
    return (
        <Canvas
            dpr={[1, 2]}
            camera={{ position: [0, 0, 5], fov: 75 }}
            gl={{ antialias: false, stencil: false, powerPreference: 'high-performance' }}>
            <color attach="background" args={['#020209']} />
            <Suspense fallback={null}>
                <Stars radius={400} factor={10} count={3000} />
                <Physics>
                    <Bounds />
                    <WordSpheres colors={COLORS} words={WORDS} count={20} />
                </Physics>
            </Suspense>
        </Canvas>
    );
}
