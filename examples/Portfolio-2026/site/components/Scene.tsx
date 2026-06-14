'use client';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useRef, useMemo } from 'react';
import * as THREE from 'three';

/* The living canvas: a full-bleed flow field that re-tints per mode.
   Ambient (Miguel §6 "siempre algo medio moviéndose"), never a loud hero object. */

const frag = `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform vec2 uPointer;
uniform vec3 uSignal;     // mode color
uniform vec3 uGround;     // tinted ground
uniform float uMix;       // transition mix 0..1

// fbm noise
vec2 hash(vec2 p){ p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))); return -1.0+2.0*fract(sin(p)*43758.5453); }
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p); vec2 u=f*f*(3.0-2.0*f);
  return mix(mix(dot(hash(i+vec2(0,0)),f-vec2(0,0)),dot(hash(i+vec2(1,0)),f-vec2(1,0)),u.x),
             mix(dot(hash(i+vec2(0,1)),f-vec2(0,1)),dot(hash(i+vec2(1,1)),f-vec2(1,1)),u.x),u.y);
}
float fbm(vec2 p){ float v=0.0,a=0.5; for(int i=0;i<5;i++){ v+=a*noise(p); p*=2.0; a*=0.5;} return v; }

void main(){
  vec2 uv = vUv;
  vec2 p = uv*2.4;
  float t = uTime*0.04;
  // pointer warp
  float d = distance(uv, uPointer);
  p += (uv - uPointer) * smoothstep(0.5,0.0,d) * 0.25;
  float f = fbm(p + vec2(t, -t*0.7) + fbm(p*1.5 - t));
  f = smoothstep(-0.6, 0.8, f);
  // mostly the warm ground; the signal only BLOOMS faintly (direction: paper carries 90%)
  vec3 col = mix(uGround, uSignal, f*0.14*uMix + smoothstep(0.42,0.0,d)*0.10*uMix);
  // faint grain
  float g = fract(sin(dot(uv*vec2(1280.0,720.0), vec2(12.9898,78.233)))*43758.5453);
  col += (g-0.5)*0.015;
  gl_FragColor = vec4(col, 1.0);
}
`;
const vert = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position,1.0); }`;

function Field({ signal, ground }: { signal: string; ground: string }) {
  const mat = useRef<THREE.ShaderMaterial>(null!);
  const { size } = useThree();
  const target = useMemo(() => ({ sig: new THREE.Color(signal), gr: new THREE.Color(ground) }), []);
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uSignal: { value: new THREE.Color(signal) },
      uGround: { value: new THREE.Color(ground) },
      uMix: { value: 1 },
    }),
    []
  );

  useFrame((state, dt) => {
    const u = mat.current.uniforms;
    u.uTime.value = state.clock.elapsedTime;
    target.sig.set(signal); target.gr.set(ground);
    (u.uSignal.value as THREE.Color).lerp(target.sig, 0.04);
    (u.uGround.value as THREE.Color).lerp(target.gr, 0.04);
    const px = state.pointer.x * 0.5 + 0.5;
    const py = state.pointer.y * 0.5 + 0.5;
    (u.uPointer.value as THREE.Vector2).lerp(new THREE.Vector2(px, py), 0.06);
  });

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={mat} vertexShader={vert} fragmentShader={frag} uniforms={uniforms} />
    </mesh>
  );
}

export default function Scene({ signal, ground }: { signal: string; ground: string }) {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 0 }}>
      <Canvas
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        dpr={[1, 2]}
        camera={{ position: [0, 0, 1] }}
        style={{ width: '100%', height: '100%' }}
      >
        <Field signal={signal} ground={ground} />
      </Canvas>
    </div>
  );
}
