<script lang="ts">
	import type { Snippet } from 'svelte';
	import { photo, type Note } from '#lib/notes.ts';
	import { project, town } from '#lib/town.ts';
	import Wave from '#lib/Wave.svelte';

	type Props = {
		notes: [string, Note][];
		/** A pin's width and height. */
		side?: number;
		/** Wraps each pin, to make it open the notes it stands for. */
		pin?: Snippet<[notes: [string, Note][], card: Snippet]>;
	};

	let { notes, side = 72, pin }: Props = $props();

	/** The square's width on screen. The first value stands in until it's measured. */
	let width = $state(640);

	// A pin that would overlap an earlier one joins it, and the earlier one shows how many it holds.
	// Photos go first, so that they're the ones that show.
	const pins = $derived.by(() => {
		const apart = ((side + 4) / width) * 100;
		const pins: { x: number; y: number; members: [string, Note][] }[] = [];
		for (const member of notes.toSorted(([, a], [, b]) => Number(!a.pictures) - Number(!b.pictures))) {
			const { location } = member[1];
			if (!location) continue;
			const { x, y } = project(location);
			const near = pins.find((pin) => Math.abs(pin.x - x) < apart && Math.abs(pin.y - y) < apart);
			if (near) near.members.push(member);
			else pins.push({ x, y, members: [member] });
		}
		return pins;
	});
</script>

<div class="map" style:--side="{side}px">
	<!-- The walks always fit in this square. The town runs on past its edges. -->
	<div class="square" bind:clientWidth={width}>
		<svg viewBox="0 0 100 100" aria-hidden="true">
			<path class="river" d={town.river} />
			<path class="roads" d={town.roads} />
			<path class="railway" d={town.railway} />
		</svg>
		<ol>
			{#each pins as { x, y, members } (members[0][0])}
				{const first = $derived(members[0][1])}
				<li style:left="{x}%" style:top="{y}%">
					{#snippet card()}
						{#if first.pictures}
							<img src={photo('thumb', first.pictures[0].file)} alt="" width="400" height="400" />
						{:else if first.sound}
							<div class="words"><Wave peaks={first.sound.peaks} /></div>
						{:else}
							<div class="words">{first.title}</div>
						{/if}
						{#if members.length > 1}<b>{members.length}</b>{/if}
					{/snippet}
					{#if pin}{@render pin(members, card)}{:else}{@render card()}{/if}
				</li>
			{/each}
		</ol>
	</div>
</div>

<style>
	.map {
		container-type: size;
		position: relative;
		width: 100%;
		height: 100%;
		overflow: hidden;
		background: light-dark(#f4f1ea, #2b2f33);
	}

	.square {
		position: absolute;
		inset: 0;
		/* Leaves room for the pins at the sides. */
		width: min(100cqw - var(--side) * 0.75, 100cqh);
		height: min(100cqw - var(--side) * 0.75, 100cqh);
		margin: auto;
	}

	svg {
		display: block;
		overflow: visible;
		fill: none;
	}

	.river {
		stroke: light-dark(#a8d1f2, #1f4a70);
		stroke-width: 11;
	}

	.roads {
		stroke: light-dark(#fff, #41464c);
		stroke-width: 1.3;
	}

	.railway {
		stroke: light-dark(#c3beb3, #5d636a);
		stroke-width: 0.7;
		stroke-dasharray: 2.4 1.2;
	}

	ol {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	/* A pin stands on its place, like in the app. */
	li {
		position: absolute;
		width: var(--side);
		height: var(--side);
		margin: calc(var(--side) * -1) 0 0 calc(var(--side) / -2);
		box-sizing: border-box;
		overflow: hidden;
		border: 3px solid light-dark(#fff, #d8d8dc);
		border-radius: 10px;
		background: var(--card);
		box-shadow: 0 2px 6px rgb(0 0 0 / 0.28);
	}

	li:hover,
	li:focus-within {
		z-index: 1;
	}

	img {
		display: block;
		width: 100%;
		height: auto;
	}

	.words {
		box-sizing: border-box;
		height: calc(var(--side) - 6px);
		padding: 6px;
		overflow: hidden;
		font-size: 9px;
		line-height: 1.25;
	}

	b {
		position: absolute;
		bottom: 2px;
		left: 6px;
		font-size: 14px;
		line-height: 1.2;
		color: #fff;
		text-shadow: 0 0 4px rgb(0 0 0 / 0.9);
	}
</style>
