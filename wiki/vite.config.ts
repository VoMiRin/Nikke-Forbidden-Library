import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const root = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  root,
  publicDir: '.generated/public',
  plugins: [react()],
  server: {
    host: '127.0.0.1', port: 3100,
    watch: { ignored: ['**/.generated/**', '**/dist/**'] },
    fs: {
      allow: ['src', '../components', '../hooks', '../lib', '../styles', '../node_modules'],
    },
  },
  preview: { host: '127.0.0.1', port: 4100 },
});
