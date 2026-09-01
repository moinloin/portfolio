import type { Camera, Scene, WebGLRenderer } from 'three';

export interface AsciiEffectOptions {
	resolution?: number;
	scale?: number;
	color?: boolean;
	alpha?: boolean;
	block?: boolean;
	invert?: boolean;
	strResolution?: 'low' | 'medium' | 'high';
}

/**
 * Renders a Three.js scene as ASCII characters into an HTML table.
 * Based on the three.js AsciiEffect example, ported to TypeScript.
 */
export class AsciiEffect {
	domElement: HTMLDivElement;
	setSize: (w: number, h: number) => void;
	render: (scene: Scene, camera: Camera) => void;

	constructor(renderer: WebGLRenderer, charSet = ' .:-=+*#%@', options: AsciiEffectOptions = {}) {
		const fResolution = options.resolution ?? 0.15;
		const iScale = options.scale ?? 1;
		const bColor = options.color ?? false;
		const bAlpha = options.alpha ?? false;
		const bBlock = options.block ?? false;
		const bInvert = options.invert ?? false;
		const strResolution = options.strResolution ?? 'low';

		let width = 0;
		let height = 0;

		const domElement = document.createElement('div');
		domElement.style.cursor = 'default';

		const oAscii = document.createElement('table');
		domElement.appendChild(oAscii);

		let iWidth = 0;
		let iHeight = 0;
		let oImg: HTMLCanvasElement;

		this.setSize = (w, h) => {
			width = w;
			height = h;

			renderer.setSize(w, h);

			initAsciiSize();
		};

		this.render = (scene, camera) => {
			renderer.render(scene, camera);
			asciifyImage(oAscii);
		};

		this.domElement = domElement;

		function initAsciiSize() {
			iWidth = Math.floor(width * fResolution);
			iHeight = Math.floor(height * fResolution);

			oCanvas.width = iWidth;
			oCanvas.height = iHeight;

			oImg = renderer.domElement;

			if (oImg.style.backgroundColor) {
				const firstCell = oAscii.rows[0]?.cells[0];
				if (firstCell) {
					firstCell.style.backgroundColor = oImg.style.backgroundColor;
					firstCell.style.color = oImg.style.color;
				}
			}

			oAscii.cellSpacing = '0';
			oAscii.cellPadding = '0';

			const oStyle = oAscii.style;
			oStyle.whiteSpace = 'pre';
			oStyle.margin = '0px';
			oStyle.padding = '0px';
			oStyle.letterSpacing = fLetterSpacing + 'px';
			oStyle.fontFamily = strFont;
			oStyle.fontSize = fFontSize + 'px';
			oStyle.lineHeight = fLineHeight + 'px';
			oStyle.textAlign = 'left';
			oStyle.textDecoration = 'none';
		}

		const strFont = 'courier new, monospace';

		const oCanvasImg = renderer.domElement;

		const oCanvas = document.createElement('canvas');
		const oCtx = oCanvas.getContext('2d', { willReadFrequently: true });
		if (!oCtx) {
			throw new Error('AsciiEffect: 2D canvas context unavailable');
		}

		const aCharList = charSet
			? charSet.split('')
			: (bColor ? ' CGO08@' : ' .,:;i1tfLCG08@').split('');

		const fFontSize = (2 / fResolution) * iScale;
		const fLineHeight = (2 / fResolution) * iScale;

		let fLetterSpacing = 0;

		if (strResolution === 'low') {
			switch (iScale) {
				case 1:
					fLetterSpacing = -1;
					break;
				case 2:
				case 3:
					fLetterSpacing = -2.1;
					break;
				case 4:
					fLetterSpacing = -3.1;
					break;
				case 5:
					fLetterSpacing = -4.15;
					break;
			}
		}

		if (strResolution === 'medium') {
			switch (iScale) {
				case 1:
					fLetterSpacing = 0;
					break;
				case 2:
					fLetterSpacing = -1;
					break;
				case 3:
					fLetterSpacing = -1.04;
					break;
				case 4:
				case 5:
					fLetterSpacing = -2.1;
					break;
			}
		}

		if (strResolution === 'high') {
			switch (iScale) {
				case 1:
				case 2:
					fLetterSpacing = 0;
					break;
				case 3:
				case 4:
				case 5:
					fLetterSpacing = -1;
					break;
			}
		}

		function asciifyImage(oAscii: HTMLTableElement) {
			oCtx!.clearRect(0, 0, iWidth, iHeight);
			oCtx!.drawImage(oCanvasImg, 0, 0, iWidth, iHeight);
			const oImgData = oCtx!.getImageData(0, 0, iWidth, iHeight).data;

			let strChars = '';

			const maxIdx = aCharList.length - 1;

			for (let y = 0; y < iHeight; y += 2) {
				for (let x = 0; x < iWidth; x++) {
					const iOffset = (y * iWidth + x) * 4;

					const iRed = oImgData[iOffset];
					const iGreen = oImgData[iOffset + 1];
					const iBlue = oImgData[iOffset + 2];
					const iAlpha = oImgData[iOffset + 3];

					let fBrightness = (0.3 * iRed + 0.59 * iGreen + 0.11 * iBlue) / 255;

					if (iAlpha === 0) {
						fBrightness = 1;
					}

					let iCharIdx = Math.round((1 - fBrightness) * maxIdx);

					if (bInvert) {
						iCharIdx = maxIdx - iCharIdx;
					}

					let strThisChar = aCharList[iCharIdx];

					if (strThisChar === undefined || strThisChar === ' ') strThisChar = '&nbsp;';

					if (bColor) {
						strChars +=
							"<span style='" +
							'color:rgb(' +
							iRed +
							',' +
							iGreen +
							',' +
							iBlue +
							');' +
							(bBlock ? 'background-color:rgb(' + iRed + ',' + iGreen + ',' + iBlue + ');' : '') +
							(bAlpha ? 'opacity:' + iAlpha / 255 + ';' : '') +
							"'>" +
							strThisChar +
							'</span>';
					} else {
						strChars += strThisChar;
					}
				}

				strChars += '<br/>';
			}

			oAscii.innerHTML = `<tr><td style="display:block;width:${width}px;height:${height}px;overflow:hidden">${strChars}</td></tr>`;
		}
	}
}
