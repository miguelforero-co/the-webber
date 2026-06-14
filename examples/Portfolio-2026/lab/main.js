import * as THREE from 'three';

/* ------------------------------------------------------------------ *
 *  Forero — Hero Options Lab
 *  One renderer, two signature-object systems (ORB + FIELD),
 *  five themed options spanning Miguel's reference vector.
 *  Everything is live (WebGL + GSAP). No image assets.
 * ------------------------------------------------------------------ */

const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 0, 6);

/* ---------- pointer (with smoothed velocity + drag) ---------- */
const ptr = { x: 0, y: 0, tx: 0, ty: 0, vx: 0, vy: 0, down: false, grab: 0 };
addEventListener('pointermove', (e) => {
  ptr.tx = (e.clientX / innerWidth) * 2 - 1;
  ptr.ty = -((e.clientY / innerHeight) * 2 - 1);
});
addEventListener('pointerdown', () => { ptr.down = true; });
addEventListener('pointerup', () => { ptr.down = false; });
addEventListener('touchmove', (e) => {
  if (!e.touches[0]) return;
  ptr.tx = (e.touches[0].clientX / innerWidth) * 2 - 1;
  ptr.ty = -((e.touches[0].clientY / innerHeight) * 2 - 1);
}, { passive: true });

/* ---------- palettes (traced to Miguel's liked refs + neighbours) ---------- */
const THEMES = {
  goldInk:  { name: '01 — AURA · Gold / Ink',        bg: '#0a0a0b', a: '#E4B504', b: '#9a5b16', text: '#ffffff', accent: '#E4B504', mode: 'dark',  ref: 'Unseen 2025 Wrapped' },
  cream:    { name: '02 — AURA · Cream / Terracotta', bg: '#f1ebe1', a: '#d8643c', b: '#e6a13a', text: '#1b1714', accent: '#bd4a28', mode: 'light', ref: 'Cappen' },
  plum:     { name: '03 — AURA · Deep Plum (iridescent)', bg: '#150c1f', a: '#f25f9c', b: '#6d7cff', text: '#ffffff', accent: '#ff79c6', mode: 'dark', ref: 'authored deep colour' },
  forest:   { name: '04 — AURA · Forest / Lime',     bg: '#0b1812', a: '#54e6a0', b: '#d2e85a', text: '#ffffff', accent: '#7ef0b0', mode: 'dark',  ref: 'authored deep colour' },
  field:    { name: '05 — FIELD · Signal (project index)', bg: '#0c0c0d', a: '#E4B504', b: '#d8643c', text: '#ffffff', accent: '#E4B504', mode: 'dark', ref: 'Phantom-family, made ours' },
};
const ORDER = ['goldInk', 'cream', 'plum', 'forest', 'field'];

/* ================================================================== *
 *  SYSTEM A — the ORB (displaced points icosphere)
 * ================================================================== */
const NOISE = `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0); const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy)); vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz); vec3 l=1.0-g; vec3 i1=min(g.xyz,l.zxy); vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx; vec3 x2=x0-i2+C.yyy; vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857; vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z); vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy; vec4 y=y_*ns.x+ns.yyyy; vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy); vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0; vec4 s1=floor(b1)*2.0+1.0; vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy; vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x); vec3 p1=vec3(a0.zw,h.y); vec3 p2=vec3(a1.xy,h.z); vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0); m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

const orbUniforms = {
  uTime:   { value: 0 },
  uColA:   { value: new THREE.Color(THEMES.goldInk.a) },
  uColB:   { value: new THREE.Color(THEMES.goldInk.b) },
  uPointer:{ value: new THREE.Vector3() },
  uGrab:   { value: 0 },
  uIrid:   { value: 0 },   // iridescence amount (plum)
  uIntro:  { value: 0 },
  uLight:  { value: 0 },   // light-ground mode (cream)
};

const orbGeo = new THREE.IcosahedronGeometry(1.35, 38); // points cloud (~14k)
const orbMat = new THREE.ShaderMaterial({
  uniforms: orbUniforms,
  transparent: true,
  depthWrite: false,
  blending: THREE.AdditiveBlending,
  vertexShader: NOISE + `
    uniform float uTime, uGrab, uIntro;
    uniform vec3 uPointer;
    varying float vDisp; varying float vFres; varying vec3 vN;
    void main(){
      vec3 p = position;
      vec3 n = normalize(position);
      float t = uTime*0.18;
      float d = snoise(n*1.3 + t) * 0.5 + snoise(n*2.7 - t*1.4) * 0.25;
      // pointer ridge: push points near the pointer direction
      float prox = smoothstep(0.4, 1.0, dot(n, normalize(uPointer + vec3(0.0,0.0,1.2))));
      d += prox * (0.35 + uGrab*0.6);
      float amp = mix(0.18, 0.95, uIntro);
      p += n * d * amp;
      vDisp = d;
      vec4 mv = modelViewMatrix * vec4(p,1.0);
      vN = normalize(normalMatrix * n);
      vec3 viewDir = normalize(-mv.xyz);
      vFres = pow(1.0 - max(dot(viewDir, vN),0.0), 2.2);
      gl_Position = projectionMatrix * mv;
      gl_PointSize = (1.1 + d*2.4 + prox*2.2) * (260.0 / -mv.z) * 0.05;
    }`,
  fragmentShader: `
    precision highp float;
    uniform vec3 uColA, uColB; uniform float uIrid, uTime, uLight;
    varying float vDisp; varying float vFres; varying vec3 vN;
    void main(){
      vec2 uv = gl_PointCoord - 0.5;
      float r = dot(uv,uv);
      if(r>0.25) discard;
      float soft = smoothstep(0.25, 0.0, r);
      vec3 col = mix(uColA, uColB, clamp(vDisp*1.3+0.3,0.0,1.0));
      // iridescent shimmer (plum theme)
      vec3 irid = 0.5 + 0.5*cos(vec3(0.0,2.1,4.2) + vDisp*6.0 + uTime*0.4 + vN.x*3.0);
      col = mix(col, irid, uIrid*0.6);
      // light-ground: darken toward ink so points read on cream (normal blending)
      vec3 darkCol = mix(col*0.55, vec3(0.12,0.09,0.07), 0.35);
      col = mix(col + vFres*0.7, darkCol, uLight);
      float aDark = soft * (0.22 + vFres*0.45);
      float aLight = soft * (0.55 + vDisp*0.4);
      gl_FragColor = vec4(col, mix(aDark, aLight, uLight));
    }`,
});
const orb = new THREE.Points(orbGeo, orbMat);
const orbGroup = new THREE.Group();
orbGroup.add(orb);

// faint inner core (a low-poly mesh for body)
const coreMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(THEMES.goldInk.b), transparent:true, opacity:0.03, blending:THREE.AdditiveBlending, depthWrite:false });
const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.0, 3), coreMat);
orbGroup.add(core);
scene.add(orbGroup);

/* ================================================================== *
 *  SYSTEM B — the FIELD (curved grid of project tiles = the index)
 * ================================================================== */
const fieldGroup = new THREE.Group();
fieldGroup.visible = false;
scene.add(fieldGroup);

const PROJECTS = [
  ['Mercado Libre', 'Cross-border trade'],
  ['Catalog', 'Brand Central'],
  ['Dock', 'Voice transcription'],
  ['Liftit', 'Logistics'],
  ['Commure', 'Health'],
  ['Merlin', 'Hiring'],
  ['Studio site', 'E-commerce'],
  ['Lab · 04', 'In progress'],
];
function tileTexture(title, sub, a, b) {
  const s = 512, cv = document.createElement('canvas'); cv.width = cv.height = s;
  const g = cv.getContext('2d');
  const grad = g.createLinearGradient(0, 0, s, s);
  grad.addColorStop(0, a); grad.addColorStop(1, b);
  g.fillStyle = grad; g.fillRect(0, 0, s, s);
  g.fillStyle = 'rgba(0,0,0,0.20)'; g.fillRect(0, 0, s, s);
  g.fillStyle = '#fff'; g.font = '600 38px Inter, sans-serif';
  g.fillText(title, 34, s - 78);
  g.font = '400 24px Inter, sans-serif'; g.fillStyle = 'rgba(255,255,255,0.7)';
  g.fillText(sub, 34, s - 44);
  const tex = new THREE.CanvasTexture(cv); tex.anisotropy = 4; return tex;
}
const TILEPAL = [['#E4B504','#9a5b16'],['#d8643c','#e6a13a'],['#f25f9c','#6d7cff'],['#54e6a0','#1f6f53'],
                 ['#6d7cff','#2a2f6b'],['#e6a13a','#bd4a28'],['#7ef0b0','#1c5e44'],['#ff79c6','#5a2a52']];
const tiles = [];
const cols = 4, rows = 2, gapX = 1.85, gapY = 1.95;
PROJECTS.forEach(([t, sub], i) => {
  const tex = tileTexture(t, sub, ...TILEPAL[i % TILEPAL.length]);
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(1.6, 1.6, 1, 1),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true })
  );
  const cx = (i % cols) - (cols - 1) / 2;
  const cy = (rows - 1) / 2 - Math.floor(i / cols);
  m.userData.home = new THREE.Vector3(cx * gapX, cy * gapY, 0);
  m.position.copy(m.userData.home);
  tiles.push(m); fieldGroup.add(m);
});
fieldGroup.position.z = -0.5;

/* ================================================================== *
 *  THEME + OPTION switching
 * ================================================================== */
let current = 'goldInk';
function applyTheme(key) {
  const th = THEMES[key];
  current = key;
  const isField = key === 'field';
  orbGroup.visible = !isField;
  fieldGroup.visible = isField;

  // background + UI
  gsap.to('body', { backgroundColor: th.bg, duration: 0.8, ease: 'power2.inOut' });
  document.documentElement.style.setProperty('--ink', th.bg);
  document.body.dataset.theme = th.mode;
  const uiEls = document.querySelectorAll('.ui, .meta');
  uiEls.forEach(el => gsap.to(el, { color: th.text, duration: 0.8 }));
  document.querySelectorAll('.accent').forEach(el => gsap.to(el, { color: th.accent, duration: 0.8 }));
  document.getElementById('optname').textContent = th.name;
  document.getElementById('meta').textContent = isField
    ? 'Move the cursor · the field is the index of work'
    : 'Move the cursor · drag to feel it · ' + th.ref;
  renderer.setClearColor(new THREE.Color(th.bg), 1);

  if (!isField) {
    gsap.to(orbUniforms.uColA.value, { r: new THREE.Color(th.a).r, g: new THREE.Color(th.a).g, b: new THREE.Color(th.a).b, duration: 0.8 });
    gsap.to(orbUniforms.uColB.value, { r: new THREE.Color(th.b).r, g: new THREE.Color(th.b).g, b: new THREE.Color(th.b).b, duration: 0.8 });
    coreMat.color.set(th.b);
    const lit = th.mode === 'light' ? 1 : 0;
    orbMat.blending = lit ? THREE.NormalBlending : THREE.AdditiveBlending;
    orbMat.needsUpdate = true;
    coreMat.visible = !lit;
    gsap.to(orbUniforms.uLight, { value: lit, duration: 0.8 });
    gsap.to(orbUniforms.uIrid, { value: key === 'plum' ? 1 : 0, duration: 0.8 });
    // re-run the intro breath
    orbUniforms.uIntro.value = 0;
    gsap.to(orbUniforms.uIntro, { value: 1, duration: 1.6, ease: 'power3.out' });
    gsap.fromTo(orbGroup.scale, { x: 0.6, y: 0.6, z: 0.6 }, { x: 1, y: 1, z: 1, duration: 1.6, ease: 'power3.out' });
  } else {
    tiles.forEach((m, i) => {
      gsap.fromTo(m.scale, { x: 0, y: 0, z: 0 }, { x: 1, y: 1, z: 1, duration: 0.9, delay: i * 0.05, ease: 'back.out(1.6)' });
    });
  }
  // active button
  document.querySelectorAll('.switch button').forEach(b => b.classList.toggle('on', b.dataset.k === key));
  // deep link
  history.replaceState(null, '', '#' + (ORDER.indexOf(key) + 1));
}

/* build switcher */
const sw = document.getElementById('switch');
ORDER.forEach((k, i) => {
  const b = document.createElement('button');
  b.dataset.k = k; b.textContent = String(i + 1).padStart(2, '0');
  b.title = THEMES[k].name;
  b.onclick = () => applyTheme(k);
  sw.appendChild(b);
});

/* ================================================================== *
 *  render loop
 * ================================================================== */
const clock = new THREE.Clock();
function tick() {
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;

  // smooth pointer
  ptr.vx = ptr.tx - ptr.x; ptr.vy = ptr.ty - ptr.y;
  ptr.x += ptr.vx * 0.08; ptr.y += ptr.vy * 0.08;
  ptr.grab += ((ptr.down ? 1 : 0) - ptr.grab) * 0.1;

  if (orbGroup.visible) {
    orbUniforms.uTime.value = t;
    orbUniforms.uPointer.value.set(ptr.x * 2.2, ptr.y * 2.2, 1.2);
    orbUniforms.uGrab.value = ptr.grab;
    orbGroup.rotation.y += dt * 0.10 + ptr.vx * 0.5;
    orbGroup.rotation.x += -ptr.vy * 0.4 - orbGroup.rotation.x * 0.03;
    orbGroup.position.x += ((1.75 + ptr.x * 0.45) - orbGroup.position.x) * 0.05;
    orbGroup.position.y += ((ptr.y * 0.3) - orbGroup.position.y) * 0.05;
  }

  if (fieldGroup.visible) {
    // parallax whole field + per-tile depth toward pointer
    fieldGroup.rotation.y += (ptr.x * 0.25 - fieldGroup.rotation.y) * 0.05;
    fieldGroup.rotation.x += (-ptr.y * 0.18 - fieldGroup.rotation.x) * 0.05;
    const pw = new THREE.Vector3(ptr.x * 4.2, ptr.y * 2.6, 0);
    tiles.forEach((m) => {
      const d = m.userData.home.distanceTo(pw);
      const near = Math.max(0, 1 - d / 2.2);
      const targetZ = near * 0.9;
      m.position.z += (targetZ - m.position.z) * 0.12;
      const s = 1 + near * 0.18;
      m.scale.x += (s - m.scale.x) * 0.12;
      m.scale.y += (s - m.scale.y) * 0.12;
      m.material.opacity += ((0.62 + near * 0.38) - m.material.opacity) * 0.12;
    });
  }

  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}

/* ---------- boot ---------- */
addEventListener('resize', () => {
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
});
const startIdx = Math.max(0, (parseInt(location.hash.replace('#', '')) || 1) - 1);
applyTheme(ORDER[startIdx] || 'goldInk');
tick();
setTimeout(() => document.getElementById('loading').classList.add('done'), 600);
// hero text intro
gsap.from('.hero > *', { y: 24, opacity: 0, duration: 1, stagger: 0.12, delay: 0.5, ease: 'power3.out' });
gsap.from('.row.footrow > *', { opacity: 0, duration: 1, delay: 1.1 });
