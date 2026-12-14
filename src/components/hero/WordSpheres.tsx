'use client';

import { Billboard, Text } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { BallCollider, CoefficientCombineRule, RigidBody } from '@react-three/rapier';
import { useState } from 'react';
import { Spherical, Vector3 } from 'three';

const FONT_URL = '/fonts/BebasNeue-Regular.woff';

interface SphereConfig {
    radius: number;
    size: number;
    color: string;
    word: string;
    points: Vector3[];
    position: [number, number, number];
    velocity: { x: number; y: number; z: number };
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

const drift = () => (Math.random() * 2 - 1) * 0.6;

function createSpheres(
    count: number,
    colors: string[],
    words: string[],
    halfWidth: number,
    halfHeight: number
): SphereConfig[] {
    return Array.from({ length: count }, () => {
        const radius = Math.floor(Math.random() * 8 + 4);
        return {
            radius,
            size: Math.random() / 1.5,
            color: pick(colors),
            word: pick(words),
            points: spherePoints(radius, Math.floor(Math.random() * 3 + 3)),
            position: [
                (Math.random() * 2 - 1) * halfWidth * 0.8,
                (Math.random() * 2 - 1) * halfHeight * 0.8,
                (Math.random() * 2 - 1) * 4
            ],
            velocity: { x: drift(), y: drift(), z: drift() }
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
    const [spheres] = useState(() =>
        createSpheres(
            // Fewer clouds on narrow screens so the copy stays readable.
            Math.max(4, Math.round(count * Math.min(1, width / 12))),
            colors,
            words,
            width / 2,
            height / 2
        )
    );

    return spheres.map((sphere, i) => (
        <RigidBody
            key={i}
            colliders={false}
            position={sphere.position}
            linearVelocity={[sphere.velocity.x, sphere.velocity.y, sphere.velocity.z]}>
            {/* Perfectly bouncy against the walls so the drift never dies out. */}
            <BallCollider
                args={[1]}
                restitution={1}
                restitutionCombineRule={CoefficientCombineRule.Max}
                friction={0}
            />
            {sphere.points.map((pos, j) => (
                // Billboard keeps every word facing the camera, so none read mirrored.
                <Billboard key={j} position={pos}>
                    <Text
                        font={FONT_URL}
                        fontSize={sphere.size}
                        color={sphere.color}
                        fillOpacity={0.85}
                        anchorX="center"
                        anchorY="middle">
                        {sphere.word}
                    </Text>
                </Billboard>
            ))}
        </RigidBody>
    ));
}
