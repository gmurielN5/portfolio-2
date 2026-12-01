'use client';

import { useFrame, useThree } from '@react-three/fiber';
import { BallCollider, CuboidCollider, RigidBody, type RapierRigidBody } from '@react-three/rapier';
import { useRef } from 'react';

const DEPTH = 10;
const THICKNESS = 0.5;

/** Invisible box matching the viewport, plus a kinematic ball that follows the pointer. */
export function Bounds() {
    const viewport = useThree((s) => s.viewport);
    const pointer = useRef<RapierRigidBody>(null);
    const halfH = viewport.height / 2;

    useFrame(({ pointer: p }) => {
        pointer.current?.setNextKinematicTranslation({
            x: (p.x * viewport.width) / 2,
            y: (p.y * viewport.height) / 2,
            z: 0.5
        });
    });

    return (
        <>
            <RigidBody type="fixed" colliders={false}>
                {/* floor + ceiling */}
                <CuboidCollider
                    args={[DEPTH, THICKNESS, DEPTH]}
                    position={[0, -halfH - THICKNESS, 0]}
                />
                <CuboidCollider
                    args={[DEPTH, THICKNESS, DEPTH]}
                    position={[0, halfH + THICKNESS, 0]}
                />
                {/* left + right */}
                <CuboidCollider
                    args={[THICKNESS, halfH, DEPTH]}
                    position={[-DEPTH - THICKNESS, 0, 0]}
                />
                <CuboidCollider
                    args={[THICKNESS, halfH, DEPTH]}
                    position={[DEPTH + THICKNESS, 0, 0]}
                />
                {/* back + front */}
                <CuboidCollider
                    args={[DEPTH, halfH, THICKNESS]}
                    position={[0, 0, -DEPTH - THICKNESS]}
                />
                <CuboidCollider
                    args={[DEPTH, halfH, THICKNESS]}
                    position={[0, 0, DEPTH + THICKNESS]}
                />
            </RigidBody>

            <RigidBody ref={pointer} type="kinematicPosition" colliders={false}>
                <BallCollider args={[1]} />
            </RigidBody>
        </>
    );
}
