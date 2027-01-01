import { defineConfig } from 'astro/config';
import { site } from './src/site.config.mjs';

export default defineConfig({ site: site.url });
