<script lang="ts">
	/** One of our own Markdown files, turned into HTML when the site is built. */
	let { html }: { html: string } = $props();
</script>

<div class="prose">{@html html}</div>

<style>
	.prose :global {
		> :first-child {
			margin-top: 0;
		}

		> :last-child {
			margin-bottom: 0;
		}

		p,
		ul,
		ol,
		blockquote {
			margin: 0 0 16px;
		}

		h2 {
			margin: 38px 0 12px;
			font-size: 21px;
			line-height: 1.25;
			letter-spacing: -0.015em;
		}

		ul,
		ol {
			padding-left: 1.4em;
		}

		li {
			margin: 4px 0;
		}

		a {
			color: inherit;
			text-decoration-color: var(--quiet);
			text-underline-offset: 3px;
		}

		code {
			padding: 2px 5px;
			border-radius: 5px;
			font-family: ui-monospace, 'SF Mono', Menlo, Consolas, monospace;
			font-size: 0.86em;
			background: var(--chip);
		}

		pre {
			margin: 0 0 16px;
			padding: 14px 16px;
			overflow-x: auto;
			border-radius: 10px;
			line-height: 1.5;
			background: var(--chip);
		}

		pre code {
			padding: 0;
			background: none;
		}

		img {
			display: block;
			max-width: 100%;
			height: auto;
			border-radius: 10px;
		}

		/* A checklist's boxes take the place of its bullets. */
		li:has(> input) {
			margin-left: -1.4em;
			list-style: none;
		}

		input {
			margin: 0 6px 0 0;
		}

		li::marker {
			color: var(--quiet);
		}

		blockquote {
			padding-left: 16px;
			border-left: 3px solid var(--line);
			font-style: italic;
			color: var(--quiet);
		}
	}

	@media (max-width: 600px) {
		.prose :global(h2) {
			margin: 28px 0 10px;
			font-size: 18px;
		}
	}
</style>
