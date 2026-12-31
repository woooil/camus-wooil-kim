import space from './space/space.json';

export type Picture = { file: string; alt: string; width: number; height: number };

export type Note = {
	/** A memo has no title: this is its first line. */
	title: string;
	kind: 'article' | 'memo' | 'photo' | 'sketch' | 'voice' | 'link';
	/** The folder it opens from. A loose note has none. */
	folder?: string;
	date?: string;
	/** Latitude and longitude. */
	location?: number[];
	/** Where the middle of its card is on a Board. */
	at?: number[];
	pictures?: Picture[];
	link?: { url: string; maker?: string; published?: string; site?: string };
	/** How a recording looks. The recording itself isn't on the site. */
	sound?: { seconds: number; peaks: number[] };
};

export type Folder = {
	title: string;
	layout: 'board' | 'grid' | 'list' | 'map' | 'month' | 'timeline';
	/** Whether a List shows pictures. */
	pictures?: boolean;
};

/** The Space on the home page, written by a script. Each note's text is in `space/notes/<name>.md`. */
export const folders: Record<string, Folder> = space.folders as Record<string, Folder>;
export const notes: Record<string, Note> = space.notes as Record<string, Note>;

const files = import.meta.glob<string>('./space/{full,thumb}/*.webp', {
	eager: true,
	query: '?url',
	import: 'default'
});

export function photo(size: 'thumb' | 'full', file: string) {
	const src = files[`./space/${size}/${file}.webp`];
	if (!src) throw new Error(`Missing ${size} photo: ${file}`);
	return src;
}

export const noteHref = (name: string) => `/notes/${name}/`;
export const folderHref = (name: string) => `/folders/${name}/`;

/** The notes in a folder, in its order. */
export const inside = (folder: string) =>
	Object.entries(notes).filter(([, note]) => note.folder === folder);
