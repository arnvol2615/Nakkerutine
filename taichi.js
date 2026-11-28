// 3D-test: tai chi «Repulse Monkey» med en enkel treduke-figur.
// Figuren styres av mål for hender, føtter og bekken; armer og ben regnes ut med enkel IK.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const kamera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
const styring = new OrbitControls(kamera, canvas);
styring.target.set(0, 0.95, 0);
styring.enableDamping = true;
styring.minDistance = 1.5;
styring.maxDistance = 8;
styring.maxPolarAngle = Math.PI * 0.49;

scene.add(new THREE.HemisphereLight(0xffffff, 0x8a7a66, 1.3));
const sol = new THREE.DirectionalLight(0xffffff, 1.7);
sol.position.set(2, 4, 3);
sol.castShadow = true;
sol.shadow.mapSize.set(1024, 1024);
Object.assign(sol.shadow.camera, { left: -2, right: 2, top: 2, bottom: -2, near: 0.5, far: 10 });
scene.add(sol);

const gulv = new THREE.Mesh(new THREE.CircleGeometry(4, 48), new THREE.MeshStandardMaterial({ color: 0xd8d4c8, roughness: 1 }));
gulv.rotation.x = -Math.PI / 2;
gulv.receiveShadow = true;
scene.add(gulv);
const rutenett = new THREE.GridHelper(8, 16, 0xbdb8aa, 0xc9c5b8);
rutenett.position.y = 0.002;
scene.add(rutenett);

// ---------- Figur ----------
const tre = new THREE.MeshStandardMaterial({ color: 0xd9b48f, roughness: 0.55 });
const ledd = new THREE.MeshStandardMaterial({ color: 0xb8895f, roughness: 0.6 });
const merk = new THREE.MeshStandardMaterial({ color: 0xd85a30, roughness: 0.5 });
const OPP = new THREE.Vector3(0, 1, 0);

const mesh = (geo, mat) => { const m = new THREE.Mesh(geo, mat); m.castShadow = true; scene.add(m); return m; };
const kapsel = (r, l) => mesh(new THREE.CapsuleGeometry(r, l, 6, 14), tre);
const kule = (r, mat = ledd) => mesh(new THREE.SphereGeometry(r, 18, 12), mat);
function plasser(m, a, b) {
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(OPP, b.clone().sub(a).normalize());
}

const L = { overarm: 0.29, underarm: 0.27, laar: 0.44, legg: 0.43 };
const del = {
  bekken: kule(1, tre), mage: kapsel(0.1, 0.22), bryst: kule(1, tre), nakke: kapsel(0.045, 0.08),
  hode: kule(1, tre), nese: kule(0.022, merk),
};
del.bekken.scale.set(0.16, 0.1, 0.11);
del.bryst.scale.set(0.19, 0.22, 0.12);
del.hode.scale.set(0.1, 0.12, 0.11);
const lem = side => ({
  skulder: kule(0.055), overarm: kapsel(0.048, L.overarm), albue: kule(0.045),
  underarm: kapsel(0.04, L.underarm), haand: kule(0.048, tre),
  hofte: kule(0.07), laar: kapsel(0.068, L.laar), kne: kule(0.06),
  legg: kapsel(0.052, L.legg), fot: mesh(new THREE.BoxGeometry(0.09, 0.06, 0.24), tre), side,
});
const venstre = lem(1), hoyre = lem(-1); // venstre side er +X (figuren ser mot +Z)

// To-ledds IK: rot -> mål, med "pole" som bestemmer hvor albue/kne peker
function ik(rot, maal, l1, l2, pole) {
  const d = maal.clone().sub(rot);
  const len = THREE.MathUtils.clamp(d.length(), Math.abs(l1 - l2) + 1e-3, l1 + l2 - 1e-3);
  const u = d.normalize();
  const a = Math.acos(THREE.MathUtils.clamp((l1 * l1 + len * len - l2 * l2) / (2 * l1 * len), -1, 1));
  const w = pole.clone().sub(u.clone().multiplyScalar(pole.dot(u)));
  if (w.lengthSq() < 1e-6) w.set(0, 0, 1); else w.normalize();
  const midt = rot.clone().add(u.clone().multiplyScalar(Math.cos(a)).add(w.multiplyScalar(Math.sin(a))).multiplyScalar(l1));
  return { midt, ende: rot.clone().add(u.multiplyScalar(len)) };
}
const rotY = (v, a) => v.clone().applyAxisAngle(OPP, a);

// ---------- Bevegelsen ----------
// Én halvdel = ett steg bakover. Koordinater i "stegside"-system: x > 0 er siden til foten som går bakover.
// x speiles med s (+1 venstre fot bakover, -1 høyre fot bakover). z er framover. Hvert steg er 0,35 m.
const STEG = 0.35, HALV = 4.2;
const N = [
  //  u     skyvehånd (bak ved øret -> fram)   trekkehånd (fram -> hofte -> bak og opp)  bekken                 vridning
  { u: 0.0,  push: [-0.22, 1.53, -0.02], pull: [0.12, 1.33, 0.62], bekken: [-0.03, 0.91, 0.06], yaw: -0.35 },
  { u: 0.35, push: [-0.20, 1.47, 0.15],  pull: [0.15, 1.22, 0.33], bekken: [-0.04, 0.91, 0.02], yaw: -0.15 },
  { u: 0.6,  push: [-0.15, 1.38, 0.33],  pull: [0.20, 1.10, 0.05], bekken: [0.0, 0.91, -0.10],  yaw: 0.10 },
  { u: 0.8,  push: [-0.12, 1.35, 0.29],  pull: [0.30, 1.13, -0.35], bekken: [0.02, 0.91, -0.22], yaw: 0.30 },
  { u: 1.0,  push: [-0.12, 1.33, 0.27],  pull: [0.22, 1.53, -0.37], bekken: [0.03, 0.91, -0.29], yaw: 0.35 },
];
const myk = x => { x = THREE.MathUtils.clamp(x, 0, 1); return x * x * (3 - 2 * x); };
// Catmull-Rom gjennom nøkkelpunktene (endene holdes i ro)
function kurve(u, felt) {
  let i = 0; while (i < N.length - 2 && u > N[i + 1].u) i++;
  const t = (u - N[i].u) / (N[i + 1].u - N[i].u);
  const v = k => (Array.isArray(N[k][felt]) ? N[k][felt] : [N[k][felt]]);
  const p0 = v(Math.max(0, i - 1)), p1 = v(i), p2 = v(i + 1), p3 = v(Math.min(N.length - 1, i + 2));
  const ut = p1.map((_, j) => {
    const a = p0[j], b = p1[j], c = p2[j], d = p3[j];
    return 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t);
  });
  return ut.length === 1 ? ut[0] : ut;
}

function stilling(tid) {
  const n = Math.floor(tid / HALV), u = tid / HALV - n;
  const s = n % 2 === 0 ? 1 : -1;
  // Tredemølle: bakken følger den plantede foten, så figuren holder seg midt i bildet
  const forskyv = STEG * (tid / HALV) - STEG * n;
  const V = ([x, y, z]) => new THREE.Vector3(s * x, y, z + forskyv);

  // Steg-foten: løftes, føres bakover og settes ned (u 0.05–0.6), vrir seg utover
  const p = myk((u - 0.05) / 0.55);
  const stegFot = V([0.12 + 0.02 * p, 0.07 + Math.sin(Math.PI * p) * 0.07, 0.35 - 0.7 * p]);
  const stegYaw = s * (0.6 * myk((u - 0.3) / 0.5));
  // Stå-foten: står, og vrir seg rett fram når vekten har gått bakover
  const staFot = V([-0.12, 0.07, 0]);
  const staYaw = s * (-0.6 + 0.6 * myk((u - 0.6) / 0.4));

  return {
    s, u,
    bekken: V(kurve(u, 'bekken')),
    yaw: s * kurve(u, 'yaw'),
    skyv: V(kurve(u, 'push')),
    trekk: V(kurve(u, 'pull')),
    stegFot, stegYaw, staFot, staYaw,
    forskyv: STEG * (tid / HALV),
  };
}

function tegnFigur(st) {
  const { bekken, yaw, s } = st;
  const brystYaw = yaw, bekkenYaw = yaw * 0.5;
  // Hvilken side gjør hva i dette steget
  const stegSide = s > 0 ? venstre : hoyre, staSide = s > 0 ? hoyre : venstre;
  const maal = new Map([
    [stegSide, { fot: st.stegFot, fotYaw: st.stegYaw, haand: st.trekk }],
    [staSide, { fot: st.staFot, fotYaw: st.staYaw, haand: st.skyv }],
  ]);

  del.bekken.position.copy(bekken);
  del.bekken.rotation.set(0, bekkenYaw, 0);
  const bryst = bekken.clone().add(rotY(new THREE.Vector3(0, 0.36, 0), brystYaw));
  del.bryst.position.copy(bryst);
  del.bryst.rotation.set(0, brystYaw, 0);
  plasser(del.mage, bekken.clone().add(new THREE.Vector3(0, 0.05, 0)), bryst);
  const nakkeBunn = bekken.clone().add(new THREE.Vector3(0, 0.55, 0));
  const hode = bekken.clone().add(new THREE.Vector3(0, 0.72, 0));
  plasser(del.nakke, nakkeBunn, hode.clone().add(new THREE.Vector3(0, -0.08, 0)));
  const hodeYaw = brystYaw * 0.5;
  del.hode.position.copy(hode);
  del.hode.rotation.set(0, hodeYaw, 0);
  del.nese.position.copy(hode).add(rotY(new THREE.Vector3(0, -0.01, 0.105), hodeYaw));

  for (const side of [venstre, hoyre]) {
    const m = maal.get(side), x = side.side;
    // Arm
    const skulder = bekken.clone().add(rotY(new THREE.Vector3(0.19 * x, 0.5, 0), brystYaw));
    const albuePole = rotY(new THREE.Vector3(0.55 * x, -1, 0.1), brystYaw);
    const arm = ik(skulder, m.haand, L.overarm, L.underarm, albuePole);
    side.skulder.position.copy(skulder);
    side.albue.position.copy(arm.midt);
    side.haand.position.copy(arm.ende);
    plasser(side.overarm, skulder, arm.midt);
    plasser(side.underarm, arm.midt, arm.ende);
    // Ben
    const hofte = bekken.clone().add(rotY(new THREE.Vector3(0.1 * x, -0.02, 0), bekkenYaw));
    const knePole = rotY(new THREE.Vector3(0, 0, 1), (m.fotYaw + bekkenYaw) / 2);
    const ben = ik(hofte, m.fot, L.laar, L.legg, knePole);
    side.hofte.position.copy(hofte);
    side.kne.position.copy(ben.midt);
    plasser(side.laar, hofte, ben.midt);
    plasser(side.legg, ben.midt, ben.ende);
    side.fot.position.copy(ben.ende).add(rotY(new THREE.Vector3(0, -0.04, 0.06), m.fotYaw));
    side.fot.rotation.set(0, m.fotYaw, 0);
  }
}

// ---------- Kamera, kontroller og løkke ----------
const KAMERA = { skraa: [2.4, 1.6, 2.6], side: [3.4, 1.2, 0.01], forfra: [0, 1.3, 3.6] };
function settKamera(navn) {
  kamera.position.set(...KAMERA[navn]);
  styring.target.set(0, 0.95, 0);
  document.querySelectorAll('[data-kamera]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.kamera === navn)));
}
document.querySelectorAll('[data-kamera]').forEach(b => b.addEventListener('click', () => settKamera(b.dataset.kamera)));
settKamera('skraa');

let fart = 1, pauset = false, tid = 0, forrige = performance.now();
const farter = [1, 0.5, 1.5];
document.getElementById('fart').addEventListener('click', e => {
  fart = farter[(farter.indexOf(fart) + 1) % farter.length];
  e.target.textContent = `Fart ${String(fart).replace('.', ',')}×`;
});
document.getElementById('pause').addEventListener('click', e => {
  pauset = !pauset;
  e.target.textContent = pauset ? 'Fortsett' : 'Pause';
});

const faseTekst = document.getElementById('fase');
function storrelse() {
  const w = canvas.clientWidth, h = canvas.clientHeight;
  if (canvas.width !== Math.round(w * renderer.getPixelRatio()) || canvas.height !== Math.round(h * renderer.getPixelRatio())) {
    renderer.setSize(w, h, false);
    kamera.aspect = w / h;
    kamera.updateProjectionMatrix();
  }
}

function loop(naa) {
  const dt = Math.min(0.1, (naa - forrige) / 1000);
  forrige = naa;
  if (!pauset) tid += dt * fart;
  const st = stilling(tid);
  tegnFigur(st);
  rutenett.position.z = st.forskyv % 0.5;
  const fot = st.s > 0 ? 'Venstre' : 'Høyre';
  faseTekst.textContent = st.u < 0.6 ? `${fot} fot går bakover – hendene bytter plass` : 'Vekten flyttes bakover – hånden skyver fram';
  storrelse();
  styring.update();
  renderer.render(scene, kamera);
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

// For testing
window.__taichi = { settTid: t => { tid = t; }, pause: p => { pauset = p; }, venstre, hoyre, del };
