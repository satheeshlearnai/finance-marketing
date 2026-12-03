import { defineConfig } from 'astro/config';
import { config } from 'dotenv';

export default defineConfig({
  site: 'https://yourdomain.in',
  output: 'static',
  adapter: undefined,
  compressHTML: true,
  build: {
    inlineStylesheets: 'auto',
  },
  vite: {
    build: {
      cssMinify: true,
      minify: 'esbuild',
    },
  },
});