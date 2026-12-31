<script lang="ts">
	import NoteLink from '#lib/NoteLink.svelte';
	import type { Note } from '#lib/notes.ts';
	import List from './List.svelte';
	import Town from './Town.svelte';

	let { notes }: { notes: [string, Note][] } = $props();
</script>

<Town {notes}>
	{#snippet pin(members, card)}
		{#if members.length === 1}
			<NoteLink name={members[0][0]}>{@render card()}</NoteLink>
		{:else}
			<!-- Several notes in one place: the pin lists them, like in the app. -->
			<button
				type="button"
				popovertarget="near-{members[0][0]}"
				aria-label="{members.length} notes near {members[0][1].title}"
			>
				{@render card()}
			</button>
			<div class="near" id="near-{members[0][0]}" popover>
				<h3>{members.length} notes</h3>
				<List notes={members} pictures />
			</div>
		{/if}
	{/snippet}
</Town>

<style>
	button {
		display: block;
		width: 100%;
		padding: 0;
		border: 0;
		font: inherit;
		color: inherit;
		background: none;
		cursor: pointer;
	}

	.near {
		box-sizing: border-box;
		width: min(380px, calc(100% - 40px));
		max-height: min(440px, calc(100dvh - 80px));
		padding: 0;
		overflow: auto;
		overscroll-behavior: contain;
		border: 1px solid var(--line);
		border-radius: 16px;
		color: var(--text);
		background: var(--surface);
		box-shadow: 0 12px 40px rgb(0 0 0 / 0.28);
	}

	/* Opens beside its pin. On a phone, or in an older browser, it opens in the middle. */
	@supports (position-area: right span-all) {
		@media (min-width: 601px) {
			.near {
				inset: auto;
				margin: 8px;
				position-area: right span-all;
				position-try-fallbacks: flip-inline;
			}
		}
	}

	h3 {
		margin: 0;
		padding: 13px;
		border-bottom: 1px solid var(--line);
		font-size: 15px;
		text-align: center;
	}
</style>
