<script lang="ts">
	import NoteLink from '#lib/NoteLink.svelte';
	import type { Note } from '#lib/notes.ts';

	let { notes }: { notes: [string, Note][] } = $props();

	const part = (date: string, options: Intl.DateTimeFormatOptions) =>
		new Date(date).toLocaleDateString('en-US', { ...options, timeZone: 'UTC' });

	const newest = $derived(notes.toSorted(([, a], [, b]) => b.date!.localeCompare(a.date!)));
	const months = $derived([...new Set(newest.map(([, note]) => note.date!.slice(0, 7)))]);
</script>

<div class="timeline">
	{#each months as month (month)}
		<h3><b>{part(month, { month: 'long' })}</b> {month.slice(0, 4)}</h3>
		<ol>
			{#each newest.filter(([, note]) => note.date!.startsWith(month)) as [name, note] (name)}
				<li>
					<NoteLink {name}>
						<div class="row">
							<time datetime={note.date}>
								<span>{part(note.date!, { weekday: 'short' })}</span>
								{part(note.date!, { day: 'numeric' })}
							</time>
							<p>{note.title}</p>
						</div>
					</NoteLink>
				</li>
			{/each}
		</ol>
	{/each}
</div>

<style>
	.timeline {
		max-width: 640px;
		margin: 0 auto;
		padding: 4px 20px 56px;
	}

	h3 {
		margin: 20px 0 6px;
		font-size: 19px;
		font-weight: 400;
		letter-spacing: -0.01em;
	}

	ol {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.row {
		display: flex;
		align-items: center;
		gap: 24px;
		padding: 9px 8px;
		border-radius: 10px;
	}

	.row:hover {
		background: var(--chip);
	}

	time {
		flex: none;
		width: 34px;
		font-size: 18px;
		line-height: 1.2;
		text-align: center;
	}

	time span {
		display: block;
		font-size: 11px;
		text-transform: uppercase;
		color: var(--quiet);
	}

	p {
		margin: 0;
		font-weight: 600;
	}
</style>
