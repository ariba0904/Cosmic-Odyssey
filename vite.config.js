import { defineConfig } from 'vite';

export default defineConfig({
  // GitHub Pages serves the site under /Cosmic-Odyssey/, but Vercel serves from root.
  base: process.env.VERCEL ? '/' : '/Cosmic-Odyssey/',
});
