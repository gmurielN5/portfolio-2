import type { Metadata, Viewport } from 'next';
import { Inter, Inter_Tight, JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';

import { CursorProvider } from '@/components/cursor/CursorProvider';
import { CustomCursor } from '@/components/cursor/CustomCursor';
import { Nav } from '@/components/layout/Nav';
import { SmoothScroll } from '@/components/layout/SmoothScroll';

import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const interTight = Inter_Tight({
    subsets: ['latin'],
    weight: ['500', '600', '700'],
    variable: '--font-inter-tight',
    display: 'swap'
});
const mono = JetBrains_Mono({
    subsets: ['latin'],
    weight: ['400', '500'],
    variable: '--font-jetbrains',
    display: 'swap'
});

export const metadata: Metadata = {
    title: 'Muriel Ganne — Front-end developer',
    description:
        'Front-end developer building real-time, interactive interfaces with React, TypeScript and WebGL.'
};

export const viewport: Viewport = {
    themeColor: '#0b1020',
    colorScheme: 'dark'
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en" className={`${inter.variable} ${interTight.variable} ${mono.variable}`}>
            <body>
                <CursorProvider>
                    <CustomCursor />
                    <Nav />
                    <SmoothScroll>{children}</SmoothScroll>
                </CursorProvider>
            </body>
        </html>
    );
}
