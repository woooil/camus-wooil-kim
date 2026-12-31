<script lang="ts">
	import NoteLink from '#lib/NoteLink.svelte';
	import { photo, type Note } from '#lib/notes.ts';

	let { notes }: { notes: [string, Note][] } = $props();
</script>

<ul>
	{#each notes as [name, note] (name)}
		<li>
			<NoteLink {name}>
				<img src={photo('thumb', note.pictures![0].file)} alt="" width="400" height="400" loading="lazy" />
			</NoteLink>
		</li>
	{/each}
</ul>

<style>
	ul {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(max(110px, 16%), 1fr));
		gap: 2px;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	img {
		display: block;
		width: 100%;
		height: auto;
	}

	li:hover img {
		filter: brightness(1.1);
	}

	/* The outline would be hidden by the next photo. */
	li :global(a:focus-visible) {
		outline-offset: -3px;
	}
</style>
