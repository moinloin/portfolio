uniform vec2 uGrid;
uniform vec2 uResolution;
uniform vec2 uMouse;
uniform sampler2D uCharAtlas;
uniform float uCharCount;
uniform float uTime;

varying vec2 vUv;

float noise(vec2 st) {
    return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
}

float smoothNoise(vec2 st) {
    vec2 i = floor(st);
    vec2 f = fract(st);
    f = f * f * (3.0 - 2.0 * f);

    float a = noise(i);
    float b = noise(i + vec2(1.0, 0.0));
    float c = noise(i + vec2(0.0, 1.0));
    float d = noise(i + vec2(1.0, 1.0));

    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float getPatternBrightness(vec2 uv) {
    vec2 center = vec2(0.5, 0.5);
    vec2 pos = uv - center;

    float dist = length(pos);

    float angle = atan(pos.y, pos.x);
    float waves = sin(dist * 15.0 - uTime * 0.5) * 0.5 + 0.5;
    waves += sin(angle * 8.0 + uTime * 0.3) * 0.3;

    float noiseScale1 = smoothNoise(uv * 3.0 + uTime * 0.1);
    float noiseScale2 = smoothNoise(uv * 7.0 - uTime * 0.15);
    float noiseScale3 = smoothNoise(uv * 12.0 + uTime * 0.08);

    float pattern = 0.0;

    pattern += (1.0 - dist * 1.2) * 0.4;

    pattern += waves * 0.25;

    pattern += noiseScale1 * 0.2;
    pattern += noiseScale2 * 0.1;
    pattern += noiseScale3 * 0.05;

    pattern = clamp(pattern, 0.0, 1.0);

    return pattern;
}

void main() {
    vec2 screenPos = vUv * uResolution;
    vec2 toMouse = screenPos - uMouse;
    float distToMouse = length(toMouse);

    vec2 repelOffset = vec2(0.0);
    float repelRadius = 1800.0;
    if (distToMouse < repelRadius && distToMouse > 0.1) {
        float strength = (repelRadius - distToMouse) / distToMouse;
        strength = min(strength, 2.5);
        vec2 repelDirection = normalize(toMouse);
        repelOffset = -repelDirection * strength * 4.0;
    }

    vec2 displacedUV = vUv + repelOffset / uResolution;

    vec2 gridCoord = floor(displacedUV * uGrid);
    vec2 cellUV = fract(displacedUV * uGrid);

    float brightness = getPatternBrightness(displacedUV);

    float charIndex = floor(brightness * (uCharCount - 1.0));

    vec2 atlasUV = vec2(
        (charIndex + cellUV.x) / uCharCount,
        cellUV.y
    );

    vec4 charColor = texture2D(uCharAtlas, atlasUV);

    gl_FragColor = charColor;
}
