<script lang="ts">
	import NoteLink from '#lib/NoteLink.svelte';
	import { photo, type Note } from '#lib/notes.ts';

	let { notes, pictures = false }: { notes: [string, Note][]; pictures?: boolean } = $props();
</script>

<ul>
	{#each notes as [name, note] (name)}
		<li>
			<NoteLink {name}>
				<div class="row">
					<span>{note.title}</span>
					{#if pictures && note.pictures}
						<img src={photo('thumb', note.pictures[0].file)} alt="" width="36" height="36" loading="lazy" />
					{/if}
				</div>
			</NoteLink>
		</li>
	{/each}
</ul>

<style>
	ul {
		margin: 0;
		padding: 0 12px;
		list-style: none;
	}

	li {
		border-bottom: 1px solid var(--line);
		font-weight: 600;
	}

	.row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		min-height: 48px;
		padding: 0 12px;
	}

	span {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	img {
		flex: none;
		border-radius: 6px;
		object-fit: cover;
	}

	li:hover {
		background: var(--chip);
	}
</style>
