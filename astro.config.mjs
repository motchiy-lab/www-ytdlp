import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
  site: 'https://ytdlp.motchiy.com',
  output: 'static',
  adapter: cloudflare(),
  session: false
});
