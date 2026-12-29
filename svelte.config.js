import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://kit.svelte.dev/docs/integrations#preprocessors
	// for more information about preprocessors
	preprocess: vitePreprocess(),

	kit: {
		// Leave the options empty: any option turns off the adapter's Vercel mode,
		// and without it /country/India would need its .html extension.
		adapter: adapter()
	}
};

export default config;
