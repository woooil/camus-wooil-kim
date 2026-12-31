Camus is a native app based on [Swift](https://developer.apple.com/swift/) and [SwiftUI](https://developer.apple.com/documentation/swiftui), complemented by [AppKit](https://developer.apple.com/documentation/appkit) and [UIKit](https://developer.apple.com/documentation/uikit). It has no third-party dependencies.

## Storage

Notes are plain Markdown (`.md`) files, and folders are regular folders. There is no database. A folder of notes, called a Space, can be on the device or in iCloud Drive, which syncs it.

Layouts, dates, locations and favorites are stored as JSON in a hidden `.camus` folder, separate from the Markdown files. For example:

```json
{
  "layout": "photo",
  "location": {
    "latitude": 37.91617,
    "longitude": 139.06109
  }
}
```

Recently Deleted is also kept in `.camus`. Metadata is matched by file name. If you rename or move a note outside Camus, its metadata is reconnected when Camus can tell that it’s the same note.

## Sandbox

Camus runs in Apple’s [App Sandbox](https://developer.apple.com/documentation/security/app-sandbox). On a Mac, it can only access its own folder in iCloud Drive and the folders and files you select. On iPhone and iPad, notes are stored in its iCloud Drive folder or in its own Documents folder, both of which are available in the Files app.

## Source code

**Camus is open source.** The code for [the app](https://github.com/woooil/camus) and [this website](https://github.com/woooil/camus-wooil-kim) is available on GitHub. The website is built with Svelte and SvelteKit.

## Acknowledgments

[FSNotes](https://github.com/glushchenko/fsnotes) by Oleksandr Glushchenko was used as a reference for file management.

Camus and this website were built with the help of [Anthropic](https://www.anthropic.com/)’s [Claude](https://claude.com/) Opus and Sonnet (5.5 and 5.6).
