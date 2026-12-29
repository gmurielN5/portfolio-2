'use client';

import { useFrame } from '@react-three/fiber';
import { BallCollider, CuboidCollider, RigidBody, type RapierRigidBody } from '@react-three/rapier';
import { useRef, useState } from 'react';

import { halfBox } from '@/components/sections/Hero/Scene/box';
import { useRestViewport } from '@/components/sections/Hero/Scene/restViewport';

const THICKNESS = 0.5;

// Park the pointer ball far outside the box when there is no hovering pointer (touch screens),
// otherwise it would sit in the middle of the scene forever.
const PARKED = { x: 0, y: 1000, z: 0 };

/** Invisible box matching the viewport, plus a kinematic ball that follows the pointer. */
export function Bounds() {
    const viewport = useRestViewport();
    const pointer = useRef<RapierRigidBody>(null);
    const [hasHover] = useState(() => window.matchMedia('(hover: hover)').matches);
    const { x: halfW, y: halfH, z: halfD } = halfBox(viewport);

    useFrame(({ pointer: p }) => {
        pointer.current?.setNextKinematicTranslation(
            hasHover
                ? { x: (p.x * viewport.width) / 2, y: (p.y * viewport.height) / 2, z: 0.5 }
                : PARKED
        );
    });

    return (
        <>
            <RigidBody type="fixed" colliders={false}>
                {/* floor + ceiling */}
                <CuboidCollider
                    args={[halfW, THICKNESS, halfD]}
                    position={[0, -halfH - THICKNESS, 0]}
                />
                <CuboidCollider
                    args={[halfW, THICKNESS, halfD]}
                    position={[0, halfH + THICKNESS, 0]}
                />
                {/* left + right */}
                <CuboidCollider
                    args={[THICKNESS, halfH, halfD]}
                    position={[-halfW - THICKNESS, 0, 0]}
                />
                <CuboidCollider
                    args={[THICKNESS, halfH, halfD]}
                    position={[halfW + THICKNESS, 0, 0]}
                />
                {/* back + front */}
                <CuboidCollider
                    args={[halfW, halfH, THICKNESS]}
                    position={[0, 0, -halfD - THICKNESS]}
                />
                <CuboidCollider
                    args={[halfW, halfH, THICKNESS]}
                    position={[0, 0, halfD + THICKNESS]}
                />
            </RigidBody>

            <RigidBody ref={pointer} type="kinematicPosition" colliders={false}>
                <BallCollider args={[1]} />
            </RigidBody>
        </>
    );
}
