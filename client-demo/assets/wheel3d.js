// Procedural 3D alloy wheel (concept preview). Final build uses Neo's own 3D renders.
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const FINISHES = {
  bm:  { face: [0xf0f0f0, 0.85, 0.28], side: [0x0c0c0d, 0.5, 0.22], lip: [0xe6e6e6, 1, 0.15] },
  sm:  { face: [0xf2f2f2, 0.85, 0.26], side: [0xa7abb1, 0.85, 0.3], lip: [0xe6e6e6, 1, 0.15] },
  cbm: { face: [0xeeeeee, 0.85, 0.28], side: [0x3a0707, 0.6, 0.2], lip: [0xe0e0e0, 1, 0.15] },
  gb:  { face: [0x101012, 0.55, 0.12], side: [0x0b0b0c, 0.55, 0.14], lip: [0x1a1a1c, 0.7, 0.12] },
  hbm: { face: [0xe6e8ec, 0.85, 0.28], side: [0x3a3d43, 0.9, 0.25], lip: [0xdadada, 1, 0.15] }
};

function mat([c, m, r], extra = {}) {
  return new THREE.MeshPhysicalMaterial({ color: c, metalness: m, roughness: r, clearcoat: 0.6, clearcoatRoughness: 0.15, ...extra });
}

function spokeShapes(design) {
  const shapes = [];
  const quad = (a, r0, r1, w0, w1, bend = 0) => {
    const s = new THREE.Shape();
    const p = (r, w) => { const ang = a + w / r; return [Math.sin(ang) * r, Math.cos(ang) * r]; };
    const A = p(r0, -w0), B = p(r0, w0), C = p(r1, w1), D = p(r1, -w1);
    const mid = (r0 + r1) / 2, cb = p(mid, w1 + bend), cd = p(mid, -w1 + bend);
    s.moveTo(...A); s.lineTo(...B); s.quadraticCurveTo(...cb, ...C); s.lineTo(...D); s.quadraticCurveTo(...cd, ...A);
    return s;
  };
  const T = Math.PI * 2;
  if (design === "multi") {               // Surya-style multi-spoke
    for (let i = 0; i < 20; i++) shapes.push(quad((i / 20) * T, 0.5, 1.56, 0.03, 0.06, 0.02));
  } else if (design === "split") {        // 5 split spokes
    for (let i = 0; i < 5; i++) { const a = (i / 5) * T; shapes.push(quad(a - 0.1, 0.5, 1.56, 0.06, 0.1), quad(a + 0.1, 0.5, 1.56, 0.06, 0.1)); }
  } else if (design === "y") {            // Poison-style Y spokes
    for (let i = 0; i < 5; i++) { const a = (i / 5) * T; shapes.push(quad(a, 0.5, 1.0, 0.11, 0.1), quad(a - 0.05, 0.95, 1.56, 0.06, 0.08, -0.14), quad(a + 0.05, 0.95, 1.56, 0.06, 0.08, 0.14)); }
  } else {                                // "twist": Hydra-style curved spokes
    for (let i = 0; i < 10; i++) shapes.push(quad((i / 10) * T, 0.5, 1.56, 0.06, 0.09, 0.32));
  }
  return shapes;
}

function lathe(points, segs = 96) {
  const g = new THREE.LatheGeometry(points.map(([x, y]) => new THREE.Vector2(x, y)), segs);
  g.rotateX(Math.PI / 2);
  return g;
}

function logoTexture() {
  const c = document.createElement("canvas"); c.width = c.height = 256;
  const x = c.getContext("2d");
  x.fillStyle = "#e2231a"; x.beginPath(); x.arc(128, 128, 126, 0, 7); x.fill();
  x.strokeStyle = "#ffffff55"; x.lineWidth = 6; x.beginPath(); x.arc(128, 128, 108, 0, 7); x.stroke();
  x.fillStyle = "#fff"; x.font = "italic 900 150px Arial"; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("N", 128, 136);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function mountWheel(canvas, opts = {}) {
  const o = { design: "multi", finish: "bm", interactive: false, spin: 0.35, x: 0, y: 0, rotY: -0.55, rotX: 0.08, dist: 12, ...opts };
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.035).texture;
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
  camera.position.set(0, 0, o.dist);
  const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(4, 5, 6); scene.add(key);
  const red = new THREE.PointLight(0xff3020, 5, 10); red.position.set(-3.5, -1, 2); scene.add(red);

  const root = new THREE.Group(); scene.add(root);
  const spin = new THREE.Group(); root.add(spin);

  // fixed brake parts
  const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 0.08, 64).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x8b8d92, metalness: 0.9, roughness: 0.45 }));
  disc.position.z = -0.32; root.add(disc);
  const calShape = new THREE.Shape(); calShape.absarc(0, 0, 1.32, Math.PI * 0.62, Math.PI * 0.9, false); calShape.absarc(0, 0, 0.92, Math.PI * 0.9, Math.PI * 0.62, true);
  const caliper = new THREE.Mesh(new THREE.ExtrudeGeometry(calShape, { depth: 0.28, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04, curveSegments: 24 }),
    new THREE.MeshPhysicalMaterial({ color: 0xe2231a, metalness: 0.2, roughness: 0.3, clearcoat: 1 }));
  caliper.position.z = -0.3; root.add(caliper);

  // tyre (fixed shape, spins with wheel)
  const R0 = 1.62, R1 = 2.28, W = 0.56;
  const tyrePts = [[R0, -W], [2.05, -W - 0.02], [2.2, -W + 0.08], [R1, -0.25], [R1, 0.25], [2.2, W - 0.08], [2.05, W + 0.02], [R0, W]];
  const tyre = new THREE.Mesh(lathe(tyrePts, 128), new THREE.MeshStandardMaterial({ color: 0x141414, roughness: 0.82, metalness: 0 }));
  spin.add(tyre);

  let face = new THREE.Group(); spin.add(face);
  function build(design, finish) {
    spin.remove(face); face.traverse(m => m.geometry && m.geometry.dispose());
    face = new THREE.Group(); spin.add(face);
    const F = FINISHES[finish] || FINISHES.bm;
    const faceM = mat(F.face), sideM = mat(F.side), lipM = mat(F.lip);
    const barrel = new THREE.Mesh(lathe([[1.5, -0.5], [1.6, -0.5], [1.6, 0.36], [1.7, 0.42], [1.7, 0.5], [1.56, 0.5], [1.52, 0.4], [1.5, 0.3]]), lipM);
    const inner = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.5, 0.9, 96, 1, true).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x2a2a2d, metalness: 0.8, roughness: 0.5, side: THREE.DoubleSide }));
    inner.position.z = -0.05;
    face.add(barrel, inner);
    const geo = new THREE.ExtrudeGeometry(spokeShapes(design), { depth: 0.14, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.018, bevelSegments: 3, curveSegments: 10 });
    const spokes = new THREE.Mesh(geo, [faceM, sideM]); spokes.position.z = 0.2; face.add(spokes);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.6, 0.26, 64).rotateX(Math.PI / 2), sideM); hub.position.z = 0.27; face.add(hub);
    const hubRing = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.025, 12, 64), faceM); hubRing.position.z = 0.4; face.add(hubRing);
    const capDark = new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.8, roughness: 0.3 });
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.06, 48).rotateX(Math.PI / 2), [capDark, new THREE.MeshStandardMaterial({ map: logoTexture(), metalness: 0.3, roughness: 0.35 }), capDark]);
    cap.position.z = 0.42; face.add(cap);
    for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; const n = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.12, 6).rotateX(Math.PI / 2), faceM); n.position.set(Math.sin(a) * 0.4, Math.cos(a) * 0.4, 0.42); face.add(n); }
  }
  build(o.design, o.finish);

  // CylinderGeometry caps: group 0 side, 1 top, 2 bottom → logo on top (facing +z after rotation is "top" → index 1)
  let controls = null;
  if (o.interactive) { controls = new OrbitControls(camera, canvas); controls.enableZoom = false; controls.enablePan = false; controls.enableDamping = true; controls.rotateSpeed = 0.7; }

  const target = { x: o.x, y: o.y, rotY: o.rotY, rotX: o.rotX, dist: o.dist };
  const cur = { ...target };
  let mx = 0, my = 0;
  if (!o.interactive) addEventListener("mousemove", e => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; });

  function resize() {
    const r = canvas.parentElement.getBoundingClientRect();
    renderer.setSize(r.width, r.height, false);
    camera.aspect = r.width / Math.max(r.height, 1); camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(canvas.parentElement); resize();

  let last = performance.now(), spinSpeed = o.spin, visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(canvas);
  function tick(now) {
    requestAnimationFrame(tick);
    const dt = Math.min((now - last) / 1000, 0.05); last = now;
    if (!visible) return;
    for (const k in target) cur[k] += (target[k] - cur[k]) * Math.min(dt * 3, 1);
    spin.rotation.z -= dt * spinSpeed;
    if (!o.interactive) {
      root.position.set(cur.x, cur.y, 0);
      root.rotation.y = cur.rotY + mx * 0.35; root.rotation.x = cur.rotX + my * 0.2;
      camera.position.z = cur.dist;
    } else controls.update();
    renderer.render(scene, camera);
  }
  requestAnimationFrame(tick);

  return {
    setDesign(d, f) { build(d, f); },
    setView(v) { Object.assign(target, v); },
    setSpin(s) { spinSpeed = s; },
    burst() { spinSpeed = 6; setTimeout(() => spinSpeed = o.spin, 500); }
  };
}
