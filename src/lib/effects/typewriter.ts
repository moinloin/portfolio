import { CONSTANTS } from '$lib/constants';

const ALPHABET = 'abcdefghijklmnopqrstuvwxyz';

function getRandomChar() {
	return ALPHABET[Math.floor(Math.random() * ALPHABET.length)];
}

/**
 * Scrambles the `.typewriter-char` spans inside `element` with random
 * letters, then settles them back to `originalText` one by one. If an
 * arrow element is given, it fades in once the animation finishes.
 */
export function animateTypewriter(
	element: HTMLElement,
	originalText: string,
	arrowSelector?: string
) {
	const chars = element.querySelectorAll<HTMLElement>('.typewriter-char');
	if (chars.length === 0 || element.dataset.animating === 'true') return;

	element.dataset.animating = 'true';
	const arrow = arrowSelector ? element.querySelector<HTMLElement>(arrowSelector) : null;

	chars.forEach((char, index) => {
		setTimeout(() => {
			char.textContent = getRandomChar();
		}, index * CONSTANTS.TYPEWRITER.CHAR_DELAY);
	});

	setTimeout(() => {
		chars.forEach((char, index) => {
			setTimeout(() => {
				let changeCount = 0;
				const maxChanges = CONSTANTS.TYPEWRITER.RANDOM_CHANGES;

				const changeInterval = setInterval(() => {
					if (changeCount < maxChanges) {
						char.textContent = getRandomChar();
						changeCount++;
					} else {
						clearInterval(changeInterval);
						char.textContent = originalText[index];

						if (index === chars.length - 1) {
							setTimeout(
								() => {
									if (arrow) arrow.style.opacity = '1';
									element.dataset.animating = 'false';
								},
								arrow
									? CONSTANTS.TYPEWRITER.FINISH_DELAY_WITH_ARROW
									: CONSTANTS.TYPEWRITER.FINISH_DELAY_NO_ARROW
							);
						}
					}
				}, CONSTANTS.TYPEWRITER.CHANGE_INTERVAL);
			}, index * CONSTANTS.TYPEWRITER.LETTER_DELAY);
		});
	}, CONSTANTS.TYPEWRITER.START_DELAY);
}

export interface ScrambleOptions {
	text: string;
	/** Selector of an arrow element that fades in on finish and out on mouseleave. */
	arrowSelector?: string;
}

/** Svelte action: scramble the link text on hover (typewriter effect). */
export function scramble(node: HTMLElement, options: ScrambleOptions) {
	const onMouseEnter = () => animateTypewriter(node, options.text, options.arrowSelector);
	const onMouseLeave = () => {
		if (!options.arrowSelector) return;
		const arrow = node.querySelector<HTMLElement>(options.arrowSelector);
		if (arrow) arrow.style.opacity = '0';
	};

	node.addEventListener('mouseenter', onMouseEnter);
	node.addEventListener('mouseleave', onMouseLeave);

	return {
		destroy() {
			node.removeEventListener('mouseenter', onMouseEnter);
			node.removeEventListener('mouseleave', onMouseLeave);
		}
	};
}
