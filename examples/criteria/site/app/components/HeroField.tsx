"use client";

/**
 * HeroField — the hero's living matter.
 * STOLEN CODE (bench code-theft 2026-06-12, library/references/clarasight/code-theft.md):
 * clarasight.com's two-pass dot-matrix system — simulation pass with temporal
 * smoothing + organic noise hover field (verbatim GLSL), dot render pass
 * (verbatim GLSL). Their luma source is a video; ours is procedural FBM shaped
 * toward a bottom "criterion horizon", and the dot color ramps through the
 * Criteria Iridescent so the accent is ANIMATED MATTER (Miguel's amendment).
 * Reduced motion: field renders resolved and still.
 */

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const SIM_FRAG = /* glsl */ `
  varying vec2 vUv;
  uniform sampler2D uPrev;
  uniform float uThreshold;
  uniform float uFeather;
  uniform float uSmoothing;
  uniform float uCanvasAspect;
  uniform vec2 uPointer;
  uniform float uPointerActive;
  uniform float uPointerRadius;
  uniform float uPointerSoftness;
  uniform float uPointerStrength;
  uniform float uTime;
  uniform float uHoverMorphSpeed;
  uniform float uHoverNoiseScale;
  uniform float uHoverNoiseAmount;
  uniform float uStill;

  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453123); }
  float noise(vec2 p){
    vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
    return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x), mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x), f.y);
  }
  float fbm(vec2 p){
    float v=0.0, a=0.5;
    for(int i=0;i<4;i++){ v+=a*noise(p); p*=2.03; a*=0.5; }
    return v;
  }

  /* hoverField — stolen verbatim from clarasight.com simulation shader */
  float hoverField(vec2 uv, vec2 pointer, float canvasAspect, float timeValue) {
    vec2 delta = uv - pointer;
    delta.x *= canvasAspect;

    float t = timeValue * uHoverMorphSpeed;
    float n1 = sin((uv.x * uHoverNoiseScale) + t * 1.7 + sin(uv.y * 17.0 - t * 1.1) * 2.2);
    float n2 = sin((uv.y * (uHoverNoiseScale * 0.82)) - t * 1.35 + sin(uv.x * 21.0 + t * 0.9) * 1.9);
    float n3 = sin(((uv.x + uv.y) * (uHoverNoiseScale * 0.58)) + t * 1.9);
    float n = (n1 * 0.42 + n2 * 0.35 + n3 * 0.23);
    float irregularRadius = uPointerRadius * (1.0 + n * uHoverNoiseAmount);
    float irregularSoftness = uPointerSoftness * (0.9 + (n * 0.5 + 0.5) * 0.8);

    float d = length(delta);
    float base = 1.0 - smoothstep(irregularRadius, irregularRadius + irregularSoftness, d);

    float warp1 = sin((atan(delta.y, delta.x) * 5.0) + t * 1.4) * 0.08;
    float warp2 = sin((delta.x * 28.0) - (delta.y * 19.0) + t * 2.1) * 0.06;
    float warp3 = sin((delta.y * 34.0) + t * 1.6) * 0.05;

    float breakup = clamp(base + warp1 + warp2 + warp3, 0.0, 1.0);
    return breakup;
  }

  void main() {
    float t = uTime * (1.0 - uStill);
    vec2 q = vec2(vUv.x * uCanvasAspect, vUv.y);

    /* swirl: rotate the domain by a slow noise-driven angle so the matter churns */
    float ang = (noise(q * 0.9 + t * 0.11) - 0.5) * 3.0 + t * 0.09;
    vec2 c = q - vec2(uCanvasAspect * 0.5, 0.42);
    q = vec2(c.x * cos(ang * 0.35) - c.y * sin(ang * 0.35),
             c.x * sin(ang * 0.35) + c.y * cos(ang * 0.35)) + vec2(uCanvasAspect * 0.5, 0.42);

    /* double domain-warped fbm, much faster drift (Miguel: "mucho mas randomness y movimiento") */
    vec2 w1 = vec2(fbm(q * 3.1 + t * 0.22), fbm(q * 2.7 - t * 0.18));
    vec2 w2 = vec2(fbm(q * 4.3 - t * 0.16 + w1 * 1.8), fbm(q * 3.7 + t * 0.21 + w1 * 1.6));
    float flow = fbm(q * 2.6 + vec2(t * 0.19, -t * 0.13) + w2 * 1.7);

    /* roaming blobs: three loose clusters orbiting the frame */
    vec2 b1 = vec2(0.5 + 0.34 * sin(t * 0.31), 0.45 + 0.3 * cos(t * 0.26));
    vec2 b2 = vec2(0.5 + 0.4 * cos(t * 0.21 + 2.1), 0.5 + 0.34 * sin(t * 0.29 + 1.3));
    vec2 b3 = vec2(0.5 + 0.3 * sin(t * 0.24 + 4.2), 0.6 + 0.3 * cos(t * 0.34 + 3.0));
    float blobs = 0.0;
    blobs += (1.0 - smoothstep(0.0, 0.3, distance(vUv, b1))) * 0.55;
    blobs += (1.0 - smoothstep(0.0, 0.26, distance(vUv, b2))) * 0.5;
    blobs += (1.0 - smoothstep(0.0, 0.22, distance(vUv, b3))) * 0.45;

    /* per-cell flicker so individual dots wink at random */
    float flick = noise(vUv * 90.0 + t * 2.1) * 0.3;

    /* horizon softened so the lower field keeps headroom for the hover to read */
    float horizon = smoothstep(0.98, 0.06, vUv.y);
    float band = flow * (0.5 + 0.48 * horizon) + blobs * (0.35 + 0.4 * flow) + flick - 0.12;

    float fieldTarget = smoothstep(uThreshold, uThreshold + uFeather, band);
    float hover = hoverField(vUv, uPointer, uCanvasAspect, uTime) * uPointerStrength * uPointerActive;

    /* hover BOTH adds dots in sparse zones and carves brightness in dense ones,
       so the cursor reads everywhere, including the dense bottom */
    float target = max(fieldTarget, hover);
    target = mix(target, 1.0 - fieldTarget * 0.85, hover * fieldTarget * 0.9);
    float prev = texture2D(uPrev, vUv).r;
    float nextValue = mix(prev, target, uSmoothing);
    nextValue = mix(nextValue, fieldTarget, uStill);

    gl_FragColor = vec4(nextValue, nextValue, nextValue, 1.0);
  }
`;

const SIM_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

/* Dot render pass — stolen verbatim from clarasight.com, plus our iridescent ramp */
const DOT_VERT = /* glsl */ `
  varying float vStrength;
  varying vec2 vUv2;
  uniform sampler2D uBrightnessTex;
  uniform float uMinSize;
  uniform float uMaxSize;

  void main() {
    float strength = texture2D(uBrightnessTex, uv).r;
    vStrength = strength;
    vUv2 = uv;
    gl_PointSize = mix(uMinSize, uMaxSize, strength);
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const DOT_FRAG = /* glsl */ `
  varying float vStrength;
  varying vec2 vUv2;
  uniform float uOpacity;
  uniform float uSoftness;
  uniform float uTime;

  /* Criteria Iridescent ramp — direction.md stops, travelling with time */
  vec3 iri(float t){
    vec3 c1 = vec3(0.725, 0.659, 0.925);
    vec3 c2 = vec3(0.561, 0.714, 0.969);
    vec3 c3 = vec3(0.357, 0.525, 0.941);
    vec3 c4 = vec3(0.925, 0.608, 0.776);
    vec3 c5 = vec3(0.957, 0.769, 0.620);
    float s = fract(t) * 4.0;
    vec3 col = mix(c1, c2, clamp(s, 0.0, 1.0));
    col = mix(col, c3, clamp(s - 1.0, 0.0, 1.0));
    col = mix(col, c4, clamp(s - 2.0, 0.0, 1.0));
    col = mix(col, c5, clamp(s - 3.0, 0.0, 1.0));
    return col;
  }

  void main() {
    vec2 p = gl_PointCoord - vec2(0.5);
    float d = length(p);

    float outer = smoothstep(0.5, 0.5 - uSoftness, d);
    float inner = smoothstep(0.14, 0.0, d);

    float alpha = (outer * 0.75 + inner * 0.4) * vStrength * uOpacity;
    if (alpha < 0.008) discard;

    vec3 ink = vec3(0.086, 0.075, 0.063);
    vec3 chroma = iri(vUv2.x * 0.55 + uTime * 0.11 + vStrength * 0.3);
    chroma = mix(chroma, vec3(0.357, 0.525, 0.941), 0.22); /* keep pastels legible on linen */
    vec3 col = mix(ink, chroma, smoothstep(0.22, 0.72, vStrength));

    gl_FragColor = vec4(col, alpha);
  }
`;

/* CONFIG — clarasight's tunables, adapted to our grid */
const CONFIG = {
  minCols: 90,
  maxCols: 300,
  densityReferenceWidth: 1440,
  threshold: 0.34,
  feather: 0.28,
  opacity: 1.0,
  softness: 0.22,
  smoothing: 0.14,
  hoverRadius: 0.14,
  hoverSoftness: 0.14,
  hoverStrength: 1.6,
  hoverMorphSpeed: 0.9,
  hoverNoiseScale: 36.0,
  hoverNoiseAmount: 0.42,
};

function DotMatrix({ reduced }: { reduced: boolean }) {
  const { gl, size } = useThree();
  const pointer = useRef({ x: 0.5, y: 0.5, active: 0 });

  const grid = useMemo(() => {
    const cols = Math.round(
      Math.min(
        CONFIG.maxCols,
        Math.max(CONFIG.minCols, (size.width / CONFIG.densityReferenceWidth) * 138)
      )
    );
    const rows = Math.max(40, Math.round(cols * (size.height / size.width)));
    const count = cols * rows;
    const positions = new Float32Array(count * 3);
    const uvs = new Float32Array(count * 2);
    let i = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const u = cols === 1 ? 0.5 : c / (cols - 1);
        const v = rows === 1 ? 0.5 : r / (rows - 1);
        positions[i * 3] = u * 2 - 1;
        positions[i * 3 + 1] = v * 2 - 1;
        positions[i * 3 + 2] = 0;
        uvs[i * 2] = u;
        uvs[i * 2 + 1] = v;
        i++;
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
    return { cols, rows, geo };
  }, [size.width, size.height]);

  const sim = useMemo(() => {
    const opts: THREE.RenderTargetOptions = {
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      type: THREE.HalfFloatType,
      depthBuffer: false,
      stencilBuffer: false,
    };
    const rtA = new THREE.WebGLRenderTarget(grid.cols, grid.rows, opts);
    const rtB = new THREE.WebGLRenderTarget(grid.cols, grid.rows, opts);
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const material = new THREE.ShaderMaterial({
      vertexShader: SIM_VERT,
      fragmentShader: SIM_FRAG,
      uniforms: {
        uPrev: { value: rtA.texture },
        uThreshold: { value: CONFIG.threshold },
        uFeather: { value: CONFIG.feather },
        uSmoothing: { value: CONFIG.smoothing },
        uCanvasAspect: { value: size.width / size.height },
        uPointer: { value: new THREE.Vector2(0.5, 0.5) },
        uPointerActive: { value: 0 },
        uPointerRadius: { value: CONFIG.hoverRadius },
        uPointerSoftness: { value: CONFIG.hoverSoftness },
        uPointerStrength: { value: CONFIG.hoverStrength },
        uTime: { value: 0 },
        uHoverMorphSpeed: { value: CONFIG.hoverMorphSpeed },
        uHoverNoiseScale: { value: CONFIG.hoverNoiseScale },
        uHoverNoiseAmount: { value: CONFIG.hoverNoiseAmount },
        uStill: { value: reduced ? 1 : 0 },
      },
    });
    scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material));
    return { rtA, rtB, scene, camera, material, flip: false };
  }, [grid.cols, grid.rows, size.width, size.height, reduced]);

  const dotUniforms = useMemo(
    () => ({
      uBrightnessTex: { value: sim.rtA.texture },
      uMinSize: {
        value: 1.0 * Math.min(typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1, 2),
      },
      uMaxSize: {
        value: 5.6 * Math.min(typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1, 2),
      },
      uOpacity: { value: CONFIG.opacity },
      uSoftness: { value: CONFIG.softness },
      uTime: { value: 0 },
    }),
    [sim]
  );

  useEffect(() => {
    const el = gl.domElement;
    function move(e: PointerEvent) {
      const r = el.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
        pointer.current.active = 0;
        return;
      }
      pointer.current.x = (e.clientX - r.left) / r.width;
      pointer.current.y = 1 - (e.clientY - r.top) / r.height;
      pointer.current.active = 1;
    }
    const leave = () => (pointer.current.active = 0);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerleave", leave);
    };
  }, [gl]);

  // warm-up: run the temporal smoothing forward so the field is formed on first paint
  useEffect(() => {
    const u = sim.material.uniforms;
    for (let i = 0; i < 30; i++) {
      const read = sim.flip ? sim.rtB : sim.rtA;
      const write = sim.flip ? sim.rtA : sim.rtB;
      u.uPrev.value = read.texture;
      u.uTime.value = i * 0.016;
      gl.setRenderTarget(write);
      gl.render(sim.scene, sim.camera);
      sim.flip = !sim.flip;
    }
    gl.setRenderTarget(null);
  }, [sim, gl]);

  useEffect(() => {
    const { rtA, rtB } = sim;
    return () => {
      rtA.dispose();
      rtB.dispose();
    };
  }, [sim]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const u = sim.material.uniforms;
    u.uTime.value = t;
    const p = pointer.current;
    (u.uPointer.value as THREE.Vector2).set(p.x, p.y);
    u.uPointerActive.value += (p.active - u.uPointerActive.value) * 0.12;

    const read = sim.flip ? sim.rtB : sim.rtA;
    const write = sim.flip ? sim.rtA : sim.rtB;
    u.uPrev.value = read.texture;
    gl.setRenderTarget(write);
    gl.render(sim.scene, sim.camera);
    gl.setRenderTarget(null);
    sim.flip = !sim.flip;

    dotUniforms.uBrightnessTex.value = write.texture;
    dotUniforms.uTime.value = t;
  });

  return (
    <points geometry={grid.geo} frustumCulled={false}>
      <shaderMaterial
        transparent
        depthWrite={false}
        vertexShader={DOT_VERT}
        fragmentShader={DOT_FRAG}
        uniforms={dotUniforms}
      />
    </points>
  );
}

export default function HeroField({ className }: { className?: string }) {
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <div className={className} aria-hidden="true">
      <Canvas
        dpr={[1, 2]}
        gl={{ antialias: false, alpha: true }}
        frameloop={reduced ? "demand" : "always"}
        style={{ width: "100%", height: "100%" }}
      >
        <DotMatrix reduced={reduced} />
      </Canvas>
    </div>
  );
}
