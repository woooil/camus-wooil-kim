<script lang="ts">
	let { peaks }: { peaks: number[] } = $props();
</script>

<svg viewBox="0 0 {peaks.length * 4} 60" preserveAspectRatio="none" aria-hidden="true">
	<path d={peaks.map((peak, i) => `M${i * 4 + 2} ${30 - peak * 29}V${30 + peak * 29}`).join('')} />
</svg>

<style>
	svg {
		display: block;
		width: 100%;
		height: 100%;
	}

	path {
		stroke: var(--quiet);
		stroke-width: 1.5;
		vector-effect: non-scaling-stroke;
	}
</style>
