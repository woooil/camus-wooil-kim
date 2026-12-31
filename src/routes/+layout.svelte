<script lang="ts">
	import '../app.css';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	// Previews need whole addresses.
	const site = 'https://camus.wooil.kim';
</script>

<!-- The picture that Messages and others show with a link to any of the pages. -->
<svelte:head>
	<meta property="og:image" content="{site}/link-preview.jpg" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="Notes in any shape: a drawing of a whale, a voice note, a memo and photos." />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<main>
	{@render children()}
</main>
