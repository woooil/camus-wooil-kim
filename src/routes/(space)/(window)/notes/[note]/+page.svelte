<script lang="ts">
	import Prose from '#lib/Prose.svelte';
	import { photo } from '#lib/notes.ts';
	import Wave from '#lib/Wave.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const { note, summary, html, view } = $derived(data);

	const date = $derived(
		note.date &&
			new Date(note.date).toLocaleDateString('en-US', {
				month: 'long',
				day: 'numeric',
				timeZone: 'UTC'
			})
	);
	const length = $derived(note.sound && `0:${String(note.sound.seconds).padStart(2, '0')}`);
</script>

<svelte:head>
	<title>{view.name} · Camus</title>
	<meta name="description" content={summary} />
	<meta property="og:type" content="article" />
	<meta property="og:site_name" content="Camus" />
	<meta property="og:title" content={view.name} />
	<meta property="og:description" content={summary} />
</svelte:head>

<article class={view.kind}>
	{#if view.kind === 'photo' && note.pictures}
		<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
		<div
			class={['photos', { several: note.pictures.length > 1 }]}
			role="group"
			aria-label="Photos"
			tabindex={note.pictures.length > 1 ? 0 : undefined}
		>
			{#each note.pictures as { file, alt, width, height } (file)}
				<img src={photo('full', file)} {alt} {width} {height} />
			{/each}
		</div>
	{/if}
	{#if view.kind === 'link' && note.link}
		<a class="link" href={note.link.url}>
			{#if note.pictures}<img src={photo('full', note.pictures[0].file)} alt="" />{/if}
			<div>
				<h2>{note.title}</h2>
				<p>{[note.link.maker, note.link.published, note.link.site].filter(Boolean).join(' · ')}</p>
			</div>
		</a>
	{:else if view.kind !== 'memo'}
		<h2>{note.title}</h2>
		{#if date ?? length}<p class="date">{date ?? length}</p>{/if}
	{/if}
	{#if view.kind === 'sketch' && note.pictures}
		{const { file, alt, width, height } = $derived(note.pictures[0])}
		<img class="paper" src={photo('full', file)} {alt} {width} {height} />
	{/if}
	{#if note.sound}
		<div class="wave"><Wave peaks={note.sound.peaks} /></div>
	{/if}
	{#if html}<div class="body"><Prose {html} /></div>{/if}
</article>

<style>
	article {
		box-sizing: border-box;
		max-width: 624px;
		margin: 0 auto;
		padding: 36px 32px 96px;
	}

	.photo {
		padding-top: 0;
	}

	.sketch {
		max-width: 800px;
		padding-top: 12px;
	}

	.memo {
		padding: 22px 56px 40px 22px;
	}

	.voice {
		padding: 20px 22px 26px;
		text-align: center;
	}

	h2 {
		margin: 0;
		font-size: 36px;
		line-height: 1.12;
		letter-spacing: -0.025em;
		text-wrap: balance;
	}

	:is(.photo, .sketch) h2 {
		font-size: 26px;
	}

	:is(.voice, .link) h2 {
		font-size: 16px;
		font-weight: 600;
		line-height: 1.35;
		letter-spacing: 0;
	}

	/* Clear of the close button. */
	.voice h2 {
		padding: 0 32px;
	}

	.date {
		margin: 8px 0 0;
		font-size: 13px;
		color: var(--quiet);
	}

	.voice .date {
		margin-top: 4px;
	}

	.wave {
		height: 92px;
		margin-top: 16px;
	}

	.body {
		font-size: 17px;
		line-height: 1.6;
	}

	:is(h2, .link) ~ .body {
		margin-top: 26px;
	}

	.photo h2 ~ .body {
		margin-top: 10px;
	}

	.memo .body {
		font-size: 16px;
		line-height: 1.5;
	}

	.photos {
		margin-bottom: 20px;
	}

	.photos img {
		display: block;
		width: auto;
		max-width: 100%;
		height: auto;
		max-height: min(560px, 62dvh);
		margin: 0 auto;
		border-radius: 10px;
	}

	.several {
		display: flex;
		gap: 3px;
		overflow-x: auto;
		border-radius: 10px;
		scroll-snap-type: x mandatory;
	}

	/* The next one peeks in. */
	.photos.several img {
		flex: 0 0 90%;
		width: 90%;
		height: min(440px, 54dvh);
		border-radius: 0;
		object-fit: cover;
		scroll-snap-align: start;
	}

	.paper {
		display: block;
		width: 100%;
		height: auto;
		margin-top: 20px;
		border-radius: 10px;
		background: #fff;
	}

	a.link {
		display: flex;
		gap: 16px;
		padding: 12px;
		border-radius: 12px;
		color: inherit;
		text-decoration: none;
		background: var(--chip);
	}

	a.link:hover h2 {
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	.link img {
		flex: none;
		width: 96px;
		height: 144px;
		border-radius: 6px;
		object-fit: cover;
	}

	.link p {
		margin: 4px 0 0;
		font-size: 13px;
		color: var(--quiet);
	}

	@media (max-width: 600px) {
		article {
			padding: 12px 20px 64px;
		}

		h2 {
			font-size: 24px;
			letter-spacing: -0.02em;
		}

		:is(.photo, .sketch) h2 {
			font-size: 22px;
		}

		:is(.voice, .link) h2 {
			font-size: 15px;
			letter-spacing: 0;
		}

		.date {
			margin-top: 6px;
			font-size: 12px;
		}

		.body,
		.memo .body {
			font-size: 15px;
		}

		:is(h2, .link) ~ .body {
			margin-top: 20px;
		}

		.memo {
			padding: 24px 60px 48px 20px;
		}

		.voice {
			padding: 24px 20px 40px;
		}

		.photos {
			margin: 0 -20px 18px;
		}

		.photos,
		.photos img {
			border-radius: 0;
		}
	}
</style>
