import { defineConfig } from 'vite';

export default defineConfig({
  // GitHub Pages serves the site under /Cosmic-Odyssey/, but Vercel/Netlify serve from root.
  base: process.env.VERCEL || process.env.NETLIFY ? '/' : '/Cosmic-Odyssey/',
});
