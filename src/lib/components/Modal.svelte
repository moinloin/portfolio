<script lang="ts">
	import { modal, closeModal } from '$lib/stores/modal.svelte';
	import { scramble } from '$lib/effects/typewriter';

	type Stage = 'loading' | 'image' | 'video' | 'github';

	let stage = $state<Stage>('loading');
	let imageSrc = $state('');
	let closeButton: HTMLButtonElement | undefined = $state();

	$effect(() => {
		const project = modal.project;
		if (!modal.open || !project) return;

		stage = 'loading';
		imageSrc = '';

		let cancelled = false;
		let githubTimeout: ReturnType<typeof setTimeout> | undefined;

		switch (project.type) {
			case 'image': {
				if (!project.image) {
					console.error('Image path missing for project:', project);
					closeModal();
					break;
				}
				const img = new Image();
				img.onload = () => {
					if (cancelled) return;
					imageSrc = project.image!;
					stage = 'image';
				};
				img.onerror = (error) => {
					console.error('Failed to load image:', project.image, error);
					if (!cancelled) closeModal();
				};
				img.src = project.image;
				break;
			}

			case 'video': {
				if (!project.video) {
					console.error('Video path missing for project:', project);
					break;
				}
				stage = 'video';
				break;
			}

			case 'github': {
				githubTimeout = setTimeout(() => {
					if (!cancelled) stage = 'github';
				}, 500);
				break;
			}
		}

		return () => {
			cancelled = true;
			if (githubTimeout) clearTimeout(githubTimeout);
		};
	});

	$effect(() => {
		document.body.style.overflow = modal.open ? 'hidden' : '';
		if (modal.open) closeButton?.focus();
	});

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') {
			closeModal();
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
<div
	id="modal"
	class:visible={modal.open}
	role="dialog"
	aria-hidden={!modal.open}
	aria-labelledby="modal-title"
	onclick={() => closeModal()}
>
	<button
		id="close-modal-btn"
		bind:this={closeButton}
		aria-label="Close modal"
		onclick={(e) => {
			e.preventDefault();
			e.stopPropagation();
			closeModal();
		}}
	>
		<div class="close-line close-line-a"></div>
		<div class="close-line close-line-b"></div>
	</button>

	<!-- svelte-ignore a11y_click_events_have_key_events, a11y_no_static_element_interactions -->
	<div id="modal-content" onclick={(e) => e.stopPropagation()}>
		{#if modal.open && modal.project}
			{#if stage === 'loading'}
				<div class="loading-spinner" aria-label="Loading content"></div>
			{:else if stage === 'image'}
				<img id="modal-image" src={imageSrc} alt={modal.project.alt || modal.project.name} />
			{:else if stage === 'video'}
				<div class="video-container">
					<video controls>
						<source src={modal.project.video} type="video/mp4" />
					</video>
				</div>
			{:else if stage === 'github'}
				<div class="github-card">
					<div class="github-header">
						<h3 id="modal-title" class="github-name">
							{modal.project.title || modal.project.name}
						</h3>
						<div class="github-language">{modal.project.language || '-'}</div>
					</div>
					<p class="github-description">{modal.project.description || ''}</p>
					<div class="github-footer">
						{#if modal.project.github}
							<a
								href="https://github.com/{modal.project.github}"
								target="_blank"
								rel="noopener noreferrer"
								class="github-link"
								use:scramble={{ text: 'repository', arrowSelector: '.repo-arrow' }}
							>
								{#each 'repository'.split('') as char, index (index)}<span class="typewriter-char"
										>{char}</span
									>{/each}<span class="repo-arrow"> →</span>
							</a>
						{/if}
						{#if modal.project.website}
							<a
								href={modal.project.website}
								target="_blank"
								rel="noopener noreferrer"
								class="github-link"
								use:scramble={{ text: 'website', arrowSelector: '.website-arrow' }}
							>
								{#each 'website'.split('') as char, index (index)}<span class="typewriter-char"
										>{char}</span
									>{/each}<span class="website-arrow"> →</span>
							</a>
						{/if}
					</div>
				</div>
			{/if}
		{/if}
	</div>
</div>

<style lang="scss">
	#modal {
		position: fixed;
		top: 0;
		left: 0;
		width: 100vw;
		height: 100vh;
		background-color: transparent;
		display: flex;
		justify-content: center;
		align-items: center;
		z-index: 200;
		opacity: 0;
		visibility: hidden;
		transition: none;
		backdrop-filter: blur(0px);
		pointer-events: auto;
	}

	#modal.visible {
		visibility: visible;
		animation: modalIn var(--transition-modal) var(--ease) forwards;
	}

	@keyframes modalIn {
		from {
			opacity: 0;
			backdrop-filter: blur(0px);
		}
		to {
			opacity: 1;
			backdrop-filter: blur(8px);
		}
	}

	#modal-content {
		max-width: 90%;
		max-height: 90vh;
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: center;
		transform: scale(0.9);
		transition: transform var(--transition-modal) var(--ease);
	}

	#modal.visible #modal-content {
		transform: scale(1);
	}

	#close-modal-btn {
		position: fixed;
		top: 2rem;
		right: 2rem;
		width: 2.5rem;
		height: 2.5rem;
		background: transparent;
		z-index: 210;
		pointer-events: auto;
		display: flex;
		align-items: center;
		justify-content: center;
		transition: all var(--transition-medium) var(--ease-custom);
		border: none;
		cursor: pointer;
	}

	#close-modal-btn:hover {
		opacity: 0.7;
		animation: closeButtonSpin var(--transition-slow-animation) var(--ease-custom);
	}

	@keyframes closeButtonSpin {
		to {
			transform: scale(1.1) rotate(360deg);
		}
	}

	.close-line {
		position: absolute;
		width: 100%;
		height: 0.125rem;
		background-color: var(--color-black);
		top: 50%;
		left: 0;
	}

	.close-line-a {
		transform: rotate(45deg);
	}

	.close-line-b {
		transform: rotate(-45deg);
	}

	#modal-image {
		max-width: 100%;
		max-height: 80vh;
		object-fit: contain;
		border-radius: var(--radius-small);
		box-shadow: 0 12px 40px var(--color-shadow-strong);
	}

	.video-container {
		position: relative;
		width: 100%;
		max-width: 80vw;
		aspect-ratio: 16/9;
		background: var(--color-black);
		border-radius: var(--radius-small);
		overflow: hidden;
	}

	.video-container video {
		width: 100%;
		height: 100%;
	}

	.github-card {
		background: linear-gradient(145deg, var(--color-glass-bg-medium), var(--color-glass-bg-light));
		backdrop-filter: blur(15px);
		border: 1px solid var(--color-glass-border-light);
		border-radius: var(--radius-medium);
		padding: 3rem;
		max-width: 480px;
		width: 100%;
		font-family: var(--font-wide);
		transition: all var(--transition-slow) var(--ease-custom);
		box-shadow:
			0 12px 40px var(--color-shadow-strong),
			0 4px 6px var(--color-shadow-light),
			inset 0 1px 0 var(--color-glass-border-medium);
		position: relative;
		overflow: hidden;
		text-align: left;
	}

	.github-card:hover {
		background: linear-gradient(145deg, var(--color-glass-bg-strong), var(--color-glass-bg-light));
		border-color: var(--color-glass-border-strong);
		transform: translateY(-3px);
		box-shadow:
			0 12px 40px var(--color-shadow-strong),
			0 6px 20px var(--color-shadow-medium),
			inset 0 1px 0 var(--color-glass-highlight);
	}

	.github-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 1.2rem;
	}

	.github-name {
		font-family: var(--font-extrawide);
		font-size: 1.7rem;
		font-weight: 600;
		margin: 0;
		color: var(--color-black);
		letter-spacing: -0.02em;
	}

	.github-language {
		font-size: 0.7rem;
		color: var(--color-text-medium);
		font-family: var(--font-extrawide);
		padding: 0.3rem 0.8rem;
		background: linear-gradient(145deg, var(--color-glass-highlight), var(--color-glass-bg-light));
		border: 1px solid var(--color-glass-border-medium);
		border-radius: var(--radius-large);
		text-transform: uppercase;
		letter-spacing: 0.05em;
		backdrop-filter: blur(10px);
	}

	.github-description {
		font-size: 1rem;
		line-height: 1.5;
		color: var(--color-text-medium);
		margin-bottom: 2rem;
		font-weight: 400;
	}

	.github-footer {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.75rem;
		margin-top: 1rem;
	}

	.github-link {
		font-size: 1.2rem;
		position: relative;
		cursor: pointer;
		white-space: nowrap;
		font-family: var(--font-extrawide);
		font-weight: bold;
		letter-spacing: -0.05em;
		text-transform: lowercase;
		transition: transform var(--transition-fast) var(--ease-out);
		user-select: none;
		text-decoration: none;
		color: var(--color-black);
	}

	.github-link .typewriter-char {
		display: inline-block;
		will-change: transform, opacity;
		transform: translate3d(0, 0, 0);
		transition: transform var(--transition-medium) var(--ease-custom);
	}

	.repo-arrow,
	.website-arrow {
		position: absolute;
		left: 100%;
		top: 0;
		opacity: 0;
		transition: opacity var(--transition-medium) var(--ease-custom);
		margin-left: 0.5rem;
		white-space: nowrap;
	}

	@media (max-width: 767px) and (orientation: portrait) {
		#close-modal-btn {
			top: 1rem;
			right: 1rem;
			width: 2.75rem;
			height: 2.75rem;
		}

		.github-card {
			padding: 1.5rem;
			max-width: 90%;
		}

		.github-name {
			font-size: 1.3rem;
		}

		.github-description {
			font-size: 0.9rem;
			margin-bottom: 1.5rem;
		}

		.github-link {
			font-size: 1rem;
		}

		.github-language {
			font-size: 0.6rem;
			padding: 0.25rem 0.6rem;
		}

		#modal-image {
			max-height: 70vh;
		}

		.video-container {
			max-width: 95vw;
		}
	}
</style>
