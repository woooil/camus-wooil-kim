<script lang="ts">
	import { page } from '$app/state';
	import NoteLink from '#lib/NoteLink.svelte';
	import { notes as all, type Note } from '#lib/notes.ts';

	let { notes }: { notes: [string, Note][] } = $props();

	const months = $derived([...new Set(notes.map(([, note]) => note.date!.slice(0, 7)))].sort());
	/** Starts at the month of the note that's open, or at the last one. */
	let chosen = $state(page.params.note ? all[page.params.note]?.date?.slice(0, 7) : undefined);
	const month = $derived(chosen ?? months[months.length - 1]);
	const at = $derived(months.indexOf(month));

	const iso = (day: Date) => day.toISOString().slice(0, 10);

	/** The month in whole weeks, from a Sunday to a Saturday. */
	const days = $derived.by(() => {
		const [year, number] = month.split('-').map(Number);
		const before = new Date(Date.UTC(year, number - 1)).getUTCDay();
		const length = new Date(Date.UTC(year, number, 0)).getUTCDate();
		return Array.from(
			{ length: Math.ceil((before + length) / 7) * 7 },
			(_, i) => new Date(Date.UTC(year, number - 1, 1 - before + i))
		);
	});
</script>

{#snippet turn(to: string | undefined, label: string, path: string)}
	<!-- Only there when there's a month to go to. -->
	{#if to}
		<button type="button" aria-label={label} onclick={() => (chosen = to)}>
			<svg viewBox="0 0 12 12" aria-hidden="true"><path d={path} /></svg>
		</button>
	{/if}
{/snippet}

<div class="calendar">
	<div class="top">
		<h2 aria-live="polite">
			<b>{new Date(month).toLocaleDateString('en-US', { month: 'long', timeZone: 'UTC' })}</b>
			{month.slice(0, 4)}
		</h2>
		{@render turn(months[at - 1], 'Previous month', 'M8 1.5L3.5 6L8 10.5')}
		{@render turn(months[at + 1], 'Next month', 'M4 1.5L8.5 6L4 10.5')}
	</div>
	<div class="weekdays" aria-hidden="true">
		{#each ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as weekday (weekday)}
			<span>{weekday}</span>
		{/each}
	</div>
	<ol>
		{#each days as day (iso(day))}
			<li class={{ outside: !iso(day).startsWith(month) }}>
				<time datetime={iso(day)}>{day.getUTCDate()}</time>
				{#each notes.filter(([, note]) => note.date === iso(day)) as [name, note] (name)}
					<div class="note"><NoteLink {name}>{note.title}</NoteLink></div>
				{/each}
			</li>
		{/each}
	</ol>
</div>

<style>
	.calendar {
		display: flex;
		flex-direction: column;
		min-height: 100%;
	}

	.top {
		display: flex;
		gap: 8px;
		align-items: center;
		margin: 4px 12px 10px 20px;
	}

	h2 {
		margin: 0 auto 0 0;
		font-size: 28px;
		font-weight: 400;
		line-height: 1.1;
		letter-spacing: -0.02em;
	}

	button {
		display: grid;
		place-items: center;
		width: 32px;
		height: 32px;
		padding: 0;
		border: 0;
		border-radius: 50%;
		background: var(--chip);
		cursor: pointer;
	}

	svg {
		width: 11px;
		fill: none;
		stroke: var(--text);
		stroke-width: 1.6;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.weekdays,
	ol {
		display: grid;
		grid-template-columns: repeat(7, minmax(0, 1fr));
	}

	.weekdays span {
		padding: 5px 8px;
		font-size: 13px;
		text-align: right;
	}

	ol {
		flex: 1;
		grid-auto-rows: minmax(92px, 1fr);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	li {
		padding: 6px;
		border-top: 1px solid var(--line);
	}

	li:not(:nth-child(7n + 1)) {
		border-left: 1px solid var(--line);
	}

	time {
		display: block;
		margin: 0 2px 4px;
		text-align: right;
	}

	.outside {
		color: var(--quiet);
	}

	.outside time {
		opacity: 0.6;
	}

	.note {
		margin-top: 3px;
		border-radius: 4px;
		font-size: 12px;
		line-height: 1.3;
		background: var(--chip);
	}

	.note:hover {
		background: light-dark(#e4e4e6, #48484a);
	}

	.note :global(a) {
		padding: 3px 6px;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	@media (max-width: 600px) {
		li {
			padding: 5px 2px;
		}

		time,
		.weekdays span {
			margin-inline: 0;
			text-align: center;
		}

		.note {
			font-size: 10px;
		}

		.note :global(a) {
			padding: 4px 3px;
		}

		.weekdays span {
			padding: 5px 4px;
			font-size: 11px;
		}
	}
</style>
