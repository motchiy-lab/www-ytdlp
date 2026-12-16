import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  adapter: cloudflare(),
  session: false,
  site: 'https://ytdlp.motchiy.com',
  output: 'static',
});
