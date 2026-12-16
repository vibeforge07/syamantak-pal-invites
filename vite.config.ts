import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
// Link previews need a full address. Vercel gives the live domain at build time.
const site = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL ?? 'syamantak-pal-invites.vercel.app'}`;

export default defineConfig({
  plugins: [react(), { name: 'site-url', transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', site) }],
  server: {
    port: 5240,
    strictPort: true,
  },
});
