<script lang="ts">
	import { photo, type Note } from '#lib/notes.ts';
	import Wave from '#lib/Wave.svelte';

	let { note }: { note: Note } = $props();
	const picture = $derived(note.pictures?.[0]);
</script>

<!-- What a note looks like on a Board. -->
{#if note.kind === 'article' || note.kind === 'memo'}
	<div class="text">{note.title}</div>
{:else if note.sound}
	<div class="sound">
		<div class="wave"><Wave peaks={note.sound.peaks} /></div>
		{note.title}
	</div>
{:else if picture}
	<div class={['picture', note.kind]}>
		<img src={photo('thumb', picture.file)} alt="" loading="lazy" />
	</div>
{/if}

<style>
	div:not(.wave) {
		box-sizing: border-box;
		overflow: hidden;
		border: 1px solid var(--line);
		border-radius: 10px;
		background: var(--card);
		box-shadow: 0 3px 10px rgb(0 0 0 / 0.08);
		transition: box-shadow 0.15s;
	}

	:global(a:hover) > div:not(.wave) {
		box-shadow: 0 5px 16px rgb(0 0 0 / 0.16);
	}

	.text {
		max-width: 208px;
		padding: 9px 14px;
		overflow: hidden;
		font-size: 13px;
		font-weight: 600;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.picture,
	.sound {
		width: 160px;
		height: 120px;
	}

	.sound {
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 8px;
		padding: 10px;
		font-size: 13px;
		font-weight: 500;
		line-height: 1.25;
		text-align: center;
		text-wrap: balance;
		background: var(--chip);
	}

	.wave {
		height: 46px;
	}

	img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	/* Drawings are on white paper, in the dark too. */
	.sketch {
		background: #fff;
	}

	.sketch img {
		box-sizing: border-box;
		padding: 6px;
		object-fit: contain;
	}
</style>
