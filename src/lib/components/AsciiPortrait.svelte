<script lang="ts">
	import { onMount } from 'svelte';
	import { imageToAscii } from '$lib/three/image-to-ascii';

	let container: HTMLDivElement;

	onMount(() => {
		imageToAscii('/images/lois.jpeg', container, { width: 600, fontSize: 2.2 });
	});
</script>

<div id="ascii-image-container" bind:this={container}></div>

<style lang="scss">
	#ascii-image-container {
		background-color: white;
		display: inline-block;
	}

	@media (max-width: 767px) and (orientation: portrait) {
		#ascii-image-container {
			display: none !important;
		}
	}

	@media (max-width: 932px) and (orientation: landscape) {
		#ascii-image-container {
			display: none !important;
		}
	}
</style>
