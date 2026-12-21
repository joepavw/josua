import { defineConfig } from 'astro/config';

export default defineConfig({
  output: 'static',
  // Für eine Veröffentlichung unter /josua/: BASE_PATH=/josua/ npm run build
  base: process.env.BASE_PATH || '/',
});
