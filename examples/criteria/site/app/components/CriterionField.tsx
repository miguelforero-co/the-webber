"use client";

/**
 * CriterionField — the protagonist (motion.md).
 * Points scatter in NOISE and resolve into an ordered LATTICE (with connective
 * lines appearing as order forms); a slow wave keeps it alive; the pointer
 * resolves order locally. Technique referenced: Codrops "Dreamy Particle Effect
 * w/ GPGPU", Three.js Journey "Particles Morphing", Maxime Heckel "Particles w/ R3F".
 * Pointer tracked at window level (works under overlaid text). Reduced-motion → static lattice.
 */
import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

function smooth(t: number) {
  return t * t * (3 - 2 * t);
}

function Field({
  reduced,
  progressRef,
}: {
  reduced: boolean;
  progressRef?: React.RefObject<number>;
}) {
  const { viewport, gl } = useThree();
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const pointer = useRef({ x: -9999, y: -9999, active: false });

  // window-level pointer → world coords (works even under overlaid text)
  useEffect(() => {
    const el = gl.domElement;
    function move(e: PointerEvent) {
      const r = el.getBoundingClientRect();
      if (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      ) {
        pointer.current.active = false;
        return;
      }
      const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      const ny = -(((e.clientY - r.top) / r.height) * 2 - 1);
      pointer.current.x = nx * viewport.width * 0.5;
      pointer.current.y = ny * viewport.height * 0.5;
      pointer.current.active = true;
    }
    function leave() {
      pointer.current.active = false;
    }
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerleave", leave);
    };
  }, [gl, viewport.width, viewport.height]);

  const data = useMemo(() => {
    const w = viewport.width;
    const h = viewport.height;
    const cols = Math.min(74, Math.max(30, Math.round(w / 0.9)));
    const rows = Math.min(40, Math.max(16, Math.round(h / 0.9)));
    const count = cols * rows;
    const home = new Float32Array(count * 3);
    const noise = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    const pos = new Float32Array(count * 3);
    const aRes = new Float32Array(count);
    const x0 = -w / 2,
      x1 = w / 2,
      y0 = -h / 2,
      y1 = h / 2;
    let i = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const hx = x0 + (x1 - x0) * (c / (cols - 1));
        const hy = y0 + (y1 - y0) * (r / (rows - 1));
        const ang = Math.random() * Math.PI * 2;
        const rad = 0.6 + Math.random() * 2.6;
        home[i * 3] = hx;
        home[i * 3 + 1] = hy;
        noise[i * 3] = hx + Math.cos(ang) * rad;
        noise[i * 3 + 1] = hy + Math.sin(ang) * rad;
        noise[i * 3 + 2] = (Math.random() - 0.5) * 2;
        seed[i] = Math.random() * Math.PI * 2;
        pos[i * 3] = noise[i * 3];
        pos[i * 3 + 1] = noise[i * 3 + 1];
        i++;
      }
    }
    // lattice line pairs (right + down)
    const idx = (r: number, c: number) => r * cols + c;
    const pairs: number[] = [];
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++) {
        if (c < cols - 1) pairs.push(idx(r, c), idx(r, c + 1));
        if (r < rows - 1) pairs.push(idx(r, c), idx(r + 1, c));
      }
    const segCount = pairs.length / 2;
    const linePos = new Float32Array(segCount * 2 * 3);
    const lineRes = new Float32Array(segCount * 2);

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    pGeo.setAttribute("aRes", new THREE.BufferAttribute(aRes, 1));
    const lGeo = new THREE.BufferGeometry();
    lGeo.setAttribute("position", new THREE.BufferAttribute(linePos, 3));
    lGeo.setAttribute("aRes", new THREE.BufferAttribute(lineRes, 1));

    return { cols, rows, count, home, noise, seed, pGeo, lGeo, pairs, segCount };
  }, [viewport.width, viewport.height]);

  const uniforms = useMemo(
    () => ({
      uSize: { value: 2.3 },
      uDpr: {
        value:
          typeof window !== "undefined"
            ? Math.min(window.devicePixelRatio || 1, 2)
            : 1,
      },
    }),
    []
  );

  useFrame((state) => {
    const pts = pointsRef.current;
    const lns = linesRef.current;
    if (!pts || !lns) return;
    const posAttr = pts.geometry.getAttribute("position") as THREE.BufferAttribute;
    const resAttr = pts.geometry.getAttribute("aRes") as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;
    const resArr = resAttr.array as Float32Array;
    const t = state.clock.elapsedTime;
    const { count, home, noise, seed } = data;

    const p = pointer.current;
    const R = Math.min(viewport.width, viewport.height) * 0.32;
    const R2 = R * R;
    // scroll-driven resolution: order emerges as the chamber scrolls into view
    const drive = reduced ? 1 : progressRef ? Math.min(1, Math.max(0, progressRef.current)) : 1;
    const g = reduced ? 1 : (0.46 + 0.32 * Math.sin(t * 0.32)) * drive;

    for (let i = 0; i < count; i++) {
      const ix = i * 3;
      const hx = home[ix],
        hy = home[ix + 1];
      let res: number;
      if (reduced) res = 1;
      else {
        const xn = hx / viewport.width + 0.5;
        const wave = 0.5 + 0.5 * Math.sin(xn * 3.6 - t * 0.6);
        res = (g * 0.5 + wave * 0.5) * (0.15 + 0.85 * drive);
        if (p.active) {
          const dx = hx - p.x,
            dy = hy - p.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < R2) res += (1 - Math.sqrt(d2) / R) * 1.1;
        }
        res = res < 0 ? 0 : res > 1 ? 1 : res;
      }
      resArr[i] = res;
      const e = smooth(res);
      const s = seed[i];
      const nx = noise[ix] + (reduced ? 0 : Math.cos(s + t * 0.4) * 0.16);
      const ny = noise[ix + 1] + (reduced ? 0 : Math.sin(s * 1.3 + t * 0.34) * 0.16);
      const nz = noise[ix + 2];
      arr[ix] = nx + (hx - nx) * e;
      arr[ix + 1] = ny + (hy - ny) * e;
      arr[ix + 2] = nz + (0 - nz) * e;
    }
    posAttr.needsUpdate = true;
    resAttr.needsUpdate = true;

    // lines follow points; appear as both ends resolve
    const lp = lns.geometry.getAttribute("position") as THREE.BufferAttribute;
    const lr = lns.geometry.getAttribute("aRes") as THREE.BufferAttribute;
    const lpa = lp.array as Float32Array;
    const lra = lr.array as Float32Array;
    const pairs = data.pairs;
    for (let s = 0; s < data.segCount; s++) {
      const a = pairs[s * 2],
        b = pairs[s * 2 + 1];
      const o = s * 6;
      lpa[o] = arr[a * 3];
      lpa[o + 1] = arr[a * 3 + 1];
      lpa[o + 2] = arr[a * 3 + 2];
      lpa[o + 3] = arr[b * 3];
      lpa[o + 4] = arr[b * 3 + 1];
      lpa[o + 5] = arr[b * 3 + 2];
      const m = Math.min(resArr[a], resArr[b]);
      lra[s * 2] = m;
      lra[s * 2 + 1] = m;
    }
    lp.needsUpdate = true;
    lr.needsUpdate = true;
  });

  return (
    <>
      <lineSegments ref={linesRef} geometry={data.lGeo}>
        <shaderMaterial
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          vertexShader={`
            attribute float aRes;
            varying float vRes;
            void main(){ vRes=aRes; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }
          `}
          fragmentShader={`
            varying float vRes;
            void main(){
              float a = smoothstep(0.6, 1.0, vRes) * 0.34;
              if(a < 0.01) discard;
              gl_FragColor = vec4(0.62,0.70,0.92, a);
            }
          `}
        />
      </lineSegments>
      <points ref={pointsRef} geometry={data.pGeo}>
        <shaderMaterial
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          vertexShader={`
            attribute float aRes;
            uniform float uSize; uniform float uDpr;
            varying float vRes;
            void main(){
              vRes=aRes;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0);
              gl_PointSize = uSize * uDpr * (0.5 + aRes * 1.25);
            }
          `}
          fragmentShader={`
            varying float vRes;
            void main(){
              vec2 c = gl_PointCoord - vec2(0.5);
              float d = length(c);
              if(d>0.5) discard;
              float a = smoothstep(0.5,0.08,d) * (0.12 + vRes*0.62);
              vec3 col = mix(vec3(0.28,0.34,0.48), vec3(0.90,0.93,0.99), vRes);
              gl_FragColor = vec4(col, a);
            }
          `}
        />
      </points>
    </>
  );
}

export default function CriterionField({
  className,
  progressRef,
}: {
  className?: string;
  progressRef?: React.RefObject<number>;
}) {
  const reduced =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <div className={className} aria-hidden="true">
      <Canvas
        orthographic
        camera={{ position: [0, 0, 10], zoom: 1 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ width: "100%", height: "100%" }}
      >
        <Field reduced={reduced} progressRef={progressRef} />
      </Canvas>
    </div>
  );
}
