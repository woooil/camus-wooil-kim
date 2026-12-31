<script lang="ts">
	import { inside } from '#lib/notes.ts';
	import type { PageProps } from './$types';

	let { data, params }: PageProps = $props();

	/** The first few notes, for the page's description. Search engines show about 150 letters. */
	const summary = $derived.by(() => {
		let text = '';
		for (const [, { title }] of inside(params.folder)) {
			const next = `${text} ${title}${/[.?!…]$/.test(title) ? '' : '.'}`.trim();
			if (next.length > 150) break;
			text = next;
		}
		return text;
	});
</script>

<!-- The window shows the folder itself, so that it stays put while a memo opens over it. -->
<svelte:head>
	<title>{data.view.name} · Camus</title>
	<meta name="description" content={summary} />
	<meta property="og:site_name" content="Camus" />
	<meta property="og:title" content={data.view.name} />
	<meta property="og:description" content={summary} />
</svelte:head>
