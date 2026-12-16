import { bindings, defineConfig } from 'cf/config';
import * as entrypoint from '@astrojs/cloudflare/entrypoints/server' with { type: 'cf-worker' };

export default defineConfig({
	adapter: cloudflare(),
	session: false, // ← ここに追加
	worker: {
		name: "www-ytdlp",
		compatibilityDate: "2026-09-26",
		compatibilityFlags: ['global_fetch_strictly_public'],
		entrypoint,
		env: {
			ASSETS: bindings.assets(),
		},
		observability: {
			enabled: true,
		},
	},
});
