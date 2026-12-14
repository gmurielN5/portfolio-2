'use client';

import { Text } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { BallCollider, RigidBody } from '@react-three/rapier';
import { useState } from 'react';
import { Spherical, Vector3 } from 'three';

const FONT_URL = '/fonts/BebasNeue-Regular.woff';

interface SphereConfig {
    radius: number;
    size: number;
    color: string;
    word: string;
    points: Vector3[];
    x: number;
}

const pick = <T,>(list: readonly T[]): T => list[Math.floor(Math.random() * list.length)]!;

/** Evenly spread `rings × rings` points over a sphere of the given radius. */
function spherePoints(radius: number, rings: number): Vector3[] {
    const points: Vector3[] = [];
    const spherical = new Spherical();
    const phiSpan = Math.PI / (rings + 1);
    const thetaSpan = (Math.PI * 2) / rings;
    for (let i = 1; i <= rings; i++) {
        for (let j = 0; j < rings; j++) {
            spherical.set(radius, phiSpan * i, thetaSpan * j);
            points.push(new Vector3().setFromSpherical(spherical));
        }
    }
    return points;
}

function createSpheres(
    count: number,
    colors: string[],
    words: string[],
    halfWidth: number
): SphereConfig[] {
    return Array.from({ length: count }, () => {
        const radius = Math.floor(Math.random() * 15 + 5);
        return {
            radius,
            size: Math.random() / 1.5,
            color: pick(colors),
            word: pick(words),
            points: spherePoints(radius, Math.floor(Math.random() * 5 + 3)),
            x: (Math.random() * 2 - 1) * halfWidth * 0.8
        };
    });
}

interface WordSpheresProps {
    count: number;
    colors: string[];
    words: string[];
}

export function WordSpheres({ count, colors, words }: WordSpheresProps) {
    // Random layout is generated once per mount (lazy state initialiser keeps render pure).
    const { width, height } = useThree((s) => s.viewport);
    const [spheres] = useState(() => createSpheres(count, colors, words, Math.min(width / 2, 4)));

    return spheres.map((sphere, i) => (
        <RigidBody key={i} colliders={false} position={[sphere.x, height, 0]}>
            <BallCollider args={[1]} />
            {sphere.points.map((pos, j) => (
                <Text
                    key={j}
                    position={pos}
                    font={FONT_URL}
                    fontSize={sphere.size}
                    color={sphere.color}
                    anchorX="center"
                    anchorY="middle">
                    {sphere.word}
                </Text>
            ))}
        </RigidBody>
    ));
}
