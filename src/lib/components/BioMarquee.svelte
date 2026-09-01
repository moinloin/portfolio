<div id="bio-marquee">
	<p>
		Security Solution Engineer from Switzerland with a passion for <br />design, photography, audio,
		computer science, and climbing.
	</p>
</div>

<style lang="scss">
	#bio-marquee {
		position: fixed;
		bottom: 2.5rem;
		left: 2rem;
		z-index: 30;
	}

	p {
		color: var(--color-black);
		font-size: 1.125rem;
		font-weight: 300;
		opacity: 0.7;
		text-align: left;
		line-height: 1.625;
	}

	@media (max-width: 767px) and (orientation: portrait) {
		#bio-marquee {
			left: 1rem !important;
			bottom: 2rem !important;
			right: 1rem;
			max-width: calc(100% - 2rem);
		}

		p {
			font-size: 0.85rem !important;
		}

		p br {
			display: none;
		}
	}

	@media (max-width: 932px) and (orientation: landscape) {
		#bio-marquee {
			left: 1rem !important;
			bottom: 2rem !important;
			right: 1rem;
			max-width: 50%;
		}

		p {
			font-size: 0.85rem !important;
		}

		p br {
			display: none;
		}
	}
</style>
