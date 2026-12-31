import { error } from '@sveltejs/kit';
import { marked } from 'marked';
import type { PageServerLoad } from './$types';

/** The pages in the footer. The App Store links to the first two. Their text is in `src/lib/pages/<name>.md`. */
const pages: Record<string, { title: string; summary: string; date?: string }> = {
	privacy: {
		title: 'Privacy',
		summary: 'Camus has no accounts, ads, analytics or tracking.',
		date: 'December 28, 2026'
	},
	support: { title: 'Support', summary: 'Contact and common questions.' },
	'technical-details': {
		title: 'Technical Details',
		summary: 'How Camus stores notes, and where to find the source code.'
	}
};

const files = import.meta.glob<string>('/src/lib/pages/*.md', {
	eager: true,
	query: '?raw',
	import: 'default'
});

export const load: PageServerLoad = ({ params }) => {
	const page = pages[params.page];
	if (!page) error(404, 'Where did that thought go?');
	return {
		...page,
		html: marked.parse(files[`/src/lib/pages/${params.page}.md`], { async: false })
	};
};
