<script lang="ts">
	import Footer from '#lib/Footer.svelte';
	import { notes, photo } from '#lib/notes.ts';

	const { file, alt, width, height } = notes.missing.pictures![0];
</script>

<svelte:head>
	<title>Not found · Camus</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="page">
	<h1>Where did that page go?</h1>
	<p>There’s nothing at this address. <a href="/">Go to the home page</a></p>
	<img src={photo('full', file)} {alt} {width} {height} />
</div>
<Footer />

<style>
	.page {
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		min-height: calc(100dvh - 70px);
		padding: 48px 20px;
		text-align: center;
	}

	h1 {
		margin: 0;
		font-size: clamp(34px, 6vw, 56px);
		line-height: 1.08;
		text-wrap: balance;
		letter-spacing: -0.035em;
	}

	p {
		margin: 16px 0 0;
		font-size: 17px;
		color: var(--quiet);
	}

	a {
		color: var(--text);
		text-underline-offset: 3px;
	}

	/* A drawing is on white paper, in the dark too. */
	img {
		box-sizing: border-box;
		width: min(360px, 100%);
		height: auto;
		margin-top: 40px;
		padding: 14px;
		border: 1px solid var(--line);
		border-radius: 10px;
		background: #fff;
		box-shadow: 0 3px 10px rgb(0 0 0 / 0.08);
	}
</style>
