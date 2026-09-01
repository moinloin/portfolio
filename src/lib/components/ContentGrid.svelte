<script lang="ts">
	import AsciiPortrait from './AsciiPortrait.svelte';
</script>

<div id="content-grid">
	<div class="cell cell-spacer"></div>

	<div class="cell cell-title">
		<h2 class="experience-title">loïs kauffungen</h2>
	</div>

	<div class="cell cell-about">
		<p class="experience-description">
			The process of finding the best solution is what inspires me. The dynamic landscape of
			software keeps work engaging, requiring problem-solving and adaptability, while design is a
			more open field with infinite possibilities. I enjoy the creative process of transforming
			ideas into actual products—this applies to every field from interior design to web design. As
			much as I enjoy creating, I also appreciate existing art. Listening to music is the most
			enjoyable art form for me.
		</p>
	</div>

	<div class="cell cell-copyright">
		<div class="copyright">© 2026</div>
	</div>

	<div class="cell cell-portrait">
		<AsciiPortrait />
	</div>

	<div class="cell cell-links">
		<p class="experience-description">
			Thinking and solving difficult challenges is something I enjoy very much. The combination of
			design and software is my absolute passion.
		</p>
		<div class="links">
			<a
				href="https://github.com/moinloin"
				target="_blank"
				rel="noopener noreferrer"
				class="experience-link">github</a
			><br />
			<a
				href="https://rateyourmusic.com/~zeppoloin"
				target="_blank"
				rel="noopener noreferrer"
				class="experience-link">rym</a
			><br />
			<a href="mailto:lois@kauffungen.ch" class="experience-link">email</a>
		</div>
	</div>
</div>

<style lang="scss">
	#content-grid {
		position: fixed;
		top: 12rem;
		left: 2rem;
		right: 2rem;
		bottom: 2rem;
		pointer-events: none;
		opacity: 0;
		z-index: 100;
		display: grid;
		grid-template-columns: 1fr 1fr;
		grid-template-rows: 1fr 1fr 1fr;
		column-gap: 2rem;
		row-gap: 1rem;
	}

	.cell {
		overflow: hidden;
		display: flex;
	}

	.cell-spacer {
		grid-column: 1;
		grid-row: 1;
		flex-direction: column;
		justify-content: flex-end;
		align-items: flex-start;
		padding-bottom: 0.3rem;
	}

	.cell-title {
		grid-column: 1;
		grid-row: 2;
		flex-direction: column;
		justify-content: flex-end;
		align-items: flex-start;
		padding-bottom: 0.3rem;
	}

	.experience-title {
		font-family: var(--font-extrawide);
		font-size: 2.8rem;
		line-height: 1.1;
		font-weight: 700;
		letter-spacing: -0.02em;
		opacity: 1;
		margin: 0;
		text-align: left;
	}

	.cell-about {
		grid-column: 1;
		grid-row: 3;
		flex-direction: column;
		justify-content: flex-start;
		align-items: flex-start;
	}

	.experience-description {
		font-family: var(--font-wide);
		font-size: 1rem;
		line-height: 1.7;
		opacity: 1;
		margin: 0;
		font-weight: 500;
		text-align: left;
	}

	.cell-about .experience-description {
		width: 100%;
	}

	.cell-copyright {
		grid-column: 1;
		grid-row: 3;
		flex-direction: column;
		justify-content: flex-end;
		align-items: flex-start;
	}

	.copyright {
		font-family: var(--font-wide);
		font-size: 0.9rem;
		opacity: 0.5;
		user-select: none;
	}

	.cell-portrait {
		grid-column: 2;
		grid-row: 1 / 3;
		align-items: flex-end;
		justify-content: flex-start;
		padding-bottom: 0.5rem;
	}

	.cell-links {
		grid-column: 2;
		grid-row: 3;
		flex-direction: column;
		justify-content: space-between;
		align-items: flex-start;
	}

	.links {
		font-family: var(--font-wide);
		font-size: 1rem;
		line-height: 1.8;
		pointer-events: auto;
		text-align: left;
	}

	.experience-link {
		color: var(--color-black);
		text-decoration: none;
		opacity: 0.7;
		transition: opacity var(--transition-medium) var(--ease);
		cursor: pointer;
	}

	.experience-link:hover {
		opacity: 1;
	}

	@media (max-width: 767px) and (orientation: portrait) {
		#content-grid {
			grid-template-columns: 1fr !important;
			grid-template-rows: auto !important;
			top: 5rem !important;
			left: 1rem !important;
			right: 1rem !important;
			bottom: 1rem !important;
			row-gap: 1.5rem !important;
			overflow-y: auto !important;
			padding: 0 !important;
		}

		.cell {
			grid-column: 1 !important;
			grid-row: auto !important;
		}

		.cell-spacer {
			display: none;
		}

		.cell-title {
			order: 1;
		}

		.cell-about {
			order: 3;
		}

		.cell-copyright {
			order: 5;
		}

		.cell-portrait {
			order: 2;
		}

		.cell-links {
			order: 4;
		}

		.experience-title {
			font-size: 1.8rem !important;
			line-height: 1.2 !important;
		}

		.experience-description {
			font-size: 0.9rem !important;
			line-height: 1.6 !important;
		}

		a {
			font-size: 1rem !important;
		}
	}

	@media (max-width: 932px) and (orientation: landscape) {
		#content-grid {
			grid-template-columns: 1fr !important;
			grid-template-rows: auto !important;
			top: 4rem !important;
			left: 1rem !important;
			right: 1rem !important;
			bottom: 1rem !important;
			row-gap: 1.5rem !important;
			overflow-y: auto !important;
			padding: 0 !important;
		}

		.cell {
			grid-column: 1 !important;
			grid-row: auto !important;
		}

		.cell-spacer {
			display: none;
		}

		.cell-title {
			order: 1;
		}

		.cell-about {
			order: 3;
		}

		.cell-copyright {
			order: 5;
		}

		.cell-portrait {
			order: 2;
		}

		.cell-links {
			order: 4;
		}

		.experience-title {
			font-size: 1.6rem !important;
			line-height: 1.2 !important;
		}

		.experience-description {
			font-size: 0.85rem !important;
			line-height: 1.6 !important;
		}

		a {
			font-size: 0.95rem !important;
		}
	}

	@media (min-width: 768px) and (max-width: 1024px) and (orientation: portrait) {
		#content-grid {
			grid-template-columns: 2fr 1fr !important;
		}
	}

	@media (min-width: 1024px) and (max-width: 1366px) and (orientation: landscape) {
		#content-grid {
			grid-template-columns: 2fr 1fr !important;
		}
	}
</style>
