<script lang="ts">
	import { folders, inside } from '#lib/notes.ts';
	import Board from './Board.svelte';
	import Grid from './Grid.svelte';
	import List from './List.svelte';
	import Map from './Map.svelte';
	import Month from './Month.svelte';
	import Timeline from './Timeline.svelte';

	const layouts = { board: Board, grid: Grid, list: List, map: Map, month: Month, timeline: Timeline };

	let { name }: { name: string } = $props();
	const folder = $derived(folders[name]);
	const Layout = $derived(layouts[folder.layout]);
</script>

<Layout notes={inside(name)} pictures={folder.pictures} />
