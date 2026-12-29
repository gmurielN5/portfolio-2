/** The invisible box the word clouds drift in, centred on the origin. */
export interface HalfBox {
    x: number;
    y: number;
    z: number;
}

/** Collider radius of every word cloud. */
export const CLOUD_RADIUS = 1;

/** Follows the visible size so clouds stay on screen in portrait too. */
export const halfBox = (viewport: { width: number; height: number }): HalfBox => ({
    x: Math.max(viewport.width / 2, 2),
    y: viewport.height / 2,
    z: 10
});

/**
 * Where to put a cloud whose centre is outside the box, touching the nearest wall from the
 * inside, or null when it is inside. The walls move in when the screen shrinks or rotates, and
 * with no gravity nothing else would bring back a cloud left behind them.
 */
export function returnToBox(p: HalfBox, half: HalfBox): HalfBox | null {
    const outside = (['x', 'y', 'z'] as const).some((axis) => Math.abs(p[axis]) > half[axis]);
    if (!outside) return null;
    const clamp = (value: number, limit: number) => {
        const max = Math.max(limit - CLOUD_RADIUS, 0);
        return Math.min(Math.max(value, -max), max);
    };
    return { x: clamp(p.x, half.x), y: clamp(p.y, half.y), z: clamp(p.z, half.z) };
}
