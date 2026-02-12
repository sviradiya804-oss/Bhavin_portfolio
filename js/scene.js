/**
 * scene.js — Elegant Flowing Lines + Interactive Particles
 *
 * No center object. Instead: flowing gradient curves across the viewport
 * that ripple with mouse, plus spread-out interactive particles.
 */
import * as THREE from 'three';

const canvas = document.getElementById('three-canvas');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 0, 20);

const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const mouseTarget = { x: 0, y: 0 };
const mouse = { x: 0, y: 0 };
let scroll = 0;

/* ============================
   1. FLOWING CURVES
   Elegant sine-based lines that undulate across the screen.
   Mouse shifts the wave amplitude and phase.
   ============================ */
const CURVE_COUNT = 6;
const CURVE_POINTS = 120;
const curves = [];

const curveColors = [
  '#c4977a',  // terracotta
  '#7c9a8e',  // sage
  '#b8a9c9',  // lavender
  '#d4bfa0',  // warm beige
  '#9bb5a8',  // light sage
  '#c8c0b6',  // neutral
];

for (let c = 0; c < CURVE_COUNT; c++) {
  const positions = new Float32Array(CURVE_POINTS * 3);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const mat = new THREE.LineBasicMaterial({
    color: new THREE.Color(curveColors[c]),
    transparent: true,
    opacity: 0.12 + c * 0.02,
    depthWrite: false,
  });

  const line = new THREE.Line(geo, mat);
  scene.add(line);
  curves.push({
    geo,
    line,
    offset: c * 1.8,          // vertical offset
    frequency: 0.15 + c * 0.03,
    amplitude: 1.5 + c * 0.3,
    speed: 0.3 + c * 0.08,
    phase: c * Math.PI * 0.4,
  });
}

/* ============================
   2. SPREAD PARTICLES
   Dots spread across the viewport, gently drifting.
   Mouse proximity causes them to softly push away.
   ============================ */
const P_COUNT = 200;
const pGeo = new THREE.BufferGeometry();
const pPos = new Float32Array(P_COUNT * 3);
const pCol = new Float32Array(P_COUNT * 3);
const pBase = [];
const pVel = [];

const particleColors = [
  new THREE.Color('#c4977a'),
  new THREE.Color('#7c9a8e'),
  new THREE.Color('#b8a9c9'),
  new THREE.Color('#c8c0b6'),
];

for (let i = 0; i < P_COUNT; i++) {
  const x = (Math.random() - 0.5) * 40;
  const y = (Math.random() - 0.5) * 25;
  const z = (Math.random() - 0.5) * 8 - 3;
  pPos[i * 3] = x;
  pPos[i * 3 + 1] = y;
  pPos[i * 3 + 2] = z;
  pBase.push({ x, y, z });
  pVel.push({
    x: (Math.random() - 0.5) * 0.005,
    y: (Math.random() - 0.5) * 0.005,
  });

  const col = particleColors[Math.floor(Math.random() * particleColors.length)];
  pCol[i * 3] = col.r;
  pCol[i * 3 + 1] = col.g;
  pCol[i * 3 + 2] = col.b;
}

pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));

const pMat = new THREE.PointsMaterial({
  size: 2,
  vertexColors: true,
  transparent: true,
  opacity: 0.3,
  depthWrite: false,
  sizeAttenuation: true,
});

const particles = new THREE.Points(pGeo, pMat);
scene.add(particles);

/* ── Events ── */
document.addEventListener('mousemove', (e) => {
  mouseTarget.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouseTarget.y = -(e.clientY / window.innerHeight) * 2 + 1;
  const g = document.getElementById('cursor-glow');
  if (g) { g.style.left = e.clientX + 'px'; g.style.top = e.clientY + 'px'; }
});
window.addEventListener('scroll', () => {
  const st = window.pageYOffset || document.documentElement.scrollTop;
  const dh = document.documentElement.scrollHeight - window.innerHeight;
  scroll = dh > 0 ? st / dh : 0;
  const b = document.getElementById('scroll-progress');
  if (b) b.style.width = (scroll * 100) + '%';
});
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

/* ============================
   RENDER
   ============================ */
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();

  mouse.x += (mouseTarget.x - mouse.x) * 0.05;
  mouse.y += (mouseTarget.y - mouse.y) * 0.05;

  const mx = mouse.x * 20;
  const my = mouse.y * 12;

  /* ── Update flowing curves ── */
  for (let c = 0; c < CURVE_COUNT; c++) {
    const curve = curves[c];
    const posAttr = curve.geo.attributes.position;

    for (let i = 0; i < CURVE_POINTS; i++) {
      const frac = i / (CURVE_POINTS - 1);
      const x = (frac - 0.5) * 42;

      // Layered sine waves + mouse influence
      let y = Math.sin(x * curve.frequency + t * curve.speed + curve.phase) * curve.amplitude;
      y += Math.cos(x * curve.frequency * 0.6 + t * curve.speed * 0.7) * curve.amplitude * 0.4;

      // Mouse influence — waves bend toward cursor
      const distToCursor = Math.abs(x - mx);
      if (distToCursor < 10) {
        const influence = (1 - distToCursor / 10);
        y += influence * influence * my * 1.5;
      }

      // Vertical distribution
      y += curve.offset - (CURVE_COUNT * 1.8) * 0.5;

      // Scroll shift
      y -= scroll * 8;

      posAttr.array[i * 3] = x;
      posAttr.array[i * 3 + 1] = y;
      posAttr.array[i * 3 + 2] = -2 - c * 0.5;
    }
    posAttr.needsUpdate = true;
  }

  /* ── Update particles ── */
  const pAttr = pGeo.attributes.position;
  for (let i = 0; i < P_COUNT; i++) {
    let px = pAttr.array[i * 3];
    let py = pAttr.array[i * 3 + 1];

    // Gentle drift
    px += pVel[i].x;
    py += pVel[i].y;

    // Mouse repulsion — particles gently push away from cursor
    const dx = px - mx;
    const dy = py - my;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 6) {
      const force = (1 - dist / 6) * 0.08;
      px += dx * force;
      py += dy * force;
    }

    // Spring back to base gently
    px += (pBase[i].x - px) * 0.003;
    py += (pBase[i].y - py) * 0.003;

    // Scroll
    py -= scroll * 0.02;

    // Wrap
    if (px > 20) px = -20;
    if (px < -20) px = 20;
    if (py > 13) py = -13;
    if (py < -13) py = 13;

    pAttr.array[i * 3] = px;
    pAttr.array[i * 3 + 1] = py;
  }
  pAttr.needsUpdate = true;

  /* ── Camera ── */
  camera.position.x += (mouse.x * 1 - camera.position.x) * 0.015;
  camera.position.y += (mouse.y * 0.8 - camera.position.y) * 0.015;
  camera.lookAt(0, 0, 0);

  renderer.render(scene, camera);
}

animate();

const allObjects = [];
export { allObjects };
