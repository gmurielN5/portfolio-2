import { describe, expect, it } from 'vitest';

import { halfBox, returnToBox } from './box';

const landscape = halfBox({ width: 16.6, height: 7.7 });
const portrait = halfBox({ width: 3.5, height: 7.7 });

describe('returnToBox', () => {
    it('leaves clouds inside the box alone, even when touching a wall', () => {
        expect(returnToBox({ x: 0, y: 0, z: 0 }, landscape)).toBeNull();
        expect(returnToBox({ x: 7.4, y: -2.9, z: 9.1 }, landscape)).toBeNull();
    });

    it('brings back a cloud left outside when the screen turns to portrait', () => {
        const cloud = { x: -7, y: 1, z: 3 };

        expect(returnToBox(cloud, landscape)).toBeNull();
        const back = returnToBox(cloud, portrait)!;
        expect(back).toEqual({ x: -1, y: 1, z: 3 });
        expect(returnToBox(back, portrait)).toBeNull();
    });
});
