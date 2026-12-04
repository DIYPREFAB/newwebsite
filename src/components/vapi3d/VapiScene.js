import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

/*
 * VapiScene: a light, low-poly contour map with a glowing dispatch route. Scroll flies the camera along it.
 * Driven by ONE number, scroll progress p in [0, 1]:
 *   0.00 - 0.34  site readiness : first plot beacon rises, survey stakes, footings and ANCHOR BOLTS drop into place
 *   0.34 - 0.68  erection       : second plot, six real PEB members (tapered rafters, columns, Z-purlins) float into a stack
 *   0.68 - 1.00  first dispatch : the truck arrives; a ~1 s burst of SELF-DRILLING BOLTS seats into the crates, which then load onto the truck
 * Procedural only: no photos, no models, no textures.
 */
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const smooth = (x) => x * x * (3 - 2 * x);
const seg = (p, a, b) => smooth(clamp((p - a) / (b - a)));
const lerp = (a, b, t) => a + (b - a) * t;

const C = { ink: 0x0b2236, teal: 0x0fb5a3, tealDeep: 0x0b7f73, steel: 0x7d93a3 };
const MS_T = [0.1, 0.5, 0.9]; // where the three milestones sit along the route

export function createVapiScene(canvas, { lowPower = false, reduce = false } = {}) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: !lowPower, alpha: true, powerPreference: "high-performance" });
  } catch (e) { return null; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, lowPower ? 1.5 : 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 1, 500);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xbfd3dc, 1.5));
  const sun = new THREE.DirectionalLight(0xffffff, 1.6); sun.position.set(-30, 60, 40); scene.add(sun);

  /* ---------- route (x/z first, heights after the terrain is shaped) */
  const flat = new THREE.CatmullRomCurve3([[-58, 36], [-44, 22], [-30, 10], [-12, 2], [4, 8], [18, 6], [30, -4], [40, -16], [52, -30]].map(([x, z]) => new THREE.Vector3(x, 0, z)));
  const msXZ = MS_T.map((t) => flat.getPointAt(t));

  const hBase = (x, z) => 4.2 * Math.sin(x * 0.07 + 1) * Math.cos(z * 0.06) + 2.4 * Math.sin(x * 0.15 + z * 0.11) + 1.3 * Math.sin(z * 0.23 - x * 0.09);
  function height(x, z) {
    let h = hBase(x, z);
    msXZ.forEach((m) => { const d = Math.hypot(x - m.x, z - m.z); h = lerp(h, 0, 1 - smooth(clamp((d - 7) / 11))); });
    // the road corridor is graded flatter too
    let best = 1e9;
    for (let i = 0; i <= 40; i++) { const q = flat.getPointAt(i / 40); best = Math.min(best, Math.hypot(x - q.x, z - q.z)); }
    h = lerp(h * 0.35, h, smooth(clamp((best - 3) / 9)));
    return h;
  }

  /* ---------- terrain */
  const SIZE = 170, SEGS = lowPower ? 110 : 170;
  const geo = new THREE.PlaneGeometry(SIZE, SIZE, SEGS, SEGS); geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) pos.setY(i, height(pos.getX(i), pos.getZ(i)));
  geo.computeVertexNormals();
  const terrain = new THREE.Mesh(geo, new THREE.ShaderMaterial({
    transparent: true,
    uniforms: { uLight: { value: new THREE.Vector3(-0.4, 0.8, 0.5).normalize() }, uCam: { value: new THREE.Vector3() } },
    vertexShader: `varying vec3 vP; varying vec3 vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      varying vec3 vP; varying vec3 vN; uniform vec3 uLight; uniform vec3 uCam;
      float line(float v, float w){ float f = fract(v); float d = min(f, 1.0 - f); return 1.0 - smoothstep(0.0, fwidth(v) * w, d); }
      void main(){
        float h = vP.y;
        vec3 lo = vec3(0.90, 0.95, 0.96), hi = vec3(0.70, 0.84, 0.86);
        vec3 col = mix(lo, hi, clamp((h + 4.0) / 10.0, 0.0, 1.0));
        col *= 0.84 + 0.2 * max(dot(normalize(vN), uLight), 0.0);
        float c = max(line(h * 0.5, 1.2) * 0.55, line(h * 0.1, 1.6));
        col = mix(col, vec3(0.05, 0.50, 0.46), c * 0.55);
        float g = max(line(vP.x / 10.0, 0.9), line(vP.z / 10.0, 0.9));
        col = mix(col, vec3(0.04, 0.2, 0.3), g * 0.07);
        float r = length(vP.xz);
        float a = 1.0 - smoothstep(48.0, 82.0, r);
        gl_FragColor = vec4(col, a);
      }`,
  }));
  scene.add(terrain);

  /* ---------- route on the terrain */
  const pts = [];
  for (let i = 0; i <= 90; i++) { const q = flat.getPointAt(i / 90); pts.push(new THREE.Vector3(q.x, height(q.x, q.z) + 0.55, q.z)); }
  const route = new THREE.CatmullRomCurve3(pts);
  const TUBE = 420, RAD = 6;
  const tubeGeo = new THREE.TubeGeometry(route, TUBE, 0.32, RAD, false);
  const tube = new THREE.Mesh(tubeGeo, new THREE.MeshBasicMaterial({ color: C.teal }));
  scene.add(tube);
  const ghost = new THREE.Line(new THREE.BufferGeometry().setFromPoints(route.getSpacedPoints(200)), new THREE.LineDashedMaterial({ color: C.ink, dashSize: 1.1, gapSize: 1.1, transparent: true, opacity: 0.35 }));
  ghost.computeLineDistances(); scene.add(ghost);
  const idxTotal = tubeGeo.index.count;

  /* ---------- milestones */
  const ms = MS_T.map((t) => {
    const p0 = route.getPointAt(t); const g = new THREE.Group(); g.position.set(p0.x, height(p0.x, p0.z), p0.z);
    const pad = new THREE.Mesh(new THREE.CylinderGeometry(6.2, 6.6, 0.5, 48), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 })); pad.position.y = 0.1; g.add(pad);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(5.6, 0.16, 8, 64), new THREE.MeshBasicMaterial({ color: C.teal })); ring.rotation.x = Math.PI / 2; ring.position.y = 0.42; g.add(ring);
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 15, 8), new THREE.MeshBasicMaterial({ color: C.teal, transparent: true, opacity: 0.55 })); beam.position.y = 7.9; g.add(beam);
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.95), new THREE.MeshStandardMaterial({ color: C.ink, metalness: 0.5, roughness: 0.25 })); gem.position.y = 16; g.add(gem);
    scene.add(g);
    return { g, ring, beam, gem, t, props: new THREE.Group() };
  });
  ms.forEach((m) => m.g.add(m.props));

  /* ---------- tiny builders: every kit is merged into ONE vertex-coloured mesh (cheap, also on phones) */
  const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _one = new THREE.Vector3(1, 1, 1);
  const partM = (geo, color, matrix) => {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    g.deleteAttribute("uv"); g.applyMatrix4(matrix);
    const col = new THREE.Color(color), n = g.attributes.position.count, arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { arr[i * 3] = col.r; arr[i * 3 + 1] = col.g; arr[i * 3 + 2] = col.b; }
    g.setAttribute("color", new THREE.BufferAttribute(arr, 3));
    return g;
  };
  const part = (geo, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => partM(geo, color, _m.compose(_p.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz)), _one));
  const between = (a, b, r, color) => { // thin round bar from a to b
    const d = new THREE.Vector3().subVectors(b, a), len = d.length();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
    return partM(new THREE.CylinderGeometry(r, r, len, 6), color, new THREE.Matrix4().compose(new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5), q, _one));
  };
  const kit = (parts) => mergeGeometries(parts);
  const vcMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.15 });
  const K = { frame: 0x1f58a8, plate: 0x9fb0ba, light: 0xdfe6ea, brace: 0x2b3b47, nut: 0x16303f, rod: 0xe3eaee, washer: 0xaebbc4, concrete: 0xc9d0d4, sheet: 0xf3f7f9 };
  const easeOutBack = (t) => 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2);
  const BAYS = [3, 0, -3]; // footing stations along the future building (z)

  /* ===== 0 · SITE READINESS: survey stakes + outline, concrete footings with ANCHOR BOLTS ===== */
  const stakes = [];
  const OUT = 4.9;
  [[-OUT, -OUT], [OUT, -OUT], [OUT, OUT], [-OUT, OUT]].forEach(([x, z]) => {
    const st = new THREE.Mesh(new THREE.ConeGeometry(0.28, 2.4, 6), new THREE.MeshStandardMaterial({ color: 0xf2a33a, roughness: 0.5 })); st.position.set(x, 1.5, z); st.rotation.x = Math.PI; ms[0].props.add(st); stakes.push(st);
  });
  ms[0].props.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints([[-OUT, -OUT], [OUT, -OUT], [OUT, OUT], [-OUT, OUT]].map(([x, z]) => new THREE.Vector3(x, 0.5, z))), new THREE.LineBasicMaterial({ color: C.ink })));
  const WH = 3.0; // half width of the PEB (columns at x = +-WH)
  const pedGeo = kit([part(new THREE.BoxGeometry(1.5, 0.3, 1.5), K.concrete)]);
  const anchorGeo = kit([ // one anchor bolt: threaded rod, washer, double nut (origin = top of the footing)
    part(new THREE.CylinderGeometry(0.1, 0.1, 1.7, 10), K.rod, 0, 0.85, 0),
    part(new THREE.CylinderGeometry(0.3, 0.3, 0.06, 12), K.washer, 0, 0.55, 0),
    part(new THREE.CylinderGeometry(0.24, 0.24, 0.24, 6), K.nut, 0, 0.7, 0),
    part(new THREE.CylinderGeometry(0.24, 0.24, 0.24, 6), K.nut, 0, 0.95, 0),
  ]);
  const footings = [];
  [-WH, WH].forEach((x) => BAYS.slice().reverse().forEach((z) => {
    const g = new THREE.Group(); g.position.set(x, 0.5, z);
    const ped = new THREE.Mesh(pedGeo, vcMat); g.add(ped);
    const bolts = [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]].map(([dx, dz]) => { const b = new THREE.Mesh(anchorGeo, vcMat); b.position.set(dx, 0.15, dz); g.add(b); return b; });
    ms[0].props.add(g); footings.push({ g, ped, bolts });
  }));

  /* ===== 1 · ERECTION: the six floating bars are real PEB members (tapered I-section rafters, I-section columns, Z-purlins) ===== */
  const BL = 7.5; // member length
  const member = (parts, A, B, dA, dB, fw = 0.34, color = K.frame) => { // tapered I-section: web plate + two flanges
    const d = new THREE.Vector2(B[0] - A[0], B[1] - A[1]).normalize(), n = new THREE.Vector2(-d.y, d.x);
    const p1 = [A[0] + n.x * dA / 2, A[1] + n.y * dA / 2], p2 = [B[0] + n.x * dB / 2, B[1] + n.y * dB / 2], p3 = [B[0] - n.x * dB / 2, B[1] - n.y * dB / 2], p4 = [A[0] - n.x * dA / 2, A[1] - n.y * dA / 2];
    parts.push(part(new THREE.ExtrudeGeometry(new THREE.Shape([p1, p2, p3, p4].map(([x, y]) => new THREE.Vector2(x, y))), { depth: 0.07, bevelEnabled: false }), color, 0, 0, -0.035));
    [[p1, p2], [p4, p3]].forEach(([a, b]) => parts.push(part(new THREE.BoxGeometry(Math.hypot(b[0] - a[0], b[1] - a[1]), 0.07, fw), color, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0, 0, 0, Math.atan2(b[1] - a[1], b[0] - a[0]))));
  };
  const endPlate = (parts, x, d) => { // bolted end plate with a 4-bolt group
    const sg = Math.sign(x);
    parts.push(part(new THREE.BoxGeometry(0.08, d + 0.16, 0.54), K.plate, x, 0, 0));
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([sy, sz]) => parts.push(part(new THREE.CylinderGeometry(0.065, 0.065, 0.09, 6), K.nut, x + sg * 0.07, sy * (d / 2 - 0.02), sz * 0.18, 0, 0, Math.PI / 2)));
  };
  const iBeam = (dA, dB) => { const p = []; member(p, [-BL / 2, 0], [BL / 2, 0], dA, dB, 0.52); endPlate(p, -BL / 2, dA); endPlate(p, BL / 2, dB); return kit(p); };
  const zPurlin = () => { // Z-section with lips and punched bolt holes
    const p = [], d = 0.66, f = 0.28;
    p.push(part(new THREE.BoxGeometry(BL, d, 0.04), K.light, 0, 0, 0));
    p.push(part(new THREE.BoxGeometry(BL, 0.04, f), K.light, 0, d / 2, f / 2));
    p.push(part(new THREE.BoxGeometry(BL, 0.04, f), K.light, 0, -d / 2, -f / 2));
    p.push(part(new THREE.BoxGeometry(BL, 0.13, 0.04), K.light, 0, d / 2 - 0.065, f));
    p.push(part(new THREE.BoxGeometry(BL, 0.13, 0.04), K.light, 0, -d / 2 + 0.065, -f));
    for (let i = 0; i < 6; i++) p.push(part(new THREE.CylinderGeometry(0.075, 0.075, 0.05, 8), K.nut, -BL / 2 + 0.9 + i * 1.14, 0, 0, Math.PI / 2, 0, 0));
    return kit(p);
  };
  const barGeos = [iBeam(0.86, 0.42), zPurlin(), iBeam(0.62, 0.62), zPurlin(), iBeam(0.86, 0.42), zPurlin()]; // rafter, purlin, column, purlin, rafter, purlin
  const beams = barGeos.map((g, i) => {
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.15, emissive: C.teal, emissiveIntensity: 0 });
    const b = new THREE.Mesh(g, mat); b.userData = { i }; ms[1].props.add(b); return b;
  });

  /* ===== 2 · FIRST DISPATCH: crates + SELF-DRILLING BOLTS (a ~1 s burst), then the crates load onto the truck ===== */
  const sdsGeo = kit([ // self-drilling screw (origin = underside of the washer, shaft points down)
    part(new THREE.CylinderGeometry(0.28, 0.28, 0.05, 12), K.nut, 0, 0.025, 0),
    part(new THREE.CylinderGeometry(0.22, 0.22, 0.16, 6), K.rod, 0, 0.13, 0),
    part(new THREE.CylinderGeometry(0.085, 0.085, 0.8, 8), K.washer, 0, -0.4, 0),
    ...[-0.15, -0.3, -0.45, -0.6, -0.75].map((y) => part(new THREE.TorusGeometry(0.095, 0.022, 5, 10), K.rod, 0, y, 0, Math.PI / 2, 0, 0)),
    part(new THREE.ConeGeometry(0.085, 0.24, 8), K.rod, 0, -0.92, 0, Math.PI, 0, 0),
  ]);
  const crates = [];
  [[-2, -1.6], [0.4, -1.6], [-2, 1], [0.4, 1], [-0.8, -0.3]].forEach(([x, z], i) => {
    const h = i === 4 ? 1.6 : 1.1;
    const c = new THREE.Mesh(new THREE.BoxGeometry(1.8, h, 1.8), new THREE.MeshStandardMaterial({ color: i === 4 ? C.teal : 0xffffff, roughness: 0.5 }));
    c.position.set(x, 0.9, z); ms[2].props.add(c);
    c.userData.home = c.position.clone(); c.userData.top = h / 2;
    c.userData.bolts = [[-0.45, -0.35], [0.45, 0.35]].map(([dx, dz]) => { const b = new THREE.Mesh(sdsGeo, vcMat); b.position.set(dx, h / 2, dz); b.visible = false; c.add(b); return b; });
    crates.push(c);
  });

  /* ---------- truck */
  const truck = new THREE.Group();
  const std = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: 0.5, metalness: 0.2, ...o });
  const cab = new THREE.Mesh(new THREE.BoxGeometry(2.6, 2.7, 2.3), std(C.teal, { metalness: 0.4 })); cab.position.set(0, 2.05, 1.15);
  const glass = new THREE.Mesh(new THREE.BoxGeometry(2.62, 0.9, 0.3), std(0x0a1822, { metalness: 0.9, roughness: 0.1 })); glass.position.set(0, 2.7, 0.1);
  const cargo = new THREE.Mesh(new THREE.BoxGeometry(2.55, 2.5, 9.2), std(0xffffff)); cargo.position.set(0, 2.4, 7.9);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.58, 0.35, 9.22), std(C.teal)); stripe.position.set(0, 2.1, 7.9);
  const bed = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.35, 10.6), std(0x23323d)); bed.position.set(0, 0.95, 7.7);
  [cab, glass, cargo, stripe, bed].forEach((m) => truck.add(m));
  const wheels = [];
  [[-1.35, 1.0], [1.35, 1.0], [-1.35, 7.4], [1.35, 7.4], [-1.35, 9.2], [1.35, 9.2]].forEach(([x, z]) => {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.45, 16), std(0x0a0f14, { roughness: 0.9, metalness: 0 })); w.rotation.z = Math.PI / 2; w.position.set(x, 0.62, z); truck.add(w); wheels.push(w);
  });
  truck.scale.setScalar(0.8); truck.position.y = 0; scene.add(truck);

  /* ---------- drifting dust for depth */
  const N = lowPower ? 140 : 320, dpos = new Float32Array(N * 3), dseed = [];
  for (let i = 0; i < N; i++) { dpos.set([(Math.random() - 0.5) * 140, 2 + Math.random() * 30, (Math.random() - 0.5) * 140], i * 3); dseed.push(Math.random() * 6.28); }
  const dgeo = new THREE.BufferGeometry(); dgeo.setAttribute("position", new THREE.BufferAttribute(dpos, 3));
  const dust = new THREE.Points(dgeo, new THREE.PointsMaterial({ color: C.tealDeep, size: 0.5, transparent: true, opacity: 0.45, depthWrite: false }));
  scene.add(dust);

  /* ---------- sizing / camera */
  let W = 1, H = 1, view = { x: 0, y: 0, k: 1 };
  const px = { x: 0, y: 0, tx: 0, ty: 0 };
  function resize(w, h) {
    W = Math.max(1, w); H = Math.max(1, h);
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    const phone = W < 760, tab = W < 1100;
    view = phone ? { x: 0, y: -H * 0.3, k: 1.7 } : tab ? { x: -W * 0.08, y: -H * 0.1, k: 1.2 } : { x: -W * 0.2, y: -H * 0.1, k: 1.0 };
    camera.setViewOffset(W, H, view.x, view.y, W, H);
    camera.updateProjectionMatrix();
  }

  let tClock = 0, look = new THREE.Vector3(), prevU = 0, wheelRot = 0, dispatchT = -1;
  const cargoLocal = new THREE.Vector3();
  const tmp = new THREE.Vector3(), tan = new THREE.Vector3(), wv = new THREE.Vector3();
  function update(p, dt = 0.016) {
    tClock += dt;
    px.x += (px.tx - px.x) * 0.06; px.y += (px.ty - px.y) * 0.06;

    const u = lerp(0.015, 1, seg(p, 0, 1));
    // route draws up to the truck
    tubeGeo.setDrawRange(0, Math.max(6, Math.floor((idxTotal * u) / 6) * 6));
    route.getPointAt(Math.min(u, 0.999), tmp);
    route.getTangentAt(Math.min(u, 0.999), tan);
    truck.position.copy(tmp); truck.position.y -= 0.35;
    truck.lookAt(tmp.x - tan.x, truck.position.y, tmp.z - tan.z);
    wheelRot -= (u - prevU) * 900; prevU = u; wheels.forEach((w) => { w.rotation.x = wheelRot; });

    // milestones come alive as the route reaches them
    ms.forEach((m, i) => {
      const a = seg(u, m.t - 0.18, m.t - 0.02);
      m.g.visible = a > 0.001;
      m.g.scale.setScalar(Math.max(a, 1e-3));
      m.gem.rotation.y = tClock * 1.2; m.gem.position.y = 16 + Math.sin(tClock * 1.6 + i) * 0.5;
      m.ring.material.color.setHex(u >= m.t ? C.teal : C.ink);
      m.ring.scale.setScalar(1 + (u >= m.t ? 0.04 * Math.sin(tClock * 3) : 0));
    });
    /* 1 · site readiness: stakes, then footings, then anchor bolts drop onto the footings */
    stakes.forEach((s, i) => { const k = seg(u, 0.02 + i * 0.015, 0.1 + i * 0.015); s.position.y = lerp(9, 1.2, k); s.visible = k > 0; });
    footings.forEach((f, j) => {
      const kf = seg(u, 0.04 + j * 0.012, 0.09 + j * 0.012);
      f.ped.visible = kf > 0; f.ped.scale.y = Math.max(kf, 1e-3); f.ped.position.y = -0.15 + 0.15 * kf;
      f.bolts.forEach((b, bi) => { const kb = seg(u, 0.07 + (j * 4 + bi) * 0.004, 0.11 + (j * 4 + bi) * 0.004); b.visible = kb > 0; b.position.y = 0.15 + (1 - kb) * 5; b.rotation.y = (1 - kb) * 10; });
    });
    /* 2 · erection: the PEB members float down into a slowly turning stack */
    beams.forEach((b, i) => {
      const k = seg(u, 0.4 + i * 0.02, 0.52 + i * 0.02);
      b.visible = k > 0;
      b.position.set(0, lerp(14, 1.5 + i * 1.0, k), 0);
      b.rotation.y = i * 0.42 + tClock * 0.35;
      b.material.emissiveIntensity = (1 - k) * 0.9;
    });
    /* 3 · dispatch: a one-shot ~1.1 s burst, driven by time (not scroll). It starts when the route reaches 0.90 and is
       re-armed as soon as the user scrolls back just below that point (0.88: a small margin so jitter right at 0.90 does
       not replay it). Re-arming also puts the crates back on the plot, so scrolling back and forward plays it again. */
    if (u < 0.88) dispatchT = -1; else if (u >= 0.9 && dispatchT < 0 && !reduce) dispatchT = 0;
    if (dispatchT >= 0) dispatchT += dt;
    const playing = dispatchT >= 0 && !reduce;
    if (playing) { truck.updateMatrixWorld(true); ms[2].g.updateMatrixWorld(true); cargoLocal.set(0, 3.8, 7.9); truck.localToWorld(cargoLocal); ms[2].props.worldToLocal(cargoLocal); }
    crates.forEach((c, i) => {
      const k = seg(u, 0.78 + i * 0.012, 0.86 + i * 0.012);
      c.visible = k > 0; c.scale.setScalar(Math.max(k, 1e-3)); c.position.copy(c.userData.home);
      c.userData.bolts.forEach((b, bi) => {
        const n = i * 2 + bi, t = reduce ? 1 : clamp((dispatchT - n * 0.03) / 0.26);
        b.visible = reduce ? k > 0.5 : (dispatchT >= 0 && t > 0);
        b.position.y = c.userData.top + (1 - t) * (1 - t) * 4.5; // falls, then bites in and slows
        b.rotation.y = reduce ? 0 : Math.min(Math.max(dispatchT - n * 0.03, 0), 0.26) * 55; // spinning like a drill
      });
      if (playing) {
        const tc = clamp((dispatchT - 0.5 - i * 0.05) / 0.38);
        if (tc > 0) { const e = smooth(tc); c.position.lerpVectors(c.userData.home, cargoLocal, e); c.position.y += Math.sin(Math.PI * tc) * 3; c.scale.setScalar(lerp(1, 0.4, e)); c.visible = tc < 1; }
      }
    });

    dust.rotation.y = tClock * 0.02;
    const dp = dgeo.attributes.position;
    for (let i = 0; i < N; i++) dp.setY(i, 2 + ((dp.getY(i) - 2 + dt * (0.6 + (dseed[i] % 1))) % 30));
    dp.needsUpdate = true;

    // camera flies along the route
    look.lerp(tmp, 0.12);
    const e = smooth(p);
    const az = lerp(-0.75, 0.55, e) + px.x * 0.16;
    const el = lerp(0.72, 0.5, e) + px.y * 0.07;
    const r = 70 * view.k;
    camera.position.set(look.x + r * Math.sin(az) * Math.cos(el), look.y + 4 + r * Math.sin(el), look.z + r * Math.cos(az) * Math.cos(el));
    camera.lookAt(look.x, look.y + 2, look.z);
    terrain.material.uniforms.uCam.value.copy(camera.position);
    renderer.render(scene, camera);
    // screen positions (px, relative to the canvas) of each milestone's beacon, for the HTML step labels
    const pins = ms.map((m) => {
      m.gem.getWorldPosition(wv); wv.y += 1.6;
      wv.project(camera);
      return { x: (wv.x * 0.5 + 0.5) * W, y: (-wv.y * 0.5 + 0.5) * H, a: clamp((m.g.scale.x - 0.35) / 0.65), on: u >= m.t - 0.02 };
    });
    return { frames: Math.round(u * 100), stage: u < 0.3 ? 0 : u < 0.7 ? 1 : 2, pins };
  }

  function dispose() {
    scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => m.dispose()); });
    renderer.dispose(); renderer.forceContextLoss();
  }

  look.copy(route.getPointAt(0.015));
  return { update, resize, dispose, setPointer: (x, y) => { px.tx = x; px.ty = y; } };
}