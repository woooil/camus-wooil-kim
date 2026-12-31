<script lang="ts">
	import type { Snippet } from 'svelte';
	import { noteHref, notes } from '#lib/notes.ts';

	let { name, children }: { name: string; children: Snippet } = $props();
</script>

<!-- A card can be a picture or a cut-off line, so the link says the note's whole name. -->
<a
	href={noteHref(name)}
	aria-label={notes[name].title}
	data-sveltekit-reset="false"
	data-sveltekit-preload-data="hover"
>
	{@render children()}
</a>

<style>
	a {
		display: block;
		color: inherit;
		text-decoration: none;
	}
</style>
