<script lang="ts">
	import Card from '#lib/Card.svelte';
	import NoteLink from '#lib/NoteLink.svelte';
	import type { Note } from '#lib/notes.ts';
	import type { Attachment } from 'svelte/attachments';

	type Props = {
		notes: [string, Note][];
		/** Only a picture of the Board: nothing on it opens. */
		still?: boolean;
	};

	let { notes, still = false }: Props = $props();

	/** Room around the outermost cards, whose places are their middles. */
	const edge = { x: 116, y: 84 };
	const xs = $derived(notes.map(([, note]) => note.at![0]));
	const ys = $derived(notes.map(([, note]) => note.at![1]));
	const left = $derived(Math.min(...xs) - edge.x);
	const top = $derived(Math.min(...ys) - edge.y);

	/** A phone is narrower than the Board: start in its middle. */
	const centred: Attachment<HTMLElement> = (board) => {
		const window = board.closest('.content');
		if (window) window.scrollLeft = (window.scrollWidth - window.clientWidth) / 2;
	};
</script>

<ul
	style:width="{Math.max(...xs) + edge.x - left}px"
	style:height="{Math.max(...ys) + edge.y - top}px"
	{@attach centred}
>
	{#each notes as [name, note] (name)}
		<li style:left="{note.at![0] - left}px" style:top="{note.at![1] - top}px">
			{#if still}
				<Card {note} />
			{:else}
				<NoteLink {name}><Card {note} /></NoteLink>
			{/if}
		</li>
	{/each}
</ul>

<style>
	ul {
		position: relative;
		margin: 0 auto;
		padding: 0;
		list-style: none;
		background: radial-gradient(circle at 1px 1px, var(--dot) 1px, transparent 0) 0 0 / 20px 20px;
	}

	li {
		position: absolute;
		translate: -50% -50%;
	}
</style>
