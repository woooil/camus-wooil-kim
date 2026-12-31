// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		interface PageData {
			/** What the window over the page is showing. Missing on the home page. */
			view?: {
				kind: 'folder' | import('#lib/notes.ts').Note['kind'];
				name: string;
				/** The folder itself, or the one a note opens from and goes back to. */
				folder?: string;
			};
		}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
