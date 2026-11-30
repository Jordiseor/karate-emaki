// Ayudas de los planos 4-6 de tatami-helado (animador de tramo 4-6). No modifica animacion/.
import { crearEscenario, util as U } from '../../../../animacion/3d/escenario.js';
import { Karateka3D, cargarPoses, mezclar, THREE, MEDIDAS } from '../../../../animacion/3d/karateka3d.js';
import { ponerPose, temblar } from '../../../../animacion/3d/seiza3d.js';
import { overlay } from '../../../../animacion/3d/overlay2d.js';
export { U, mezclar, ponerPose, temblar, overlay, THREE };
export const TINTA = '#1A1A1A', PAPEL = '#F4EFE6';

export function iniciar() {
  const ctx = document.getElementById('c').getContext('2d');
  const esc = crearEscenario({ escala: 0.5, suelo: 'tatami' });
  const P = cargarPoses(['yoi', 'pie-en-el-aire', 'puntillas']);
  const k = new Karateka3D({ cinturon: 'blanco' }); esc.escena.add(k.raiz); k.colocar(0, 0, 0);
  if (esc.escena.fog) { esc.escena.fog.near = 16; esc.escena.fog.far = 60; }
  const escarcha = crearEscarcha(k);
  return { ctx, esc, P, k, U, escarcha };
}

// Cámaras
export const CAM_FRONTAL = { centro: [0, 1.3, 0], distancia: 7, azimut: 0, elevacion: 2, fov: 26 };   // medio frontal (planos 5 y arranque del 6)
export const CAM_PERFIL = { centro: [0, 1.2, 0], distancia: 7.2, azimut: 0, elevacion: 3, fov: 26 };  // plano 4 (rumbo 90)
// Cámara baja de los planos 1 y 6 (BUCLE): desde, hacia, fov
export const CAM_BAJA = { desde: [0.3, 0.2, 2.3], hacia: [0, 0.1, 0], fov: 30 };

// Escarcha: elipsoide aplanado azul pálido bajo cada planta (hijo del tobillo). nivel 0..1
export function crearEscarcha(k) {
  const m = new THREE.MeshStandardMaterial({ color: 0xBCDDF3, roughness: 0.35, emissive: 0x9FC3DE, emissiveIntensity: 0.4, transparent: true, opacity: 0.92 });
  const lista = [];
  for (const l of ['I', 'D']) {
    const g = new THREE.Group();
    const base = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 12), m); base.scale.set(0.058, 0.016, 0.14); base.position.set(0, 0, 0.065); g.add(base);
    for (const [x, z, r] of [[0.02, 0.0, 0.016], [-0.02, 0.12, 0.014], [0.015, 0.16, 0.012], [-0.015, 0.03, 0.012]]) {
      const c = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 6), m); c.scale.set(1, 0.5, 1); c.position.set(x, 0.003, z); g.add(c);
    }
    g.position.y = -MEDIDAS.tobillo - 0.008;
    k.j['tobillo' + l].add(g); lista.push(g);
  }
  return (nivel) => lista.forEach((g) => { g.visible = nivel > 0.02; g.scale.setScalar(Math.max(0.01, nivel)); });
}

// Zapatos (diseño propio: dos volúmenes por zapato)
export function crearZapatos(esc, x, z) {
  const piel = new THREE.MeshStandardMaterial({ color: 0x5A4636, roughness: 0.7 }), suela = new THREE.MeshStandardMaterial({ color: 0x2B2622, roughness: 0.9 });
  const g = new THREE.Group();
  [-0.13, 0.13].forEach((dx, i) => {
    const a = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 12), piel); a.scale.set(0.085, 0.07, 0.2); a.position.set(dx, 0.075, 0);
    const b = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 8), suela); b.scale.set(0.095, 0.03, 0.22); b.position.set(dx, 0.03, 0);
    const h = new THREE.Group(); h.add(a, b); h.rotation.y = i ? -0.12 : 0.12; g.add(h);
  });
  g.position.set(x, 0, z); esc.escena.add(g); return g;
}

// Paso: integral de |cos| (sin deslizamiento de pie). θ en rad
export const F = (th) => { const n = Math.floor((th + Math.PI / 2) / Math.PI); return 2 * n + Math.sin(th - Math.PI * n); };
// Fase del paso para un tramo [ts, ts+nMedios*T]
export const fase = (t, ts, T) => 0.5 * Math.PI + Math.PI * (t - ts) / T;
export const avance = (th, nMedios) => (F(th) - F(0.5 * Math.PI)) / (F(0.5 * Math.PI + nMedios * Math.PI) - F(0.5 * Math.PI));

// Pose de marcha desde una base: piernas ±A°, rodilla `rod` en la que avanza, brazos opuestos `br`
export function marcha(base, th, { A = 20, rod = 25, br = 0, amp = 1 } = {}) {
  const a = A * amp * Math.sin(th), c = Math.cos(th), o = (x) => x || {};
  return { ...base,
    piernaI: { ...o(base.piernaI), adelante: (o(base.piernaI).adelante || 0) + a },
    piernaD: { ...o(base.piernaD), adelante: (o(base.piernaD).adelante || 0) - a },
    rodillaI: (base.rodillaI || 0) + rod * amp * Math.max(0, c),
    rodillaD: (base.rodillaD || 0) + rod * amp * Math.max(0, -c),
    brazoI: { ...o(base.brazoI), adelante: (o(base.brazoI).adelante || 0) - br * amp * Math.sin(th) },
    brazoD: { ...o(base.brazoD), adelante: (o(base.brazoD).adelante || 0) + br * amp * Math.sin(th) } };
}

// Termómetro 2D de tinta (sin cifras ni escala). (x, y) = parte superior del tubo; h = alto del tubo; nivel 0..1
export function termometro(ctx, x, y, h, nivel, alfa = 1) {
  if (alfa <= 0) return;
  const w = 56, r = 58, yb = y + h + r * 0.55;
  ctx.save(); ctx.globalAlpha = alfa; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.strokeStyle = TINTA; ctx.fillStyle = PAPEL;
  ctx.beginPath(); ctx.roundRect(x - w / 2, y, w, h + 30, w / 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(x, yb, r, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = TINTA;
  ctx.beginPath(); ctx.arc(x, yb, r - 14, 0, 7); ctx.fill();
  const top = y + h * (1 - nivel) + 10;
  ctx.fillRect(x - 10, top, 20, yb - top);
  ctx.beginPath(); ctx.arc(x, top, 10, 0, 7); ctx.fill();
  ctx.lineWidth = 6;
  for (let i = 1; i <= 5; i++) { const yy = y + 30 + (h - 50) * i / 6; ctx.beginPath(); ctx.moveTo(x + w / 2 + 16, yy); ctx.lineTo(x + w / 2 + (i % 2 ? 40 : 56), yy); ctx.stroke(); }
  ctx.restore();
}

// Rayitas de «brrr» (tinta) a ambos lados de (cx, cy)
export function brrr(ctx, t, cx, cy, alfa = 1, sep = 230) {
  if (alfa <= 0) return;
  ctx.save(); ctx.globalAlpha = alfa; ctx.strokeStyle = TINTA; ctx.lineWidth = 9; ctx.lineCap = 'round';
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
    const v = Math.sin(t * 38 + i * 2 + (s > 0 ? 1 : 0)) * 5, x = cx + s * (sep + i * 26) + v;
    ctx.beginPath(); ctx.moveTo(x, cy - 90 + i * 70); ctx.lineTo(x + s * 4, cy - 30 + i * 70); ctx.stroke();
  }
  ctx.restore();
}

export function mirarCamara(esc, a, b, f) { // interpola dos cámaras {desde,hacia,fov}
  const l = (p, q) => p.map((v, i) => U.lerp(v, q[i], f));
  esc.mirar(l(a.desde, b.desde), l(a.hacia, b.hacia), U.lerp(a.fov, b.fov, f));
}
// Cámara de órbita → {desde,hacia,fov}
export function desdeOrbita(o) {
  const az = o.azimut * Math.PI / 180, el = o.elevacion * Math.PI / 180;
  return { desde: [o.centro[0] + o.distancia * Math.sin(az) * Math.cos(el), o.centro[1] + o.distancia * Math.sin(el), o.centro[2] + o.distancia * Math.cos(az) * Math.cos(el)], hacia: o.centro, fov: o.fov };
}
