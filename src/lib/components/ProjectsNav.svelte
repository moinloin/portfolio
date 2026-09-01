<script lang="ts">
	import { posterProjects, videoProjects, codeProjects, type Project } from '$lib/data/projects';
	import { scramble } from '$lib/effects/typewriter';
	import { openModal } from '$lib/stores/modal.svelte';
	import { highlightPoster, unhighlightPoster, highlightVideo, unhighlightVideo } from '$lib/three';

	type NavCategory = 'poster' | 'video' | 'code';

	let hideTimeout: ReturnType<typeof setTimeout> | null = null;

	function clearHideTimeout() {
		if (hideTimeout) {
			clearTimeout(hideTimeout);
			hideTimeout = null;
		}
	}

	function handleMouseEnter(project: Project, category: NavCategory) {
		if (project.type === 'image' || (category === 'video' && project.image)) {
			clearHideTimeout();

			if (category === 'poster') {
				highlightPoster(project.name);
			} else if (category === 'video') {
				highlightVideo(project.name);
			}
		}
	}

	function handleMouseLeave(project: Project, category: NavCategory) {
		if (project.type !== 'image' && !(category === 'video' && project.image)) return;

		hideTimeout = setTimeout(() => {
			if (category === 'poster') {
				unhighlightPoster();
			} else if (category === 'video') {
				unhighlightVideo();
			}
		}, 100);
	}

	function handleClick(event: MouseEvent, project: Project) {
		event.preventDefault();
		openModal(project);
	}
</script>

{#snippet projectList(id: string, items: Project[], category: NavCategory)}
	<ul {id}>
		{#each items as project, index (project.id)}
			<li style="opacity: 0; animation: fadeIn 0.5s ease forwards {index * 0.1}s;">
				<!-- svelte-ignore a11y_invalid_attribute -->
				<a
					href="#"
					class="project-link top-project-link"
					aria-label="View {project.name} project"
					use:scramble={{ text: project.name }}
					onmouseenter={() => handleMouseEnter(project, category)}
					onmouseleave={() => handleMouseLeave(project, category)}
					onclick={(e) => handleClick(e, project)}
				>
					{#each project.name.split('') as char, charIndex (charIndex)}<span class="typewriter-char"
							>{char}</span
						>{/each}
				</a>
			</li>
		{/each}
	</ul>
{/snippet}

<div id="projects-nav">
	<div class="nav-columns">
		<div class="nav-column nav-column-title">
			<h1 class="nav-title">projects</h1>
		</div>
		<div class="nav-column nav-column-posters">
			<h2 class="nav-heading">posters</h2>
			{@render projectList('poster-list', posterProjects, 'poster')}
		</div>
		<div class="nav-column nav-column-videos">
			<h2 class="nav-heading">videos</h2>
			{@render projectList('video-list', videoProjects, 'video')}
		</div>
		<div class="nav-column nav-column-code">
			<h2 class="nav-heading">code</h2>
			{@render projectList('code-list', codeProjects, 'code')}
		</div>
	</div>
</div>

<style lang="scss">
	#projects-nav {
		position: fixed;
		bottom: 2rem;
		left: 2rem;
		z-index: 50;
		opacity: 0;
		transform: none;
		transform-origin: left center;
		pointer-events: auto;
		transition: opacity var(--transition-medium) var(--ease);
	}

	.nav-columns {
		display: flex;
		align-items: flex-end;
	}

	.nav-column {
		display: flex;
		flex-direction: column-reverse;
	}

	.nav-column-title {
		min-width: 120px;
	}

	.nav-column-posters {
		margin-left: 10rem;
	}

	.nav-column-videos {
		margin-left: 9.5rem;
	}

	.nav-column-code {
		margin-left: 11rem;
	}

	.nav-title {
		color: var(--color-black);
		font-size: 1.5rem;
		line-height: 2rem;
		font-weight: 300;
		opacity: 0.7;
		font-family: var(--font-wide);
		max-width: 100px;
		pointer-events: none;
		position: relative;
		z-index: 1;
	}

	.nav-heading {
		color: var(--color-black);
		font-size: 1.25rem;
		line-height: 1.75rem;
		font-weight: 300;
		opacity: 0.7;
		font-family: var(--font-wide);
		pointer-events: none;
		position: relative;
		z-index: 1;
	}

	ul {
		margin-bottom: 1rem;
		pointer-events: auto;
		position: relative;
		z-index: 60;
	}

	#poster-list {
		width: 150px;
	}

	#video-list {
		width: 200px;
	}

	li {
		position: relative;
		z-index: 101;
		pointer-events: auto;
	}

	ul :global(.top-project-link) {
		position: relative;
		z-index: 102;
		pointer-events: auto;
		width: max-content !important;
		min-width: 0 !important;
		max-width: 100%;
	}

	@media (max-width: 767px) and (orientation: portrait) {
		#projects-nav {
			left: 1rem;
			bottom: 1rem;
			top: auto;
			transform: none;
			width: calc(100% - 2rem);
			z-index: 60 !important;
		}

		.nav-columns {
			flex-direction: column-reverse !important;
			align-items: flex-start !important;
			gap: 1rem;
		}

		.nav-column {
			margin-left: 0 !important;
			display: flex !important;
			flex-direction: row !important;
			align-items: flex-start !important;
			width: 100%;
			gap: 1rem;
		}

		.nav-title {
			font-size: 1.2rem !important;
			margin-bottom: 0;
		}

		.nav-heading {
			font-size: 1rem !important;
			min-width: 80px;
			flex-shrink: 0;
		}

		ul {
			margin-bottom: 0 !important;
			pointer-events: auto !important;
			z-index: 61;
			width: 100%;
			max-width: none;
		}
	}

	@media (max-width: 932px) and (orientation: landscape) {
		#projects-nav {
			left: 1rem;
			bottom: 1rem;
			z-index: 60 !important;
		}

		.nav-column {
			margin-left: 3rem !important;
		}

		.nav-column:first-child {
			margin-left: 0 !important;
		}

		.nav-title {
			font-size: 1.2rem !important;
		}

		.nav-heading {
			font-size: 1rem !important;
		}

		ul {
			pointer-events: auto !important;
			z-index: 61;
		}
	}
</style>
