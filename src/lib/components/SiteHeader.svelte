<script lang="ts">
	import { onMount } from 'svelte';
	import { handleMagneticEffect } from '$lib/effects/magnetic';
	import { scramble } from '$lib/effects/typewriter';

	const logoText = 'loïs kauffungen';

	onMount(() => {
		document.addEventListener('mousemove', handleMagneticEffect);
		return () => document.removeEventListener('mousemove', handleMagneticEffect);
	});
</script>

<header>
	<div class="header-link" id="logo-link">
		{#each logoText.split('') as char, index (index)}<span class="magnetic-letter">{char}</span
			>{/each}
	</div>
	<a
		href="#about"
		class="header-link"
		id="info-link"
		use:scramble={{ text: 'about', arrowSelector: '.about-arrow' }}
	>
		{#each 'about'.split('') as char, index (index)}<span class="typewriter-char">{char}</span
			>{/each}<span class="about-arrow"> →</span>
	</a>
</header>

<style lang="scss">
	header {
		position: fixed;
		bottom: 3rem;
		left: 0;
		right: 0;
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 3rem 2rem;
		z-index: 40;
		color: white;
		mix-blend-mode: difference;
		pointer-events: auto;
	}

	header a {
		font-family: var(--font-extrawide);
	}

	.header-link {
		font-size: 5rem;
		font-weight: bold;
		letter-spacing: -0.05em;
		text-transform: lowercase;
		transition: transform var(--transition-fast) var(--ease-out);
		align-self: baseline;
		user-select: none;
		cursor: default;
	}

	.magnetic-letter {
		display: inline-block;
		transition: transform var(--transition-fast) var(--ease-out);
		will-change: transform;
		transform: translate3d(0, 0, 0);
	}

	.magnetic-letter:global(.magnetic) {
		transition: none;
		will-change: transform, opacity, z-index;
		transform: translate3d(0, 0, 0);
	}

	#info-link {
		font-size: 2rem;
		align-self: baseline;
		position: relative;
		margin-right: 60px;
		cursor: pointer;
		white-space: nowrap;
		text-decoration: none;
		color: inherit;
		display: none;
	}

	#info-link .typewriter-char {
		display: inline-block;
		will-change: transform, opacity;
		transform: translate3d(0, 0, 0);
	}

	.header-link .typewriter-char {
		display: inline-block;
		transition: transform var(--transition-medium) var(--ease-custom);
	}

	.about-arrow {
		position: absolute;
		left: 100%;
		top: 0;
		opacity: 0;
		transition: opacity var(--transition-medium) var(--ease-custom);
		margin-left: 0.5rem;
		white-space: nowrap;
	}

	@media (max-width: 767px) and (orientation: portrait) {
		.header-link {
			font-size: 2rem;
			letter-spacing: -0.03em;
		}

		header {
			padding: 0 1rem 1rem 1rem !important;
			bottom: 5rem !important;
		}

		#info-link {
			position: fixed !important;
			top: 1.5rem;
			right: 1.5rem;
			bottom: auto !important;
			left: auto !important;
			font-size: 1.5rem;
			margin-right: 0;
			z-index: 110;
		}
	}

	@media (max-width: 932px) and (orientation: landscape) {
		.header-link {
			font-size: 2.5rem;
			letter-spacing: -0.03em;
		}

		header {
			padding: 0 1rem 1rem 1rem !important;
			bottom: 3rem !important;
			z-index: 40 !important;
		}

		#logo-link {
			z-index: 40;
		}

		#info-link {
			position: fixed !important;
			top: 1.5rem;
			right: 1.5rem;
			bottom: auto !important;
			left: auto !important;
			font-size: 1.5rem;
			margin-right: 0;
			z-index: 110;
		}
	}
</style>
