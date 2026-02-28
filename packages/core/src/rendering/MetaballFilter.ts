import { Filter, GlProgram } from 'pixi.js';

const VERTEX = /* glsl */ `
  in vec2 aPosition;
  out vec2 vTextureCoord;

  uniform vec4 uInputSize;
  uniform vec4 uOutputFrame;
  uniform vec4 uOutputTexture;

  vec4 filterVertexPosition(void) {
    vec2 position = aPosition * uOutputFrame.zw + uOutputFrame.xy;
    position.x = position.x * (2.0 / uOutputTexture.x) - 1.0;
    position.y = position.y * (2.0 * uOutputTexture.z / uOutputTexture.y) - uOutputTexture.z;
    return vec4(position, 0.0, 1.0);
  }

  vec2 filterTextureCoord(void) {
    return aPosition * (uOutputFrame.zw * uInputSize.zw);
  }

  void main(void) {
    gl_Position = filterVertexPosition();
    vTextureCoord = filterTextureCoord();
  }
`;

const FRAGMENT = /* glsl */ `
  in vec2 vTextureCoord;
  out vec4 finalColor;

  uniform sampler2D uTexture;
  uniform float uTime;
  uniform float uWaveHeight;
  uniform float uWaveFreq;
  uniform float uWaveSpeed;
  uniform float uThreshold;
  uniform float uEdgeSmooth;
  uniform float uHighlightStrength;
  uniform float uBeatPulse;
  uniform vec4 uGlassBounds;  // (left, top, right, bottom) in UV space
  uniform float uMeniscusStrength;
  uniform float uMeniscusWidth;

  void main(void) {
    vec2 uv = vTextureCoord;

    // Sample the density field (accumulated particle circles)
    vec4 densitySample = texture(uTexture, uv);
    float density = densitySample.a;
    vec3 liquidColor = densitySample.rgb;

    // Meniscus: boost density near glass walls where liquid exists
    if (uGlassBounds.z > uGlassBounds.x) {
      float distLeft = (uv.x - uGlassBounds.x) / (uGlassBounds.z - uGlassBounds.x);
      float distRight = (uGlassBounds.z - uv.x) / (uGlassBounds.z - uGlassBounds.x);
      float wallDist = min(distLeft, distRight);
      float meniscus = uMeniscusStrength * (1.0 - smoothstep(0.0, uMeniscusWidth, wallDist));
      // Only boost where there's already some liquid nearby
      density += meniscus * step(0.05, density);
    }

    // Surface wave: sine-based UV distortion at the liquid surface boundary
    float waveAmp = uWaveHeight * (1.0 + uBeatPulse * 2.5);
    float waveOffset = sin(uv.x * uWaveFreq * 20.0 + uTime * uWaveSpeed) * waveAmp * 0.003;
    waveOffset += cos(uv.x * uWaveFreq * 13.0 - uTime * uWaveSpeed * 0.7) * waveAmp * 0.002;

    // Apply wave only near the surface (where density transitions)
    float surfaceProximity = smoothstep(0.2, 0.5, density) * (1.0 - smoothstep(0.5, 0.8, density));
    vec2 waveUV = uv + vec2(0.0, waveOffset * surfaceProximity);

    // Re-sample with wave-distorted UVs
    vec4 wavedSample = texture(uTexture, waveUV);
    float wavedDensity = wavedSample.a;
    vec3 wavedColor = wavedSample.rgb;

    // Blend between original and waved based on surface proximity
    float finalDensity = mix(density, wavedDensity, surfaceProximity * 0.6);
    vec3 finalLiquidColor = mix(liquidColor, wavedColor, surfaceProximity * 0.6);

    // Smooth threshold: create clean liquid edge with anti-aliasing
    float liquid = smoothstep(uThreshold - uEdgeSmooth, uThreshold + uEdgeSmooth, finalDensity);

    if (liquid < 0.01) {
      finalColor = vec4(0.0);
      return;
    }

    // Edge detection via density gradient for surface highlight
    float dx = texture(uTexture, uv + vec2(0.003, 0.0)).a - texture(uTexture, uv - vec2(0.003, 0.0)).a;
    float dy = texture(uTexture, uv + vec2(0.0, 0.003)).a - texture(uTexture, uv - vec2(0.0, 0.003)).a;
    float edgeStrength = length(vec2(dx, dy));

    // Top-edge highlight: stronger where gradient points upward
    float topHighlight = max(0.0, -dy) * uHighlightStrength * 3.0;
    topHighlight = smoothstep(0.0, 0.5, topHighlight);

    // Normalize liquid color (density field accumulates alpha-blended particles)
    vec3 baseColor = finalLiquidColor / max(finalDensity, 0.01);
    baseColor = clamp(baseColor, 0.0, 1.0);

    // Vertical gradient: lighter at top, darker at bottom
    float vertGradient = 1.0 - (uv.y - uGlassBounds.y) / max(uGlassBounds.w - uGlassBounds.y, 0.001);
    vertGradient = clamp(vertGradient, 0.0, 1.0);
    baseColor = baseColor * (0.8 + vertGradient * 0.2);

    // Apply highlight at liquid surface
    baseColor = mix(baseColor, vec3(1.0), topHighlight * 0.4);

    // Subtle edge glow
    float edgeGlow = smoothstep(0.3, 0.8, edgeStrength) * 0.15;
    baseColor += vec3(edgeGlow);

    finalColor = vec4(baseColor * liquid, liquid);
  }
`;

/**
 * Custom PixiJS v8 Filter that renders a metaball liquid effect.
 * Replaces the old blur+contrast approach with a GLSL fragment shader
 * that provides smooth isosurface, surface waves, highlights, and meniscus.
 */
export class MetaballFilter extends Filter {
  constructor() {
    const glProgram = GlProgram.from({
      vertex: VERTEX,
      fragment: FRAGMENT,
    });

    super({
      glProgram,
      resources: {
        metaballUniforms: {
          uTime: { value: 0, type: 'f32' },
          uWaveHeight: { value: 1.5, type: 'f32' },
          uWaveFreq: { value: 3.0, type: 'f32' },
          uWaveSpeed: { value: 1.0, type: 'f32' },
          uThreshold: { value: 0.45, type: 'f32' },
          uEdgeSmooth: { value: 0.05, type: 'f32' },
          uHighlightStrength: { value: 0.3, type: 'f32' },
          uBeatPulse: { value: 0, type: 'f32' },
          uGlassBounds: { value: new Float32Array([0, 0, 1, 1]), type: 'vec4<f32>' },
          uMeniscusStrength: { value: 0.15, type: 'f32' },
          uMeniscusWidth: { value: 0.08, type: 'f32' },
        },
      },
    });
  }

  get time(): number {
    return this.resources.metaballUniforms.uniforms.uTime;
  }
  set time(value: number) {
    this.resources.metaballUniforms.uniforms.uTime = value;
  }

  get waveHeight(): number {
    return this.resources.metaballUniforms.uniforms.uWaveHeight;
  }
  set waveHeight(value: number) {
    this.resources.metaballUniforms.uniforms.uWaveHeight = value;
  }

  get waveFreq(): number {
    return this.resources.metaballUniforms.uniforms.uWaveFreq;
  }
  set waveFreq(value: number) {
    this.resources.metaballUniforms.uniforms.uWaveFreq = value;
  }

  get waveSpeed(): number {
    return this.resources.metaballUniforms.uniforms.uWaveSpeed;
  }
  set waveSpeed(value: number) {
    this.resources.metaballUniforms.uniforms.uWaveSpeed = value;
  }

  get beatPulse(): number {
    return this.resources.metaballUniforms.uniforms.uBeatPulse;
  }
  set beatPulse(value: number) {
    this.resources.metaballUniforms.uniforms.uBeatPulse = value;
  }

  get highlightStrength(): number {
    return this.resources.metaballUniforms.uniforms.uHighlightStrength;
  }
  set highlightStrength(value: number) {
    this.resources.metaballUniforms.uniforms.uHighlightStrength = value;
  }

  setGlassBounds(left: number, top: number, right: number, bottom: number): void {
    const bounds = this.resources.metaballUniforms.uniforms.uGlassBounds as Float32Array;
    bounds[0] = left;
    bounds[1] = top;
    bounds[2] = right;
    bounds[3] = bottom;
  }

  get meniscusStrength(): number {
    return this.resources.metaballUniforms.uniforms.uMeniscusStrength;
  }
  set meniscusStrength(value: number) {
    this.resources.metaballUniforms.uniforms.uMeniscusStrength = value;
  }

  get meniscusWidth(): number {
    return this.resources.metaballUniforms.uniforms.uMeniscusWidth;
  }
  set meniscusWidth(value: number) {
    this.resources.metaballUniforms.uniforms.uMeniscusWidth = value;
  }
}
