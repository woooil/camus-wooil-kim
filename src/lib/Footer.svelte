<!-- These pages stand alone, without the home page's scripts and styles, so the links load them afresh. -->
<footer data-sveltekit-reload>
	<a href="/privacy/">Privacy</a>
	<a href="/support/">Support</a>
	<a href="/technical-details/">Technical Details</a>
</footer>

<style>
	footer {
		display: flex;
		justify-content: center;
		gap: 4px;
		padding: 0 20px 24px;
		font-size: 13px;
	}

	a {
		padding: 12px;
		color: var(--quiet);
		text-decoration: none;
	}

	a:hover {
		color: var(--text);
	}
</style>
