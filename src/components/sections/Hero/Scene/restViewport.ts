'use client';

import { useThree } from '@react-three/fiber';
import { useMemo } from 'react';

/** Camera distance and field of view once the intro fly-in has settled. */
export const REST_Z = 5;
export const FOV = 75;

/**
 * World-space size of the screen at the origin with the camera at rest.
 * R3F's own `viewport` follows the live camera, which flies in during the intro,
 * so physics bounds are computed from this stable value instead.
 */
export function useRestViewport() {
    const size = useThree((s) => s.size);
    return useMemo(() => {
        const height = 2 * REST_Z * Math.tan((FOV * Math.PI) / 360);
        return { width: height * (size.width / size.height), height };
    }, [size.width, size.height]);
}
