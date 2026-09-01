export const MOBILE_SCALE_FACTOR = 0.5;
export const MOBILE_PORTRAIT_MAX_WIDTH = 767;
export const MOBILE_LANDSCAPE_MAX_WIDTH = 932;

export function isMobilePortrait() {
	return window.innerWidth <= MOBILE_PORTRAIT_MAX_WIDTH && window.innerHeight > window.innerWidth;
}

export function isMobileLandscape() {
	return window.innerWidth <= MOBILE_LANDSCAPE_MAX_WIDTH && window.innerWidth > window.innerHeight;
}

export function isMobileViewport() {
	return isMobilePortrait() || isMobileLandscape();
}
