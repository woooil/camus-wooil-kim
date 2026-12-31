import { dev } from '$app/env';

// Every page becomes a plain HTML file.
export const prerender = true;

// Pages load no JavaScript unless they ask for it. It stays on in development for hot reloading.
export const csr = dev;

// Written as folders with an index.html, which every static host can serve.
export const trailingSlash = 'always';
