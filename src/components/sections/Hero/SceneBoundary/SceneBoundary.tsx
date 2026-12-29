'use client';

import { Component, type ErrorInfo, type ReactNode } from 'react';

import { intro } from '@/hooks/useIntro/useIntro';

/**
 * The 3D scene is decoration: if WebGL, the font, the physics WASM or the chunk itself
 * fails, drop the scene and let the intro finish so the rest of the page stays usable.
 */
export class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
    state = { failed: false };

    static getDerivedStateFromError() {
        return { failed: true };
    }

    componentDidCatch(error: Error, info: ErrorInfo) {
        console.error('3D scene failed to load', error, info.componentStack);
        intro.set({ ready: true });
    }

    render() {
        return this.state.failed ? null : this.props.children;
    }
}
