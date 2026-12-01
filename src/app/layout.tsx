import type { Metadata, Viewport } from 'next';
import { Bebas_Neue, Inter } from 'next/font/google';
import type { ReactNode } from 'react';

import { CursorProvider } from '@/components/cursor/CursorProvider';
import { CustomCursor } from '@/components/cursor/CustomCursor';
import { SmoothScroll } from '@/components/SmoothScroll';

import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const bebas = Bebas_Neue({
    subsets: ['latin'],
    weight: '400',
    variable: '--font-bebas',
    display: 'swap'
});

export const metadata: Metadata = {
    title: 'Muriel Ganne Portfolio',
    description: 'Muriel Ganne junior full stack developer portfolio'
};

export const viewport: Viewport = {
    themeColor: '#020209',
    colorScheme: 'dark'
};

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en" className={`${inter.variable} ${bebas.variable}`}>
            <body>
                <CursorProvider>
                    <CustomCursor />
                    <SmoothScroll>{children}</SmoothScroll>
                </CursorProvider>
            </body>
        </html>
    );
}
