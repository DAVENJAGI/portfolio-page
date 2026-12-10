import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// One self-contained HTML file (JS + CSS inlined). Output: dist-single/index.html
export default defineConfig({ plugins: [react(), viteSingleFile()], base: './', build: { outDir: 'dist-single' } });
