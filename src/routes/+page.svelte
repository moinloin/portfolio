<script lang="ts">
	import { onMount } from 'svelte';
	import { initAsciiBackground } from '$lib/three';
	import ProjectsNav from '$lib/components/ProjectsNav.svelte';
	import ContentGrid from '$lib/components/ContentGrid.svelte';
	import Modal from '$lib/components/Modal.svelte';
	import SiteHeader from '$lib/components/SiteHeader.svelte';
	import BioMarquee from '$lib/components/BioMarquee.svelte';

	onMount(() => {
		window.history.scrollRestoration = 'manual';
		window.scrollTo(0, 0);

		initAsciiBackground();
	});
</script>

<ProjectsNav />

<ContentGrid />

<Modal />

<SiteHeader />

<BioMarquee />

<!-- Scroll runway for the camera choreography: the scroll zones end at 2×100vh,
     plus one viewport height for the visible area (document height = 300vh). -->
<div id="scroll-spacer"></div>

<style lang="scss">
	#scroll-spacer {
		height: 300vh;
	}
</style>
