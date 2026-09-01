import * as THREE from 'three';
import { currentScale } from './geometries';
import { isMobileViewport, MOBILE_SCALE_FACTOR } from './viewport';

const POSTER_HALF_WIDTH = 35;
const POSTER_HALF_HEIGHT = 52.5;
const VIDEO_HALF_WIDTH = 40;
const VIDEO_HALF_HEIGHT = 22.5;

const POSTER_IMAGES: Record<string, string> = {
	lookbook: '/images/lookbook.png',
	rock: '/images/rock.jpg',
	fontainebleau: '/images/fontainebleau.jpg',
	bloom: '/images/bloom.jpg'
};

const VIDEO_IMAGES: Record<string, string> = {
	'a island Road Trip': '/images/island-road-trip.jpg'
};

export let posterGroup: THREE.Group;
export let videoGroup: THREE.Group;

let highlightedPosterData: { poster: THREE.Object3D; posterName: string } | null = null;
let highlightedVideoData: { video: THREE.Object3D; videoName: string } | null = null;

export function createPosterGallery(scene: THREE.Scene) {
	posterGroup = new THREE.Group();

	const scale = isMobileViewport() ? MOBILE_SCALE_FACTOR : 1;

	const radius = 150 * scale;
	const posterNames = Object.keys(POSTER_IMAGES);
	const posterCount = posterNames.length;

	for (let i = 0; i < posterCount; i++) {
		const angle = (i / posterCount) * Math.PI * 2;
		const x = Math.cos(angle) * radius;
		const z = Math.sin(angle) * radius;

		const geometry = new THREE.PlaneGeometry(70 * scale, 105 * scale);
		const material = new THREE.MeshBasicMaterial({
			color: 0xffffff,
			side: THREE.DoubleSide,
			transparent: true
		});

		const poster = new THREE.Mesh(geometry, material);
		poster.position.set(x, 0, z);
		poster.userData.name = posterNames[i];
		poster.userData.index = i;

		const outwardDirection = new THREE.Vector3(x, 0, z).normalize();
		const lookAtPoint = new THREE.Vector3().addVectors(poster.position, outwardDirection);
		poster.lookAt(lookAtPoint);

		posterGroup.add(poster);
	}

	posterGroup.visible = true;
	scene.add(posterGroup);

	setTimeout(() => {
		loadTextures(posterGroup, Object.values(POSTER_IMAGES));
	}, 500);
}

export function createVideoGallery(scene: THREE.Scene) {
	videoGroup = new THREE.Group();

	const scale = isMobileViewport() ? MOBILE_SCALE_FACTOR : 1;

	const radius = 130 * scale;
	const videoNames = Object.keys(VIDEO_IMAGES);
	const videoCount = videoNames.length;

	for (let i = 0; i < videoCount; i++) {
		const angle = (i / videoCount) * Math.PI * 2;
		const y = Math.cos(angle) * radius;
		const z = Math.sin(angle) * radius;

		const geometry = new THREE.PlaneGeometry(80 * scale, 45 * scale);
		const material = new THREE.MeshBasicMaterial({
			color: 0xffffff,
			side: THREE.DoubleSide,
			transparent: true
		});

		const video = new THREE.Mesh(geometry, material);
		video.position.set(0, y, z);
		video.userData.name = videoNames[i];
		video.userData.index = i;

		const outwardDirection = new THREE.Vector3(0, y, z).normalize();
		const lookAtPoint = new THREE.Vector3().addVectors(video.position, outwardDirection);
		video.lookAt(lookAtPoint);

		videoGroup.add(video);
	}

	videoGroup.visible = true;
	scene.add(videoGroup);

	setTimeout(() => {
		loadTextures(videoGroup, Object.values(VIDEO_IMAGES));
	}, 500);
}

function loadTextures(group: THREE.Group, images: string[]) {
	if (!group) return;

	const textureLoader = new THREE.TextureLoader();

	images.forEach((image, index) => {
		const mesh = group.children[index] as THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
		if (!mesh) return;

		textureLoader.load(
			image,
			(texture) => {
				texture.generateMipmaps = false;
				texture.minFilter = THREE.LinearFilter;
				texture.magFilter = THREE.LinearFilter;

				mesh.material.map = texture;
				mesh.material.transparent = false;
				mesh.material.needsUpdate = true;
			},
			undefined,
			(error) => {
				console.error('Error loading texture:', image, error);
			}
		);
	});
}

function getOverlay(id: string): HTMLImageElement {
	let overlay = document.getElementById(id) as HTMLImageElement | null;
	if (!overlay) {
		overlay = document.createElement('img');
		overlay.id = id;
		overlay.style.position = 'fixed';
		overlay.style.pointerEvents = 'none';
		overlay.style.zIndex = '3';
		overlay.style.transition = 'transform 0.1s ease-out';
		document.body.appendChild(overlay);
	}
	return overlay;
}

export function highlightPoster(posterName: string) {
	if (!posterGroup) return;

	unhighlightPoster();

	const poster = posterGroup.children.find((p) => p.userData.name === posterName);
	if (!poster) return;

	poster.visible = false;
	highlightedPosterData = { poster, posterName };

	const overlay = getOverlay('poster-image-overlay');
	overlay.src = POSTER_IMAGES[posterName];
	overlay.style.display = 'block';
}

export function unhighlightPoster() {
	if (highlightedPosterData) {
		highlightedPosterData.poster.visible = true;
		highlightedPosterData = null;
	}

	const overlay = document.getElementById('poster-image-overlay');
	if (overlay) {
		overlay.style.display = 'none';
	}
}

export function highlightVideo(videoName: string) {
	if (!videoGroup) return;

	unhighlightVideo();

	const video = videoGroup.children.find((v) => v.userData.name === videoName);
	if (!video) return;

	video.visible = false;
	highlightedVideoData = { video, videoName };

	const overlay = getOverlay('video-image-overlay');
	overlay.src = VIDEO_IMAGES[videoName];
	overlay.style.display = 'block';
}

export function unhighlightVideo() {
	if (highlightedVideoData) {
		highlightedVideoData.video.visible = true;
		highlightedVideoData = null;
	}

	const overlay = document.getElementById('video-image-overlay');
	if (overlay) {
		overlay.style.display = 'none';
	}
}

interface OverlayPlacement {
	centerX: number;
	centerY: number;
	width: number;
	height: number;
	isFacingAway: boolean;
}

function projectPlaneToScreen(
	object: THREE.Object3D,
	halfWidth: number,
	halfHeight: number,
	camera: THREE.Camera
): OverlayPlacement {
	const worldPos = new THREE.Vector3();
	object.getWorldPosition(worldPos);

	const corners = [
		new THREE.Vector3(-halfWidth, halfHeight, 0),
		new THREE.Vector3(halfWidth, halfHeight, 0),
		new THREE.Vector3(-halfWidth, -halfHeight, 0),
		new THREE.Vector3(halfWidth, -halfHeight, 0)
	];

	const [tl, tr, bl, br] = corners.map((corner) => {
		corner.applyMatrix4(object.matrixWorld);
		const screen = corner.project(camera);
		return {
			x: (screen.x * 0.5 + 0.5) * window.innerWidth,
			y: (-screen.y * 0.5 + 0.5) * window.innerHeight
		};
	});

	const width = Math.sqrt((tr.x - tl.x) ** 2 + (tr.y - tl.y) ** 2);
	const height = Math.sqrt((bl.y - tl.y) ** 2 + (bl.x - tl.x) ** 2);
	const centerX = (tl.x + tr.x + bl.x + br.x) / 4;
	const centerY = (tl.y + tr.y + bl.y + br.y) / 4;

	const normal = new THREE.Vector3(0, 0, 1);
	normal.applyQuaternion(new THREE.Quaternion().setFromRotationMatrix(object.matrixWorld));
	const cameraDirection = new THREE.Vector3();
	cameraDirection.subVectors(worldPos, camera.position).normalize();
	const isFacingAway = normal.dot(cameraDirection) > 0;

	return { centerX, centerY, width, height, isFacingAway };
}

export function updatePosterOverlay(camera: THREE.Camera) {
	if (!highlightedPosterData) return;

	const overlay = document.getElementById('poster-image-overlay');
	if (!overlay || !camera) return;

	const poster = highlightedPosterData.poster;
	const scale = currentScale;

	const placement = projectPlaneToScreen(
		poster,
		POSTER_HALF_WIDTH * scale,
		POSTER_HALF_HEIGHT * scale,
		camera
	);

	const worldPos = new THREE.Vector3();
	poster.getWorldPosition(worldPos);
	const posterDistance = camera.position.distanceTo(worldPos);
	const rockDistance = camera.position.distanceTo(new THREE.Vector3(0, 0, 0));
	const zIndex = posterDistance > rockDistance ? '0' : '3';

	overlay.style.left = `${placement.centerX}px`;
	overlay.style.top = `${placement.centerY}px`;
	overlay.style.width = `${placement.width}px`;
	overlay.style.height = `${placement.height}px`;
	overlay.style.zIndex = zIndex;
	overlay.style.opacity = '1';
	overlay.style.transform = `translate(-50%, -50%) scaleX(${placement.isFacingAway ? -1 : 1})`;
}

export function updateVideoOverlay(camera: THREE.Camera) {
	if (!highlightedVideoData) return;

	const overlay = document.getElementById('video-image-overlay');
	if (!overlay || !camera) return;

	const video = highlightedVideoData.video;
	const scale = currentScale;

	const placement = projectPlaneToScreen(
		video,
		VIDEO_HALF_WIDTH * scale,
		VIDEO_HALF_HEIGHT * scale,
		camera
	);

	overlay.style.left = `${placement.centerX}px`;
	overlay.style.top = `${placement.centerY}px`;
	overlay.style.width = `${placement.width}px`;
	overlay.style.height = `${placement.height}px`;
	overlay.style.zIndex = '0';
	overlay.style.opacity = '1';
	overlay.style.transform = `translate(-50%, -50%) scaleX(${placement.isFacingAway ? -1 : 1})`;
}
