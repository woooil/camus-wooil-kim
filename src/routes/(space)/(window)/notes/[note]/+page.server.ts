import { error } from '@sveltejs/kit';
import { Marked } from 'marked';
import { notes, photo } from '#lib/notes.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

const files = import.meta.glob<string>('/src/lib/space/notes/*.md', {
	eager: true,
	query: '?raw',
	import: 'default'
});

// Some notes are behind a button, like the calendar's other month, where no link leads to them.
export const entries: EntryGenerator = () => Object.keys(notes).map((note) => ({ note }));

// Runs only while the site is built, so visitors never download a Markdown parser.
export const load: PageServerLoad = ({ params }) => {
	const note = notes[params.note];
	const markdown = files[`/src/lib/space/notes/${params.note}.md`];
	if (!note || markdown === undefined) error(404, 'Where did that thought go?');

	const marked = new Marked({
		renderer: {
			image({ href, text }) {
				const size = note.pictures?.find(({ file }) => file === href);
				return `<img src="${photo('full', href)}" alt="${text}" width="${size?.width}" height="${size?.height}">`;
			}
		}
	});

	/** The first plain paragraph, for the page's description. */
	const summary =
		markdown
			.split('\n')
			.find((line) => /^[^#!\s\d-]/.test(line))
			?.replaceAll('*', '') ??
		note.pictures?.[0].alt ??
		note.title;

	return {
		note,
		summary,
		html: marked.parse(markdown, { async: false }),
		view: { kind: note.kind, name: note.title, folder: note.folder }
	};
};
