import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
// One self-contained HTML file: works by double-click, no server needed.
export default defineConfig({ plugins: [react(), viteSingleFile()], base: './', build: { outDir: 'dist-single', assetsInlineLimit: 100000000 } });
