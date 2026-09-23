// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://vincentjedselius.se',

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [
    react(),
    // /merch/ är ännu inte länkad från menyn – håll den utanför sitemap tills den lanseras
    sitemap({ filter: (page) => !page.includes('/merch/') }),
  ]
});
