<script lang="ts">
	import Footer from '#lib/Footer.svelte';
	import Prose from '#lib/Prose.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>{data.title} · Camus</title>
	<meta name="description" content={data.summary} />
	<meta property="og:site_name" content="Camus" />
	<meta property="og:title" content={data.title} />
	<meta property="og:description" content={data.summary} />
</svelte:head>

<!-- Looks like an opened note, on a page of its own. -->
<div class="page">
	<a class="back" href="/">
		<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M8 1.5L3.5 6L8 10.5" /></svg>
		Camus
	</a>
	<article>
		<h1>{data.title}</h1>
		{#if data.date}<p class="date">{data.date}</p>{/if}
		<div class="body"><Prose html={data.html} /></div>
	</article>
</div>
<Footer />

<style>
	.page {
		box-sizing: border-box;
		max-width: 624px;
		margin: 0 auto;
		padding: 32px 32px 40px;
	}

	.back {
		display: inline-flex;
		align-items: center;
		gap: 6px;
		height: 32px;
		padding: 0 14px 0 9px;
		border-radius: 16px;
		font-size: 14px;
		font-weight: 600;
		color: inherit;
		text-decoration: none;
		background: var(--chip);
	}

	svg {
		width: 11px;
		fill: none;
		stroke: var(--text);
		stroke-width: 1.6;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	h1 {
		margin: 48px 0 0;
		font-size: 36px;
		line-height: 1.12;
		letter-spacing: -0.025em;
	}

	.date {
		margin: 8px 0 0;
		font-size: 13px;
		color: var(--quiet);
	}

	.body {
		margin-top: 26px;
		font-size: 17px;
		line-height: 1.6;
	}

	@media (max-width: 600px) {
		.page {
			padding: 20px 20px 24px;
		}

		h1 {
			margin-top: 32px;
			font-size: 24px;
			letter-spacing: -0.02em;
		}

		.date {
			margin-top: 6px;
			font-size: 12px;
		}

		.body {
			margin-top: 20px;
			font-size: 15px;
		}
	}
</style>
