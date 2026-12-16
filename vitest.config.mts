import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
    plugins: [react()],
    resolve: { tsconfigPaths: true },
    test: {
        // Node by default; component tests opt into jsdom with a file comment.
        environment: 'node',
        include: ['src/**/*.test.{ts,tsx}']
    }
});
