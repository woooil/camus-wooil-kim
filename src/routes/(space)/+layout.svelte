<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import Board from '#lib/folders/Board.svelte';
	import Town from '#lib/folders/Town.svelte';
	import Footer from '#lib/Footer.svelte';
	import { movable } from '#lib/movable.ts';
	import NoteLink from '#lib/NoteLink.svelte';
	import { folderHref, folders, inside, noteHref, notes, photo } from '#lib/notes.ts';
	import Wave from '#lib/Wave.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const walks = ['taiyaki', 'fishes', 'snowman', 'the-tea-shop', 'tare-katsudon'];
	const ate = ['one-mackerel', 'a-whole-tomato', 'okonomiyaki-moving'];
	const night = ['the-glove-came-back', 'a-new-colour-i-remember-being-told', 'the-whale-was-late-and-wed-all'];
	const call = 'call-m-about-her-knee-about-new';
	const wifi = 'wifi-upstairs-is-the-one-with-the';
	const ink = 'things-to-ask-the-ink-people';

	const on = (date: string) => inside('diary').filter(([, note]) => note.date === date);

	// Closing the window puts the focus back on the thing that opened it.
	afterNavigate(({ from, to }) => {
		if (to?.url.pathname !== '/' || !from?.params) return;
		const { note } = from.params;
		const folder = from.params.folder ?? (note && notes[note]?.folder);
		const href = folder ? folderHref(folder) : note && noteHref(note);
		document.querySelector<HTMLElement>(`a[href="${href}"]`)?.focus({ preventScroll: true });
	});
</script>

<!-- Safari on iPhone and iPad shows its own App Store banner. Not on Privacy and Support, which the app itself links to. -->
<svelte:head>
	<meta name="apple-itunes-app" content="app-id=6852427576" />
</svelte:head>

<!-- The link covers its whole folder, which opens in the layout it already hints at. -->
{#snippet heading(name: string)}
	<h2 id={name}><a href={folderHref(name)} data-sveltekit-reset="false">{folders[name].title}</a></h2>
{/snippet}

{#snippet picture(name: string)}
	{const file = $derived(notes[name].pictures![0].file)}
	<NoteLink {name}><img src={photo('thumb', file)} alt="" /></NoteLink>
{/snippet}

<!--
	The page is somebody's Space, laid out as a Board: the folders show a little of what's inside, and
	everything else is a note. Each opens over the page at its own address. Layouts are shown, never
	named or explained.

	On a wide window, --x and --y place each thing on the surface. On a middling one, --mx and --my do.
	On a narrow one, things stack in the order given by --o, each out of line by --in. --mx and --in are
	shares of the room left beside the thing: 0 is the left edge and 1 is the right.
-->

<div class="surface">
	<header>
		<h1>Where did that thought go?</h1>
		<p>Camus is a notes app for your own thoughts, in whatever form they come.</p>
		<!-- Apple's own artwork, which its guidelines say not to change, animate or crowd. -->
		<a class="store" href="https://apps.apple.com/app/id6852427576">
			<img src="/app-store-badge.svg" alt="Download on the App Store" width="144" height="48" />
		</a>
		<small>Free for iPhone, iPad and Mac.</small>
	</header>

	<div class="card picture" {@attach movable} style="--x: 60%; --y: 64px; --o: 2; --in: 0.85; --mx: 0.96; --my: 64px">
		{@render picture('everyone-on-the-bridge')}
	</div>

	<div class="card picture paper" {@attach movable} style="--x: 80%; --y: 104px; --o: 9; --in: 0.12; --mx: 0.89; --my: 246px">
		{@render picture('missing')}
	</div>

	<!-- The 29th is empty on purpose: it hasn't happened yet. -->
	<section class="folder diary" aria-labelledby="diary" {@attach movable} style="--x: 57%; --y: 284px; --o: 1; --in: 0; --mx: 0.11; --my: 430px">
		{@render heading('diary')}
		<ol>
			{#each [27, 28, 29] as day (day)}
				<li>
					<time datetime="2026-12-{day}"><span class="visually-hidden">December</span> {day}</time>
					{#each on(`2026-12-${day}`) as [name, note] (name)}
						<span class="note">{note.title}</span>
					{/each}
				</li>
			{/each}
		</ol>
	</section>

	<section class="folder niigata" aria-labelledby="niigata" {@attach movable} style="--x: 4%; --y: 600px; --o: 4; --in: 0.1; --mx: 0.08; --my: 1010px">
		{@render heading('niigata')}
		<div class="map"><Town notes={walks.map((name) => [name, notes[name]])} side={58} /></div>
	</section>

	<section class="folder thoughts" aria-labelledby="thoughts" {@attach movable} style="--x: 37.5%; --y: 520px; --o: 6; --in: 0.9; --mx: 0.9; --my: 610px">
		{@render heading('thoughts')}
		<div class="board"><Board notes={inside('thoughts')} still /></div>
	</section>

	<section class="folder list" aria-labelledby="books" {@attach movable} style="--x: 76%; --y: 516px; --o: 3; --in: 0.74; --mx: 0.92; --my: 1030px">
		{@render heading('books')}
		<ul>
			{#each inside('books').slice(0, 3) as [name, note] (name)}<li>{note.title}</li>{/each}
		</ul>
	</section>

	<div class="card memo" {@attach movable} style="--x: 77%; --y: 740px; --o: 5; --in: 0.25; --mx: 0.88; --my: 1240px">
		<NoteLink name={call}>{notes[call].title}</NoteLink>
	</div>

	<div class="card picture" {@attach movable} style="--x: 39%; --y: 930px; --o: 8; --in: 0.77; --mx: 0.04; --my: 640px">
		{@render picture('a-man-surfing-in-december')}
	</div>

	<section class="folder ate" aria-labelledby="ate" {@attach movable} style="--x: 57.5%; --y: 944px; --o: 7; --in: 0.1; --mx: 0.5; --my: 1400px">
		{@render heading('ate')}
		<ul>
			{#each ate as name (name)}
				<li><img src={photo('thumb', notes[name].pictures![0].file)} alt="" /></li>
			{/each}
		</ul>
	</section>

	<section class="folder dreams" aria-labelledby="dreams" {@attach movable} style="--x: 4%; --y: 1010px; --o: 11; --in: 0.1; --mx: 0.07; --my: 1610px">
		{@render heading('dreams')}
		<ol>
			{#each night as name (name)}
				<li>
					<time datetime={notes[name].date}><span class="visually-hidden">December</span> {notes[name].date!.slice(8)}</time>
					<span>{notes[name].title}</span>
				</li>
			{/each}
		</ol>
	</section>

	<div class="card sound" {@attach movable} style="--x: 43%; --y: 1160px; --o: 12; --in: 0.7; --mx: 0.95; --my: 440px">
		<NoteLink name={ink}>
			<div class="wave"><Wave peaks={notes[ink].sound!.peaks} /></div>
			{notes[ink].title}
		</NoteLink>
	</div>

	<section class="folder list" aria-labelledby="long-ones" {@attach movable} style="--x: 62%; --y: 1180px; --o: 10; --in: 0.47; --mx: 0.97; --my: 1630px">
		{@render heading('long-ones')}
		<ul>
			{#each inside('long-ones').slice(0, 4) as [name, note] (name)}<li>{note.title}</li>{/each}
		</ul>
	</section>

	<div class="card page" {@attach movable} style="--x: 14%; --y: 1290px; --o: 13; --in: 0.04; --mx: 0.07; --my: 850px">
		<NoteLink name="books-for-the-train">{notes['books-for-the-train'].title}</NoteLink>
	</div>

	<div class="card picture" {@attach movable} style="--x: 29%; --y: 1330px; --o: 15; --in: 0.15; --mx: 0.14; --my: 1840px">
		{@render picture('from-the-top-of-a-building')}
	</div>

	<!-- Looks like every other note on purpose: that's the joke. -->
	<div class="card memo" {@attach movable} style="--x: 48%; --y: 1420px; --o: 14; --in: 0.75; --mx: 0.79; --my: 1870px">
		<NoteLink name={wifi}>{notes[wifi].title}</NoteLink>
	</div>
</div>
<Footer />

{@render children()}

<style>
	.surface {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 44px;
		max-width: 640px;
		margin: 0 auto;
		padding: 72px 20px 96px;
	}

	:global(main) {
		overflow: clip;
		background: radial-gradient(circle at 1px 1px, var(--dot) 1px, transparent 0) 50% 0 / 20px 20px;
	}

	.surface > :global(*) {
		order: var(--o, 0);
		box-sizing: border-box;
		max-width: 100%;
		margin: 0 0 0 calc((100% - min(var(--w, 100%), 100%)) * var(--in, 0));
	}

	.folder {
		position: relative;
	}

	h2 a {
		color: inherit;
		text-decoration: none;
	}

	/* The whole folder is the link. */
	h2 a::after {
		content: '';
		position: absolute;
		inset: 0;
		z-index: 2;
		border-radius: 10px;
	}

	h2 a:focus-visible {
		outline: none;
	}

	h2 a:focus-visible::after {
		outline: 2px solid Highlight;
		outline-offset: 6px;
	}

	ul,
	ol {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	h1 {
		margin: 0;
		font-size: clamp(44px, 12vw, 72px);
		font-weight: 700;
		line-height: 1.02;
		text-wrap: balance;
		letter-spacing: -0.035em;
	}

	header p {
		max-width: 21em;
		margin: 20px 0 0;
		font-size: 20px;
		line-height: 1.35;
		color: var(--quiet);
	}

	.store {
		display: block;
		width: fit-content;
		margin-top: 28px;
		border-radius: 8px;
	}

	.store img {
		width: auto;
		height: 48px;
	}

	small {
		display: block;
		margin-top: 14px;
		font-size: 14px;
		color: var(--quiet);
	}

	h2:not(.visually-hidden) {
		margin: 0 0 10px;
		font-size: 13px;
		font-weight: 600;
		color: var(--quiet);
	}

	.card,
	.list ul,
	.dreams ol,
	.diary ol,
	.ate ul,
	.board,
	.map {
		overflow: hidden;
		border: 1px solid var(--line);
		border-radius: 10px;
		background: var(--card);
		box-shadow: 0 3px 10px rgb(0 0 0 / 0.08);
		transition: box-shadow 0.15s;
	}

	img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}

	.picture {
		--w: 200px;
		width: var(--w);
		height: 150px;
	}

	.picture :global(a) {
		height: 100%;
	}

	/* A drawing is on white paper, in the dark too. */
	.paper {
		padding: 8px;
		background: #fff;
	}

	.paper img {
		object-fit: contain;
	}

	/* About as wide as its words. */
	.page {
		--w: 160px;
	}

	.page :global(a) {
		padding: 9px 14px;
		font-weight: 600;
	}

	.memo {
		--w: 230px;
		width: var(--w);
	}

	.memo :global(a) {
		padding: 14px 16px 22px;
	}

	.sound {
		--w: 180px;
		width: var(--w);
		font-size: 13px;
		font-weight: 500;
		line-height: 1.3;
		text-align: center;
		text-wrap: balance;
		background: var(--chip);
	}

	.sound :global(a) {
		padding: 14px 16px;
	}

	.wave {
		height: 48px;
		margin-bottom: 8px;
	}

	.diary {
		--w: 440px;
		width: var(--w);
	}

	.diary ol {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
	}

	.diary li {
		min-height: 118px;
		padding: 8px;
	}

	.diary li + li {
		border-left: 1px solid var(--line);
	}

	.diary time {
		display: block;
		margin-bottom: 6px;
		text-align: right;
	}

	.note {
		display: -webkit-box;
		margin-top: 4px;
		padding: 0 7px;
		overflow: hidden;
		/* Not padding: the line after the last would show in it. */
		border-block: 3px solid transparent;
		border-radius: 5px;
		font-size: 12px;
		line-height: 1.35;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 2;
		line-clamp: 2;
		background: var(--chip);
	}

	.list {
		--w: 246px;
		width: var(--w);
	}

	.list li {
		padding: 11px 14px;
		overflow: hidden;
		font-weight: 500;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.list li + li {
		border-top: 1px solid var(--line);
	}

	.niigata {
		--w: 350px;
		width: var(--w);
	}

	.map {
		height: 330px;
	}

	.thoughts {
		--w: 400px;
		width: var(--w);
	}

	.board {
		position: relative;
		height: 340px;
		background: var(--surface);
	}

	/* The middle of the Board, where the whale is. */
	.board > :global(ul) {
		position: absolute;
		left: 50%;
		top: 50%;
		translate: -42% -47%;
	}

	.ate {
		--w: 450px;
		width: var(--w);
	}

	.ate ul {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 2px;
	}

	.ate li {
		aspect-ratio: 1;
	}

	.dreams {
		--w: 380px;
		width: var(--w);
	}

	.dreams ol {
		padding: 6px 0;
	}

	.dreams li {
		display: flex;
		gap: 16px;
		padding: 7px 16px;
		font-weight: 500;
	}

	.dreams time {
		flex: none;
		width: 20px;
		font-size: 17px;
		font-weight: 400;
		text-align: center;
	}

	.dreams li > span {
		display: -webkit-box;
		overflow: hidden;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 2;
		line-clamp: 2;
	}

	/* The sizes the app uses on an iPhone. */
	@media (max-width: 600px) {
		.surface {
			gap: 32px;
			padding: 56px 20px 72px;
			font-size: 13px;
		}

		h1 {
			font-size: 34px;
			line-height: 1.08;
			letter-spacing: -0.03em;
		}

		header p {
			margin-top: 12px;
			font-size: 16px;
		}

		.store {
			margin-top: 22px;
		}

		small {
			font-size: 13px;
		}

		h2:not(.visually-hidden) {
			margin-bottom: 8px;
			font-size: 12px;
		}

		.page :global(a) {
			padding: 8px 13px;
			font-weight: 500;
		}

		.picture {
			--w: 168px;
			height: 126px;
		}

		.memo {
			--w: 210px;
		}

		.memo :global(a) {
			padding: 12px 14px 20px;
		}

		.sound {
			--w: 160px;
			font-size: 12px;
		}

		.note {
			padding: 0 5px;
			font-size: 11px;
		}

		.list li {
			padding: 9px 13px;
		}

		.map {
			height: 330px;
		}

		.board {
			height: 310px;
		}
	}

	/* Holding one with a finger picks it up. */
	.card,
	section {
		-webkit-user-select: none;
		user-select: none;
		-webkit-touch-callout: none;
	}

	:global([data-held]).card,
	.folder:global([data-held]) > :last-child {
		box-shadow: 0 10px 28px rgb(0 0 0 / 0.18);
	}

	:global([data-held]) {
		scale: 1.03;
	}

	@media (hover: hover) and (pointer: fine) {
		:global([data-held]),
		:global([data-held] a) {
			cursor: grabbing !important;
		}

		.card:not(:global([data-held])):hover,
		.folder:not(:global([data-held])):hover > :last-child {
			box-shadow: 0 5px 16px rgb(0 0 0 / 0.14);
		}
	}

	@media (min-width: 680px) {
		.surface {
			display: block;
			position: relative;
			max-width: 860px;
			height: 2060px;
			padding: 0;
		}

		.surface > :global(*) {
			position: absolute;
			left: calc((100% - var(--w)) * var(--mx));
			top: var(--my);
			margin: 0;
		}

		header {
			--w: 400px;
			--mx: 0.12;
			--my: 90px;
		}

		header p {
			max-width: 19em;
		}

		h1 {
			max-width: 8em;
			font-size: 56px;
		}
	}

	@media (min-width: 1100px) {
		.surface {
			max-width: 1360px;
			height: 1600px;
		}

		.surface > :global(*) {
			left: var(--x);
			top: var(--y);
		}

		header p {
			max-width: 21em;
		}

		header {
			--x: 6%;
			--y: 150px;
		}

		h1 {
			font-size: clamp(64px, 6vw, 82px);
		}
	}
</style>
