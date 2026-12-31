# Camus website

The website of [Camus](https://github.com/woooil/camus), a notes app for iPhone, iPad and Mac: [camus.wooil.kim](https://camus.wooil.kim)

It's a static site built with [Svelte](https://svelte.dev) and [SvelteKit](https://svelte.dev/docs/kit).

```sh
npm install
npm run dev      # develop
npm run check    # type-check
npm run build    # write the static site to build/
npm run preview  # serve build/
```

## How it's made

The home page is somebody's Space, which is what Camus calls a folder of notes. It's laid out as a Board: some things are folders, and everything else is a note. You can drag them around, and each opens at its own address.

- `src/routes/(space)/` has the home page, and the windows that folders and notes open in.
- `src/lib/folders/` has the folder layouts: Month, Timeline, List, Grid, Board and Map. They're made for this website and share no code with [Camus](https://github.com/woooil/camus). The map in `src/lib/town.ts` is drawn by hand.
- `src/lib/space/` has the notes and pictures, exported from a Space by a script. The person who wrote them is made up. The recordings aren't included, only their shapes, so Voice notes can't be played.
- `src/lib/pages/` has Privacy, Support and Technical Details as Markdown. When the text of Privacy changes, change its date in `src/routes/[page]/+page.server.ts`.

Only the home page, its folders and its notes load JavaScript.

## License

The code is under the [MIT License](LICENSE). The notes, photos and drawings in `src/lib/space/`, and `static/link-preview.jpg`, aren't: please don't reuse them. The App Store badge is Apple's.
