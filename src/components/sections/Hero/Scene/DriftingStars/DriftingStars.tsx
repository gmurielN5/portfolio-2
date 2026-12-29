'use client';

import { Stars } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group } from 'three';

/** Slowly turning starfield, so the background never feels frozen. */
export function DriftingStars({ still }: { still: boolean }) {
    const ref = useRef<Group>(null);
    useFrame((_, delta) => {
        if (ref.current && !still) ref.current.rotation.y += delta * 0.01;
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
                speed={still ? 0 : 0.6}
            />
        </group>
    );
}
