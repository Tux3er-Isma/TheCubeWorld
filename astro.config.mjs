// @ts-check
import { defineConfig } from 'astro/config';

import vercel from '@astrojs/vercel';

import netlify from '@astrojs/netlify';

import auth from 'auth-astro';

// https://astro.build/config
export default defineConfig({
  output: 'server',
  adapter: vercel(),
  integrations: [auth()],
});