// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
	site: 'https://rainbowwolfer.github.io',
	trailingSlash: 'ignore',
	integrations: [
		sitemap({
			i18n: {
				defaultLocale: 'en',
				locales: { en: 'en', zh: 'zh-CN' },
			},
		}),
	],
});
