// Live 3D carbon black aggregate for the About Me section.
// Grows a branched cluster of fused primary particles, rotates it, and regrows a new one.
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';

export function mountAggregate(box) {
  const canvas = document.createElement('canvas');
  let renderer;
  try { renderer = new THREE.WebGLRenderer({canvas, antialias: true, alpha: true}); }
  catch (e) { box.classList.add('nogl'); return; }
  box.prepend(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(36, 1, 0.1, 200);
  cam.position.set(0, 4, 34);

  scene.add(new THREE.HemisphereLight(0xa9bccb, 0x0e0f11, 0.55));
  const key = new THREE.DirectionalLight(0xdbe6ee, 2.2); key.position.set(-12, 14, 18); scene.add(key);
  const rim = new THREE.DirectionalLight(0xff7a2f, 3.2); rim.position.set(14, -6, -16); scene.add(rim);
  const core = new THREE.PointLight(0xff7a2f, 40, 30, 1.6); scene.add(core);

  // Primary particles
  const MAX = 90;
  const geo = new THREE.SphereGeometry(1, 32, 24);
  const mat = new THREE.MeshStandardMaterial({color: 0x23272d, roughness: 0.42, metalness: 0.55});
  const balls = new THREE.InstancedMesh(geo, mat, MAX);
  balls.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const group = new THREE.Group(); group.add(balls); group.position.y = 1.4; scene.add(group);

  // Steel wire halo on each particle
  const wmat = new THREE.MeshBasicMaterial({color: 0xa9bccb, wireframe: true, transparent: true, opacity: 0.09});
  const wires = new THREE.InstancedMesh(new THREE.SphereGeometry(1.04, 12, 8), wmat, MAX);
  group.add(wires);

  // Drifting soot in the background
  const N = 260, pos = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { pos[i*3] = (Math.random()-.5)*70; pos[i*3+1] = (Math.random()-.5)*44; pos[i*3+2] = (Math.random()-.5)*40 - 10; }
  const dustG = new THREE.BufferGeometry(); dustG.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const dust = new THREE.Points(dustG, new THREE.PointsMaterial({color: 0xa9bccb, size: 0.18, transparent: true, opacity: 0.45}));
  scene.add(dust);

  const ctl = new OrbitControls(cam, canvas);
  ctl.enableZoom = false; ctl.enablePan = false; ctl.enableDamping = true;
  ctl.autoRotate = !still; ctl.autoRotateSpeed = 1.1;

  // Grow a branched, chain-like aggregate (high structure, like a tread grade)
  let parts = [], born = [], t0 = 0;
  function grow() {
    const n = 46 + Math.floor(Math.random() * 40);
    const P = [{p: new THREE.Vector3(), r: 1.25}];
    let guard = 0;
    while (P.length < n && guard++ < 6000) {
      const pick = P[P.length - 1 - Math.floor(Math.random() ** 2.2 * P.length)];
      const r = 0.85 + Math.random() * 0.5;
      const dir = new THREE.Vector3().randomDirection();
      const c = pick.p.clone().addScaledVector(dir, (pick.r + r) * 0.8); // fused necks
      if (P.every(q => q === pick || q.p.distanceTo(c) > (q.r + r) * 0.92)) P.push({p: c, r});
    }
    const ctr = P.reduce((a, q) => a.add(q.p), new THREE.Vector3()).divideScalar(P.length);
    P.forEach(q => q.p.sub(ctr));
    const ext = Math.max(...P.map(q => q.p.length() + q.r));
    const s = 11 / ext; P.forEach(q => { q.p.multiplyScalar(s); q.r *= s; });
    parts = P; born = P.map((q, i) => i * (still ? 0 : 0.045)); t0 = performance.now() / 1000;
    balls.count = wires.count = P.length;
  }

  const m = new THREE.Matrix4(), q0 = new THREE.Quaternion(), v = new THREE.Vector3();
  function place(t) {
    for (let i = 0; i < parts.length; i++) {
      const a = Math.min(1, Math.max(0, (t - born[i]) / 0.35));
      const e = a < 1 ? 1 - (1 - a) ** 3 : 1;
      v.setScalar(parts[i].r * e + 1e-4);
      m.compose(parts[i].p, q0, v);
      balls.setMatrixAt(i, m); wires.setMatrixAt(i, m);
    }
    balls.instanceMatrix.needsUpdate = wires.instanceMatrix.needsUpdate = true;
  }

  function resize() {
    const w = box.clientWidth, h = box.clientHeight;
    renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    cam.position.setLength(w < 520 ? 44 : 35);
  }
  new ResizeObserver(resize).observe(box); resize();

  let on = false, raf = 0, last = 0;
  function frame(now) {
    raf = requestAnimationFrame(frame);
    const t = now / 1000, dt = Math.min(0.05, t - (last || t)); last = t;
    place(t - t0);
    if (!still) {
      dust.rotation.y += dt * 0.02;
      core.intensity = 34 + Math.sin(t * 1.7) * 8;
      if (t - t0 > 14) grow();
    }
    ctl.update(); renderer.render(scene, cam);
  }
  new IntersectionObserver(([en]) => {
    if (en.isIntersecting && !on) { on = true; last = 0; raf = requestAnimationFrame(frame); }
    else if (!en.isIntersecting && on) { on = false; cancelAnimationFrame(raf); }
  }).observe(box);

  grow(); place(99); renderer.render(scene, cam);
  const btn = box.querySelector('.regrow');
  if (btn) btn.addEventListener('click', grow);
}
