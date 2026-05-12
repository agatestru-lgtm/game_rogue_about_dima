import { defineConfig } from 'vite';

// GitHub Pages (project site): base = /имя-репозитория/
// Локально и для user.github.io с корня: оставьте VITE_BASE пустым → '/'
const raw = process.env.VITE_BASE || '/';
const base = raw.endsWith('/') ? raw : `${raw}/`;

export default defineConfig({
  base,
});
