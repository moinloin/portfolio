import * as THREE from 'three';
import vertexShader from './shaders/ascii-bg.vert?raw';
import fragmentShader from './shaders/ascii-bg.frag?raw';

export let shaderAsciiScene: THREE.Scene;
export let shaderAsciiCamera: THREE.OrthographicCamera;
export let shaderAsciiMesh: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
export const mousePosition = { x: -1000, y: -1000 };

export function setupShaderBackground() {
	const cellWidth = 8;
	const cellHeight = 16;
	const gridCols = Math.ceil(window.innerWidth / cellWidth);
	const gridRows = Math.ceil(window.innerHeight / cellHeight);

	const chars = ' .\'`^",:;!><-~+=*#%@';
	const charCount = chars.length;

	function createCharacterAtlas() {
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		const charPixelSize = 32 * dpr;

		const canvas = document.createElement('canvas');
		canvas.width = charPixelSize * charCount;
		canvas.height = charPixelSize;

		const ctx = canvas.getContext('2d', {
			willReadFrequently: false,
			alpha: true
		});
		if (!ctx) return canvas;

		ctx.imageSmoothingEnabled = false;

		ctx.fillStyle = 'white';
		ctx.fillRect(0, 0, canvas.width, canvas.height);

		ctx.fillStyle = 'black';
		ctx.font = `bold ${30 * dpr}px "Courier New", monospace`;
		ctx.textAlign = 'center';
		ctx.textBaseline = 'middle';

		for (let i = 0; i < charCount; i++) {
			ctx.fillText(chars[i], charPixelSize * i + charPixelSize / 2, charPixelSize / 2);
		}

		return canvas;
	}

	const atlasTexture = new THREE.CanvasTexture(createCharacterAtlas());
	atlasTexture.minFilter = THREE.NearestFilter;
	atlasTexture.magFilter = THREE.NearestFilter;

	const geometry = new THREE.PlaneGeometry(2, 2);

	const material = new THREE.ShaderMaterial({
		uniforms: {
			uGrid: { value: new THREE.Vector2(gridCols, gridRows) },
			uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
			uMouse: { value: new THREE.Vector2(-1000, -1000) },
			uCharAtlas: { value: atlasTexture },
			uCharCount: { value: charCount },
			uTime: { value: 0.0 }
		},
		vertexShader,
		fragmentShader,
		depthTest: false,
		depthWrite: false
	});

	const mesh = new THREE.Mesh(geometry, material);

	const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

	const scene = new THREE.Scene();
	scene.add(mesh);

	shaderAsciiScene = scene;
	shaderAsciiCamera = camera;
	shaderAsciiMesh = mesh;

	return { scene, camera, mesh };
}

export function setupMouseTracking() {
	window.addEventListener('mousemove', (event) => {
		mousePosition.x = event.clientX;
		mousePosition.y = event.clientY;
	});

	window.addEventListener('mouseleave', () => {
		mousePosition.x = -1000;
		mousePosition.y = -1000;
	});
}
