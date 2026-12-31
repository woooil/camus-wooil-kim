import type { Attachment } from 'svelte/attachments';

/** How far the mouse moves, in pixels, before a click becomes a drag. */
const slop = 4;
/** How long a finger rests, in milliseconds, before it picks the thing up, and how far it may stray meanwhile. */
const hold = 300;
const stray = 10;

let top = 1;

/**
 * Lets the element be dragged anywhere inside `main`: right away with a mouse, or after a short hold with a
 * finger, so that touch still scrolls. A click or a tap still opens the link under it.
 */
export const movable: Attachment<HTMLElement> = (node) => {
	let x = 0;
	let y = 0;
	let dragging = false;
	let touched = false;
	let stop = () => {};

	function down(event: PointerEvent) {
		if (!event.isPrimary || event.button !== 0) return;
		stop();
		dragging = false;
		touched = event.pointerType !== 'mouse';

		const box = node.getBoundingClientRect();
		const surface = node.closest('main')!.getBoundingClientRect();
		const start = { x: event.pageX, y: event.pageY };
		const from = { x, y };
		const min = { x: x + surface.left - box.left, y: y + surface.top - box.top };
		const max = { x: x + surface.right - box.right, y: y + surface.bottom - box.bottom };
		const { pointerId } = event;
		const listening = new AbortController();
		const { signal } = listening;
		const timer = touched ? setTimeout(pickUp, hold) : undefined;

		stop = () => {
			clearTimeout(timer);
			listening.abort();
			delete node.dataset.held;
		};

		function pickUp() {
			dragging = true;
			node.dataset.held = '';
			node.style.zIndex = String(++top);
		}

		function move(event: PointerEvent) {
			if (event.pointerId !== pointerId) return;
			const dx = event.pageX - start.x;
			const dy = event.pageY - start.y;
			if (!dragging) {
				const distance = Math.hypot(dx, dy);
				// A finger that moves before the hold is over is scrolling.
				if (touched && distance > stray) stop();
				if (touched || distance < slop) return;
				pickUp();
			}
			x = Math.min(max.x, Math.max(min.x, from.x + dx));
			y = Math.min(max.y, Math.max(min.y, from.y + dy));
			node.style.translate = `${x}px ${y}px`;
		}

		function up(event: PointerEvent) {
			if (event.pointerId !== pointerId) return;
			stop();
			if (!dragging || touched) return;

			// The click that ends a drag must not open the note.
			window.addEventListener('click', swallow, { capture: true, once: true });
			setTimeout(() => window.removeEventListener('click', swallow, { capture: true }));
		}

		window.addEventListener('pointermove', move, { signal });
		window.addEventListener('pointerup', up, { signal });
		window.addEventListener('pointercancel', up, { signal });
	}

	const swallow = (event: Event) => {
		event.preventDefault();
		event.stopPropagation();
	};

	// While a finger holds the thing, the page must not scroll, and letting go must not open the note.
	const keepStill = (event: TouchEvent) => {
		if (dragging && touched && event.cancelable) event.preventDefault();
	};

	// A hold picks the thing up instead of opening the link's menu.
	const noMenu = (event: Event) => {
		if (touched) event.preventDefault();
	};

	// Otherwise the browser drags the link or the photo itself.
	const keep = (event: DragEvent) => event.preventDefault();

	node.addEventListener('pointerdown', down);
	node.addEventListener('touchmove', keepStill, { passive: false });
	node.addEventListener('touchend', keepStill, { passive: false });
	node.addEventListener('contextmenu', noMenu);
	node.addEventListener('dragstart', keep);
	return () => {
		stop();
		node.removeEventListener('pointerdown', down);
		node.removeEventListener('touchmove', keepStill);
		node.removeEventListener('touchend', keepStill);
		node.removeEventListener('contextmenu', noMenu);
		node.removeEventListener('dragstart', keep);
	};
};
