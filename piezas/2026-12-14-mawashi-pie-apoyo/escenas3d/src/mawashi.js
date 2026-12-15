// Ayudas comunes de «mawashi-geri: el pie de apoyo» (jefe de animación). Los tramos IMPORTAN de aquí; lo que falte, lo definen en su plano y lo apuntan en plan.md.
// Orientación cenital: karateka con rumbo 180 mira hacia ARRIBA de la pantalla; su derecha (pierna que patea) = derecha de pantalla.
import { crearEscenario, util as U } from '../../../../animacion/3d/escenario.js';
import { Karateka3D, cargarPoses, mezclar, THREE, POSE_NEUTRA } from '../../../../animacion/3d/karateka3d.js';
import { overlay } from '../../../../animacion/3d/overlay2d.js';
export { U, mezclar, overlay, THREE };
export const TINTA = '#1A1A1A', PAPEL = '#F4EFE6', ROJO = '#C8102E', GRIS = '#8A847A';
const D2R = Math.PI / 180;

// ---- Escena: dos karatekas (NARANJA = BIEN, BLANCO = MAL), tarima ya en el escenario ----
// x de cada uno (m) y rumbo. Por defecto naranja a la izquierda y blanco a la derecha (planos 1-3); en 4-8 se intercambian (MAL izq., BIEN dcha.).
export function iniciar({ escala = 0.5 } = {}) {
  const ctx = document.getElementById('c').getContext('2d');
  const esc = crearEscenario({ escala });
  if (esc.escena.fog) { esc.escena.fog.near = 40; esc.escena.fog.far = 120; }
  const P = cargarPoses(['kamae', 'mawashi-geri-prep', 'mawashi-geri-chudan']); P.neutra = POSE_NEUTRA;
  const naranja = new Karateka3D({ cinturon: 'naranja' }), blanco = new Karateka3D({ cinturon: 'blanco' });
  for (const k of [naranja, blanco]) { esc.escena.add(k.raiz); k.cara({}); }
  return { ctx, esc, P, naranja, blanco, bien: naranja, mal: blanco };
}
export const X = { izq: -0.62, dcha: 0.62 };           // columnas en cenital (m)
export const RUMBO_ARRIBA = 180;

// ---- Cámaras (esc.orbita) ----
export const CAM = {
  cenital:  { centro: [0, 0.2, -0.15], distancia: 9.5, azimut: 0, elevacion: 64, fov: 26 },   // dos karatekas + patada; pies visibles
  cenitalUno: { centro: [0.3, 0.2, -0.2], distancia: 7.2, azimut: 0, elevacion: 64, fov: 26 }, // lado BIEN o MAL en grande (x=±0.62 -> centro x ±0.62)
  baja:     { centro: [0.3, 0.6, -0.3], distancia: 8.5, azimut: 0, elevacion: 38, fov: 26 },   // plano 3: cenital que baja
  cerca:    { centro: [0, 0.78, 0], distancia: 6.8, azimut: 0, elevacion: 3, fov: 26 },        // planos 9-10, frontal (rumbo 0)
};
export function camara(esc, a, b = a, f = 0) {
  const g = (n) => Array.isArray(a[n]) ? a[n].map((v, i) => U.lerp(v, b[n][i], f)) : U.lerp(a[n], b[n], f);
  esc.orbita({ centro: g('centro'), distancia: g('distancia'), azimut: g('azimut'), elevacion: g('elevacion'), fov: g('fov') });
}

// ---- Pose de la patada: u (0 kamae, .5 prep, 1 chudan); h = giro de cadera 0..1; p = giro del pie de apoyo 0..1 ----
// Sin grados en pantalla: GIRO_PIE es interno. Con h=p=u: patada fluida (BIEN). p=0 (pie clavado) con h frenada: error.
export const GIRO_PIE = 75;   // grados internos del tobillo de apoyo (izq.); sentido de la punta hacia fuera de la pierna que patea
export function patada(P, u, { h = u, p = u, frenoCadera = 1 } = {}) {
  const base = u < 0.5 ? mezclar(P.kamae, P['mawashi-geri-prep'], u * 2) : mezclar(P['mawashi-geri-prep'], P['mawashi-geri-chudan'], (u - 0.5) * 2);
  const o = JSON.parse(JSON.stringify(base));
  const c0 = P.kamae.cadera.giro || 0, c1 = P['mawashi-geri-chudan'].cadera.giro || 0;
  o.cadera = { ...(o.cadera || {}), giro: U.lerp(c0, c1, U.clamp(h, 0, 1) * frenoCadera) };
  o.tobilloI = { ...(o.tobilloI || {}), gira: (o.tobilloI?.gira || 0) + GIRO_PIE * U.clamp(p, 0, 1) };
  return o;
}
// Poner a un karateka: x, z del pie de apoyo (tobilloI) fijo mediante ancla; rumbo grados.
export function poner(k, pose, x, z, rumbo = RUMBO_ARRIBA) {
  k.colocar(0, 0, rumbo);
  k.aplicarPose(pose, { ancla: { pie: 'I', x, z } });
}

// ---- Marcas 3D en el suelo (huellas, círculo del pie de apoyo, saco) ----
const mat = (c, o = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: o < 1, opacity: o, depthWrite: false });
// Huella plana de un pie (planta de 0,243 m): dos elipses. Devuelve grupo; .position/.rotation.y del grupo la sitúan.
export function huella(esc, { color = TINTA, alfa = 0.35, pies = 1 } = {}) {
  const g = new THREE.Group();
  const el = (rx, rz, z) => { const m = new THREE.Mesh(new THREE.CircleGeometry(1, 28), mat(color, alfa)); m.rotation.x = -Math.PI / 2; m.scale.set(rx, rz, 1); m.position.set(0, 0.012, z); g.add(m); };
  el(0.045, 0.075, 0.07); el(0.036, 0.05, -0.065);
  esc.escena.add(g); g.visible = false; return g;
}
// Anillo rojo plano bajo el pie de apoyo: p = 0..1 aparición; latido(t) escala 1..1,15.
export function anillo(esc, { color = ROJO, r = 0.22 } = {}) {
  const m = new THREE.Mesh(new THREE.RingGeometry(r * 0.78, r, 48), mat(color, 0.95)); m.rotation.x = -Math.PI / 2; m.position.y = 0.02;
  esc.escena.add(m); m.visible = false; return m;
}
export const latido = (t, T = 0.8) => 1 + 0.12 * (0.5 + 0.5 * Math.sin((t / T) * 2 * Math.PI));
// Coloca anillo/huella bajo el tobillo de apoyo (tobilloI) del karateka k.
export function bajoApoyo(obj, k, { alfa = 1, escala = 1, giro = 0 } = {}) {
  const q = k.punto('tobilloI'); obj.position.set(q.x, obj.position.y, q.z); obj.scale.setScalar(escala); obj.rotation.y = giro * D2R; obj.visible = alfa > 0;
}
// Saco de golpeo colgado (cilindro tono madera, banda roja = objetivo). pos: [x, z]; altura del centro 1.0 m.
export function saco(esc, { x = 0, z = -0.8, r = 0.17, color = '#6B4F3A' } = {}) {
  const g = new THREE.Group();
  const cuerpo = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 1.1, 24), new THREE.MeshStandardMaterial({ color, roughness: 0.85 })); cuerpo.position.y = 1.0; g.add(cuerpo);
  const banda = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.03, r * 1.03, 0.14, 24), new THREE.MeshStandardMaterial({ color: ROJO, roughness: 0.7 })); banda.position.y = 1.0; g.add(banda);
  const cuerda = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.0, 6), mat(TINTA)); cuerda.position.y = 2.1; g.add(cuerda);
  g.position.set(x, 0, z); esc.escena.add(g); return g;
}

// ---- 2D: marcas proyectadas ----
export function pto(esc, k, nombre, y = null) { const p = k.punto(nombre); return esc.proyectar(new THREE.Vector3(p.x, y === null ? p.y : y, p.z)); }
export function flecha2D(ctx, x0, y0, x1, y1, { grosor = 14, color = ROJO, alfa = 1, prog = 1 } = {}) {
  if (prog <= 0) return;
  const x = U.lerp(x0, x1, prog), y = U.lerp(y0, y1, prog), a = Math.atan2(y - y0, x - x0), s = grosor * 2.6;
  ctx.save(); ctx.globalAlpha = alfa; ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = grosor; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x - Math.cos(a) * s * 0.6, y - Math.sin(a) * s * 0.6); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a + 2.6) * s, y + Math.sin(a + 2.6) * s); ctx.lineTo(x + Math.cos(a - 2.6) * s, y + Math.sin(a - 2.6) * s); ctx.closePath(); ctx.fill(); ctx.restore();
}
// Flecha curva (giro) alrededor de (x,y), radio r, de a0 a a1 (rad, 0 = derecha, sentido horario en pantalla si a1>a0). prog 0..1. Sin cifras.
export function flechaGiro(ctx, x, y, r, a0, a1, prog = 1, { grosor = 16, color = ROJO, alfa = 1 } = {}) {
  if (prog <= 0) return; const a = U.lerp(a0, a1, prog), s = grosor * 2.4, sg = Math.sign(a1 - a0);
  ctx.save(); ctx.globalAlpha = alfa; ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = grosor; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(x, y, r, a0, a, sg < 0); ctx.stroke();
  const px = x + r * Math.cos(a), py = y + r * Math.sin(a), t = a + sg * Math.PI / 2;
  ctx.beginPath(); ctx.moveTo(px + Math.cos(t) * s, py + Math.sin(t) * s);
  ctx.lineTo(px + Math.cos(t + 2.2) * s, py + Math.sin(t + 2.2) * s); ctx.lineTo(px + Math.cos(t - 2.2) * s, py + Math.sin(t - 2.2) * s); ctx.closePath(); ctx.fill(); ctx.restore();
}
// Flecha rota: dos mitades separadas con un hueco (el freno de la cadera). corte 0..1.
export function flechaRota(ctx, x0, y0, x1, y1, corte = 1, { grosor = 16, alfa = 1 } = {}) {
  const mx = U.lerp(x0, x1, 0.5), my = U.lerp(y0, y1, 0.5), g = 0.08 * corte, dx = x1 - x0, dy = y1 - y0;
  flecha2D(ctx, x0, y0, mx - dx * g, my - dy * g, { grosor, alfa });
  ctx.save(); ctx.globalAlpha = alfa; ctx.strokeStyle = ROJO; ctx.lineWidth = grosor; ctx.lineCap = 'round'; ctx.setLineDash([1, grosor * 1.6]);
  ctx.beginPath(); ctx.moveTo(mx + dx * g, my + dy * g); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore();
}
// Círculo rojo plano en 2D (alternativa al anillo 3D): latido.
export function circuloLatido(ctx, x, y, t, { r = 90, alfa = 1 } = {}) {
  ctx.save(); ctx.globalAlpha = alfa; ctx.strokeStyle = ROJO; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(x, y, r * latido(t), 0, 7); ctx.stroke(); ctx.restore();
}
// Rótulo MAL | BIEN con icono (aspa/visto) y divisoria vertical en x=540. p = aparición 0..1. y: línea de base de los rótulos (≥ 250 + 70).
export function malBien(ctx, p = 1, { y = 360, divisoria = true } = {}) {
  if (p <= 0) return; ctx.save(); ctx.globalAlpha = Math.min(1, p * 2);
  if (divisoria) { ctx.strokeStyle = TINTA; ctx.lineWidth = 8; ctx.setLineDash([30, 22]); ctx.beginPath(); ctx.moveTo(540, y + 30); ctx.lineTo(540, 1570); ctx.stroke(); ctx.setLineDash([]); }
  const caja = (cx, txt, ok) => {
    ctx.fillStyle = 'rgba(244,239,230,0.95)'; ctx.fillRect(cx - 220, y - 85, 440, 120); ctx.strokeStyle = TINTA; ctx.lineWidth = 8; ctx.strokeRect(cx - 220, y - 85, 440, 120);
    ctx.fillStyle = TINTA; ctx.font = '800 84px Arial, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(txt, cx + 40, y + 5);
    ctx.strokeStyle = ROJO; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); const ix = cx - 140, iy = y - 25;
    if (ok) { ctx.moveTo(ix - 28, iy + 2); ctx.lineTo(ix - 6, iy + 26); ctx.lineTo(ix + 32, iy - 26); } else { ctx.moveTo(ix - 26, iy - 26); ctx.lineTo(ix + 26, iy + 26); ctx.moveTo(ix + 26, iy - 26); ctx.lineTo(ix - 26, iy + 26); }
    ctx.stroke(); };
  caja(300, 'MAL', false); caja(780, 'BIEN', true); ctx.restore();
}
// Cartel pequeño (≥48 px) con fondo papel, centrado en x, línea de base y.
export function cartel(ctx, texto, { x = 540, y = 1480, size = 56, alfa = 1, w = null } = {}) {
  ctx.save(); ctx.globalAlpha = alfa; ctx.font = `700 ${size}px Arial, sans-serif`; const ww = w || ctx.measureText(texto).width + 60;
  ctx.fillStyle = 'rgba(244,239,230,0.95)'; ctx.fillRect(x - ww / 2, y - size - 12, ww, size + 40); ctx.strokeStyle = TINTA; ctx.lineWidth = 6; ctx.strokeRect(x - ww / 2, y - size - 12, ww, size + 40);
  ctx.fillStyle = TINTA; ctx.textAlign = 'center'; ctx.fillText(texto, x, y + 4); ctx.restore();
}
export function tarjeta(ctx, t, lineas, o = {}) { overlay.tarjeta(ctx, t, { lineas: [].concat(lineas), t0: -1, t1: 99, size: 84, y: 290, ...o }); }

// ---- Escena 9: calentamiento (rodilla SIEMPRE flexionada) ----
// Pose de calentar: u = fase 0..1 (un círculo de cadera completo), flex = flexión suave de rodilla 0..1 (0,3-1). Pies bajo los hombros, rodillas dobladas.
export function calentar(P, u, flex = 0.6) {
  const o = JSON.parse(JSON.stringify(P.neutra)), a = u * 2 * Math.PI, fl = 22 + 16 * flex;
  o.rodillaI = fl; o.rodillaD = fl; o.piernaI = { ...(o.piernaI || {}), adelante: fl * 0.5, abre: 8 }; o.piernaD = { ...(o.piernaD || {}), adelante: fl * 0.5, abre: 8 };
  o.tobilloI = { flex: -fl * 0.5 }; o.tobilloD = { flex: -fl * 0.5 };
  o.cadera = { giro: 14 * Math.sin(a), ladeo: 7 * Math.cos(a), inclina: 5 * Math.sin(a + 1.57) };
  o.tronco = { giro: -8 * Math.sin(a), ladeo: -4 * Math.cos(a) };
  o.manoI = 0; o.manoD = 0; o.brazoI = { adelante: 30, abre: 22 }; o.brazoD = { adelante: 30, abre: 22 }; o.codoI = 70; o.codoD = 70;
  return o;
}
// Aviso de rodilla: anillo rojo discreto sobre la rodilla + cartel con «rodilla bloqueada» tachado. p = aparición.
export function avisoRodilla(ctx, esc, k, p = 1, t = 0) {
  if (p <= 0) return; const r = pto(esc, k, 'rodillaI');
  ctx.save(); ctx.globalAlpha = Math.min(1, p * 2); ctx.strokeStyle = ROJO; ctx.lineWidth = 10; ctx.beginPath(); ctx.arc(r.x, r.y, 62 * latido(t, 1.1), 0, 7); ctx.stroke(); ctx.restore();
  const y = 1470, w = 760; ctx.save(); ctx.globalAlpha = Math.min(1, p * 2);
  ctx.fillStyle = 'rgba(244,239,230,0.96)'; ctx.fillRect(540 - w / 2, y - 80, w, 120); ctx.strokeStyle = TINTA; ctx.lineWidth = 6; ctx.strokeRect(540 - w / 2, y - 80, w, 120);
  ctx.fillStyle = TINTA; ctx.font = '700 60px Arial, sans-serif'; ctx.textAlign = 'center'; ctx.fillText('rodilla bloqueada', 540 + 30, y - 6);
  ctx.strokeStyle = ROJO; ctx.lineWidth = 12; ctx.lineCap = 'round'; const q = Math.min(1, Math.max(0, (p - 0.3) / 0.5));
  ctx.beginPath(); ctx.lineWidth = 9; ctx.moveTo(540 - w / 2 + 20, y - 24); ctx.lineTo(540 - w / 2 + 20 + (w - 40) * q, y - 24); ctx.stroke();
  ctx.restore();
}
