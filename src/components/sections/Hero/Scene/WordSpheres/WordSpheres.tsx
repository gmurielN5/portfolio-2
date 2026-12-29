'use client';

import { Billboard, Text } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import {
    BallCollider,
    CoefficientCombineRule,
    RigidBody,
    type RapierRigidBody
} from '@react-three/rapier';
import { useEffect, useRef, useState } from 'react';
import { Spherical, Vector3, type Group } from 'three';

import { intro } from '@/hooks/useIntro/useIntro';

import { CLOUD_RADIUS, halfBox, returnToBox } from '@/components/sections/Hero/Scene/box';
import { useRestViewport } from '@/components/sections/Hero/Scene/restViewport';

const FONT_URL = '/fonts/BebasNeue-Regular.woff';

const ASSEMBLE_DELAY = 0.5; // s after the loader lifts before the first cloud appears
const ASSEMBLE_STAGGER = 0.12;
const ASSEMBLE_DURATION = 1.4;
const MAX_SPEED = 3.5; // keeps clicks from flinging clouds around forever
const SHOCKWAVE = 14;

/** Overshoots slightly past 1 before settling: the "pop" as each cloud assembles. */
const easeOutBack = (t: number) => {
    const c = 1.4;
    return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
};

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
    /** Show the clouds at full size straight away, without the pop-in. */
    still: boolean;
}

export function WordSpheres({ count, colors, words, still }: WordSpheresProps) {
    // Random layout is generated once per mount (lazy state initialiser keeps render pure).
    const { width, height } = useRestViewport();
    const gl = useThree((s) => s.gl);
    const bodies = useRef<(RapierRigidBody | null)[]>([]);
    const clouds = useRef<(Group | null)[]>([]);
    const start = useRef<number | null>(null);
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

    // Clouds assemble (scale in) one by one as the camera flies in, and drift at a capped speed.
    useFrame(({ clock }) => {
        const { active, done } = intro.get();
        if (start.current === null && (done || !active)) start.current = clock.elapsedTime;

        clouds.current.forEach((cloud, i) => {
            if (!cloud) return;
            const t =
                start.current === null
                    ? 0
                    : (clock.elapsedTime - start.current - ASSEMBLE_DELAY - i * ASSEMBLE_STAGGER) /
                      ASSEMBLE_DURATION;
            const k = still || t >= 1 ? 1 : t <= 0 ? 0 : easeOutBack(t);
            cloud.scale.setScalar(Math.max(k, 0.0001));
        });

        const half = halfBox({ width, height });
        bodies.current.forEach((body, i) => {
            if (!body) return;
            const back = returnToBox(body.translation(), half);
            if (back) {
                body.setTranslation(back, true);
                // Paused physics (reduced motion) doesn't move the meshes, so do it here.
                clouds.current[i]?.parent?.position.set(back.x, back.y, back.z);
            }
            const v = body.linvel();
            const speed = Math.hypot(v.x, v.y, v.z);
            if (speed > MAX_SPEED) {
                const f = MAX_SPEED / speed;
                body.setLinvel({ x: v.x * f, y: v.y * f, z: v.z * f }, true);
            }
        });
    });

    // Click / tap sends a shockwave that scatters the clouds away from the pointer.
    useEffect(() => {
        const el = gl.domElement;
        const onDown = (e: PointerEvent) => {
            const rect = el.getBoundingClientRect();
            const x = (((e.clientX - rect.left) / rect.width) * 2 - 1) * (width / 2);
            const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1) * (height / 2);
            bodies.current.forEach((body) => {
                if (!body) return;
                const p = body.translation();
                const dx = p.x - x;
                const dy = p.y - y;
                const dz = p.z;
                const d = Math.max(Math.hypot(dx, dy, dz), 0.75);
                const force = SHOCKWAVE / d;
                body.applyImpulse(
                    { x: (dx / d) * force, y: (dy / d) * force, z: (dz / d) * force * 0.5 },
                    true
                );
            });
        };
        el.addEventListener('pointerdown', onDown);
        return () => el.removeEventListener('pointerdown', onDown);
    }, [gl, width, height]);

    return spheres.map((sphere, i) => (
        <RigidBody
            key={i}
            ref={(body) => {
                bodies.current[i] = body;
            }}
            colliders={false}
            position={sphere.position}
            linearVelocity={[sphere.velocity.x, sphere.velocity.y, sphere.velocity.z]}>
            {/* Perfectly bouncy against the walls so the drift never dies out. */}
            <BallCollider
                args={[CLOUD_RADIUS]}
                restitution={1}
                restitutionCombineRule={CoefficientCombineRule.Max}
                friction={0}
            />
            <group
                ref={(cloud) => {
                    clouds.current[i] = cloud;
                }}
                scale={0.0001}>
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
            </group>
        </RigidBody>
    ));
}
