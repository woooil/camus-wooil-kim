<script lang="ts">
	import { afterNavigate, goto } from '$app/navigation';
	import { page } from '$app/state';
	import Folder from '#lib/folders/Folder.svelte';
	import { folderHref, folders, noteHref } from '#lib/notes.ts';
	import { tick } from 'svelte';
	import type { Attachment } from 'svelte/attachments';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const view = $derived(page.data.view!);
	const memo = $derived(view.kind === 'memo' || view.kind === 'voice');
	/** The folder in the window. It stays there when one of its memos or recordings opens over it, like in the app. */
	const folder = $derived(view.kind === 'folder' || memo ? view.folder : undefined);
	/** The folder to go back to, from a note that fills the window. */
	const parent = $derived(folder ? undefined : view.folder);

	let content: HTMLElement;

	/** The pages behind this one that belong to the site, oldest first. */
	let trail: string[] = [];
	let leaving = false;
	let shown: string | undefined;

	afterNavigate((navigation) => {
		const { from, to, type } = navigation;
		leaving = false;
		if (type === 'link' && from) trail.push(from.url.pathname);
		if (type === 'popstate' && navigation.delta < 0) trail.splice(navigation.delta);
		if (type === 'popstate' && navigation.delta > 0 && from) trail.push(from.url.pathname);

		const stays = folder && folder === shown;
		shown = folder;

		// Moving between a folder and its notes, inside the window.
		if (!from || !to?.route.id?.includes('(window)')) return;
		if (!stays) content.scrollTop = 0;
		if (folder && memo) return;
		const opened = from.params?.note && content.querySelector<HTMLElement>(`a[href="${noteHref(from.params.note)}"]`);
		content.focus();
		// Does nothing for a note that's tucked away in a merged pin.
		if (opened) opened.focus();
	});

	/** Goes to an earlier page by going back if it's there, so that history stays tidy. */
	function leaveFor(path: string) {
		if (leaving) return;
		leaving = true;
		const at = trail.lastIndexOf(path);
		if (at >= 0) history.go(at - trail.length);
		else goto(path, { replace: true, reset: false });
	}

	function close(event: Event) {
		event.preventDefault();
		leaveFor('/');
	}

	/**
	 * Escape closes what's on top first: a merged pin's list, or a memo over its folder. It's caught as a
	 * key, because browsers can close both windows at once if nobody has clicked in them yet.
	 */
	function cancel(event: Event) {
		event.preventDefault();
		const list = content.querySelector<HTMLElement>(':popover-open');
		if (list) list.hidePopover();
		else leaveFor(folder && memo ? folderHref(folder) : '/');
	}

	function follow(event: MouseEvent & { currentTarget: HTMLAnchorElement }) {
		if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
		event.preventDefault();
		leaveFor(event.currentTarget.pathname);
	}

	// The HTML has the dialog open already, so a direct link works before any script runs.
	const modal: Attachment<HTMLDialogElement> = (dialog) => {
		dialog.removeAttribute('open');
		dialog.showModal();
		return () => dialog.close();
	};

	/** The window has to open first, or it would cover the memo. */
	const modalOnTop: Attachment<HTMLDialogElement> = (dialog) => {
		tick().then(() => {
			if (!dialog.isConnected) return;
			dialog.removeAttribute('open');
			dialog.showModal();
		});
		return () => dialog.close();
	};
</script>

{#snippet closeTo(href: string)}
	<a class="close" {href} aria-label="Close" data-sveltekit-reset="false" onclick={follow}>
		<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1.5 1.5l9 9m0-9l-9 9" /></svg>
	</a>
{/snippet}

<!-- Escape is the keyboard's way out; clicking outside the window is the mouse's. -->
<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
<dialog
	open
	aria-label={folder ? folders[folder].title : view.name}
	class={{ memo: memo && !folder }}
	onkeydown={(event) => event.key === 'Escape' && cancel(event)}
	oncancel={cancel}
	onclick={(event) => event.target === event.currentTarget && close(event)}
	{@attach modal}
>
	<header>
		{#if parent}
			<a class="back" href={folderHref(parent)} onclick={follow}>
				<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M8 1.5L3.5 6L8 10.5" /></svg>
				{folders[parent].title}
			</a>
		{:else if folder}
			<h2>{folders[folder].title}</h2>
		{/if}
		{@render closeTo('/')}
	</header>
	<!-- Takes the focus, so that the arrow keys scroll it. -->
	<!-- svelte-ignore a11y_autofocus -->
	<div class="content" tabindex="-1" autofocus bind:this={content}>
		{#if folder}
			<Folder name={folder} />
		{/if}
		{#if folder && memo}
			<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_noninteractive_element_interactions -->
			<dialog
				open
				aria-label={view.name}
				class="memo"
				oncancel={cancel}
				onclick={(event) => event.target === event.currentTarget && cancel(event)}
				{@attach modalOnTop}
			>
				<header>{@render closeTo(folderHref(folder))}</header>
				<!-- svelte-ignore a11y_autofocus -->
				<div class="content" tabindex="-1" autofocus>
					{@render children()}
				</div>
			</dialog>
		{:else}
			{@render children()}
		{/if}
	</div>
</dialog>

<style>
	dialog {
		position: fixed;
		inset: 0;
		z-index: 1000;
		box-sizing: border-box;
		width: min(1040px, calc(100% - 40px));
		height: min(780px, calc(100dvh - 48px));
		max-width: none;
		max-height: none;
		margin: auto;
		padding: 0;
		overflow: hidden;
		border: 1px solid var(--line);
		border-radius: 18px;
		color: var(--text);
		background: var(--surface);
		box-shadow: 0 20px 60px rgb(0 0 0 / 0.22);
		transition:
			opacity 0.18s,
			translate 0.18s;
	}

	dialog[open] {
		display: flex;
		flex-direction: column;
	}

	dialog::backdrop {
		background: light-dark(rgb(255 255 255 / 0.6), rgb(0 0 0 / 0.5));
	}

	.content dialog::backdrop {
		background: light-dark(rgb(255 255 255 / 0.45), rgb(0 0 0 / 0.4));
	}

	/* A memo is a scrap that opens over the page or its folder, no bigger than what it says. */
	.memo {
		width: min(340px, calc(100% - 40px));
		height: fit-content;
		background: var(--card);
	}

	header {
		display: flex;
		flex: none;
		align-items: center;
		height: 56px;
		padding: 0 12px;
	}

	.memo header {
		position: absolute;
		top: 0;
		right: 0;
	}

	h2 {
		margin: 0 0 0 8px;
		font-size: 15px;
		font-weight: 700;
	}

	.content {
		flex: 1;
		min-height: 0;
		overflow: auto;
		overscroll-behavior: contain;
		outline: none;
	}

	.back {
		display: flex;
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

	.close {
		position: relative;
		display: grid;
		place-items: center;
		width: 32px;
		height: 32px;
		margin-left: auto;
		border-radius: 50%;
		background: var(--chip);
	}

	.close::after {
		content: '';
		position: absolute;
		inset: -6px;
	}

	svg {
		width: 11px;
		fill: none;
		stroke: var(--text);
		stroke-width: 1.6;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	@media (max-width: 600px) {
		dialog {
			width: 100%;
			height: calc(100dvh - 48px);
			margin: auto 0 0;
			border-width: 1px 0 0;
			border-radius: 18px 18px 0 0;
		}

		.memo {
			width: 100%;
			height: fit-content;
		}
	}

	@starting-style {
		dialog {
			opacity: 0;
			translate: 0 12px;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		dialog {
			transition: none;
		}
	}
</style>
