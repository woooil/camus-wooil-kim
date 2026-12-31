/// <reference types="node" />
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import adapter from '@sveltejs/adapter-static';
import type { Adapter } from '@sveltejs/kit';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

/** The static adapter, which also keeps the name of 404.html on Vercel: that's the file it shows for a missing address. */
function site(): Adapter {
	const base = adapter();
	return {
		...base,
		async adapt(builder) {
			await base.adapt(builder);
			const file = '.vercel/output/config.json';
			if (!process.env.VERCEL || !existsSync(file)) return;
			const config = JSON.parse(readFileSync(file, 'utf8'));
			delete config.overrides['404.html'];
			config.routes.push({ handle: 'error' }, { src: '/.*', status: 404, dest: '/404.html' });
			writeFileSync(file, JSON.stringify(config, null, '  '));
		}
	};
}

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: site(),
			// The "not found" page is shown at any address, so files are always found from the top.
			paths: { relative: false }
		})
	]
});
