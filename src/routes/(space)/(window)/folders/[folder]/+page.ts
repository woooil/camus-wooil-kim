import { error } from '@sveltejs/kit';
import { folders } from '#lib/notes.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	const folder = folders[params.folder];
	if (!folder) error(404, 'Where did that thought go?');
	return { view: { kind: 'folder' as const, name: folder.title, folder: params.folder } };
};
