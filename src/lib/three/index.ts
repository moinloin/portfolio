import { initScene, onWindowResize, scene } from './scene';
import { createRock, createAsciiPlane } from './geometries';
import { createPosterGallery, createVideoGallery } from './galleries';
import { setupShaderBackground, setupMouseTracking, shaderAsciiMesh } from './shader-background';
import { animate, setupScrollHandling, updateCameraFromScroll } from './animation';

export { highlightPoster, unhighlightPoster, highlightVideo, unhighlightVideo } from './galleries';

export function initAsciiBackground() {
	initScene();

	createRock(scene);
	createAsciiPlane(scene);
	createPosterGallery(scene);
	createVideoGallery(scene);

	setupShaderBackground();
	setupMouseTracking();

	updateCameraFromScroll();
	setupScrollHandling();

	window.addEventListener('resize', () => {
		onWindowResize(shaderAsciiMesh);
		updateCameraFromScroll();
	});

	animate();
}
