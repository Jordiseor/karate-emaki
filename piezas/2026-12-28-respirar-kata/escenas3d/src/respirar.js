// Assets de «¿Has respirado en todo el kata?»: karateka, rubor gradual, secuencia anclada, jueces y capa 2D. Determinista.
// Cargar antes ../../../../animacion/marca.js
import * as THREE from '../../../../animacion/3d/lib/three.module.min.js';
import { crearEscenario, util as U } from '../../../../animacion/3d/escenario.js';
import { Karateka3D, cargarPoses, mezclar } from '../../../../animacion/3d/karateka3d.js';
import { overlay } from '../../../../animacion/3d/overlay2d.js';
import { ponerPose, CARAS_SEIZA } from '../../../../animacion/3d/seiza3d.js';
import { gotaSudor } from '../../../../animacion/3d/seiza2d.js';
import { CARAS } from '../../../../animacion/3d/logo3d.js';
export { THREE, U, mezclar, overlay, ponerPose, CARAS_SEIZA, CARAS, gotaSudor, Karateka3D };
export const ROJO = '#C8102E', TINTA = '#1A1A1A', PAPEL = '#F4EFE6';

export function iniciar({ escala = 0.5 } = {}) {
  const ctx = document.getElementById('c').getContext('2d');
  const esc = crearEscenario({ escala });
  esc.escena.fog.near = 18; esc.escena.fog.far = 45;
  const sc = esc.luces.clave.shadow.camera; Object.assign(sc, { left: -3.5, right: 3.5, top: 3.5, bottom: -3.5 }); sc.updateProjectionMatrix();
  const P = cargarPoses();
  const k = new Karateka3D({ cinturon: 'marron' });
  esc.escena.add(k.raiz);
  return { ctx, esc, P, k };
}

// ---------- rubor gradual ----------
// rubor(k, f): 0 = piel normal, 0,6 = rojo, 1 = rojo amoratado. Solo cara, orejas y cuello (las manos no cambian).
export function rubor(k, f) {
  if (!k._cara) {
    const piel = k.mat.piel.clone();
    k.j.cuello.traverse((m) => { if (m.isMesh && m.material === k.mat.piel) m.material = piel; });
    k._cara = { piel, p0: piel.color.clone(), m0: k.mat.mejilla.color.clone(), s0: piel.sheenColor.clone() };
  }
  const c = k._cara, x = U.clamp(f), a = U.clamp(x / 0.6), b = U.clamp((x - 0.6) / 0.4);
  const mz = (base, rojo, morado) => base.clone().lerp(new THREE.Color(rojo), a).lerp(new THREE.Color(morado), b);
  c.piel.color.copy(mz(c.p0, '#D9554A', '#A63C68'));
  c.piel.sheenColor.copy(mz(c.s0, '#FF7A6A', '#C060A0'));
  k.mat.mejilla.color.copy(mz(c.m0, '#B81E2C', '#7A1F55'));
}

// ---------- kata anclado (perfil, mira a +X) ----------
// Etapas: 0 yoi · 1 gedan (izq. delante) · 2 oi-zuki (der. delante) · 3 age-uke (izq.) · 4 gyaku-zuki (izq.) · 5 doblado.
// secuencia(M) precalcula los apoyos; devuelve poner(etapa, f, pose?) = transición (etapa-1 → etapa) con f 0..1.
export function secuencia({ k, P }) {
  const poses = [P.yoi, P['zenkutsu-dachi'], P['oi-zuki-migi'], P['age-uke-final'], P['gyaku-zuki-kiai'], P['manos-rodillas']];
  const pie = [null, 'D', 'I', 'D', 'D', 'D']; // pie que NO se mueve al llegar a cada etapa
  const ancla = [null];
  k.colocar(0, 0, 90).aplicarPose(poses[0]);
  for (let i = 1; i < poses.length; i++) {
    const w = k.punto('tobillo' + pie[i]); ancla[i] = { pie: pie[i], x: w.x, z: w.z };
    k.colocar(0, 0, 90).aplicarPose(poses[i], { ancla: ancla[i] });
  }
  return {
    poses,
    poner(etapa, f = 1, { desde, hasta } = {}) {
      const a = desde || poses[etapa - 1], b = hasta || poses[etapa];
      k.colocar(0, 0, 90).aplicarPose(f >= 1 ? b : mezclar(a, b, f), { ancla: ancla[etapa] });
      return k;
    }
  };
}
// Perfil que sigue al karateka. x = centro (por defecto la cadera).
export function perfil({ esc, k }, { x = k.punto('cadera').x, y = 0.98, dist = 7.4, azimut = 0, elev = 4 } = {}) {
  esc.orbita({ centro: [x, y, 0], distancia: dist, azimut, elevacion: elev, fov: 26 });
  esc.sombraEn(x, 0);
}

// ---------- jueces (siluetas en seiza, sin rostro ni logos) ----------
export function crearJueces({ esc, P }, sitios = [[0.6, 0.8], [0.9, 0], [1.2, -0.8]], rumbo = -80) {
  return sitios.map(([x, z]) => {
    const j = new Karateka3D({ cinturon: 'negro' }); esc.escena.add(j.raiz);
    j.silueta('#3E3A36'); j.colocar(x, z, rumbo); ponerPose(j, P.seiza); return j;
  });
}

// ---------- pantalla partida ----------
// En vez de esc.dibujar: franja central del render en la mitad de arriba (0) o abajo (1).
export function mitad(ctx, esc, i) {
  esc.renderer.render(esc.escena, esc.camara);
  ctx.drawImage(esc.lienzoGL, 0, esc.h / 4, esc.w, esc.h / 2, 0, i * 960, 1080, 960);
}

// ---------- capa 2D ----------
const FUENTE = 'Inter, "Noto Sans CJK JP", sans-serif';
const fuente = (s, w = 900) => `${w} ${s}px ${FUENTE}`;
function trazo(c, color, w) { c.strokeStyle = color; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; }

// Tarjeta de papel con tinta, visible sin entrada. y = borde superior (≥ 250).
export function tarjeta(c, lineas, { y = 270, size = 84, color = TINTA, alfa = 1 } = {}) {
  const L = [].concat(lineas); c.save(); c.globalAlpha = alfa; c.font = fuente(size);
  const w = Math.min(960, Math.max(...L.map((s) => c.measureText(s).width)) + 80), h = L.length * size * 1.15 + 48;
  c.fillStyle = PAPEL; c.shadowColor = 'rgba(0,0,0,0.3)'; c.shadowBlur = 20; c.shadowOffsetY = 6;
  c.beginPath(); c.roundRect(540 - w / 2, y, w, h, 24); c.fill(); c.shadowColor = 'transparent';
  c.fillStyle = color; c.textAlign = 'center'; c.textBaseline = 'middle';
  L.forEach((s, i) => c.fillText(s, 540, y + 26 + size * 1.15 * (i + 0.5), 900));
  c.restore();
}
// Letra pequeña (48 px) sobre tira de papel, encima del límite inferior seguro.
export const letra = (c, lineas, o = {}) => tarjeta(c, lineas, { y: 1570 - ([].concat(lineas).length * 55 + 48), size: 48, ...o });
// Rótulo ANTES / DESPUÉS (bajo la tarjeta).
export function rotulo(c, texto, { y = 540, color = TINTA, x = 860 } = {}) {
  c.save(); c.font = fuente(60); const w = c.measureText(texto).width + 64;
  c.fillStyle = color; c.beginPath(); c.roundRect(x - w / 2, y, w, 90, 14); c.fill();
  c.fillStyle = PAPEL; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(texto, x, y + 48); c.restore();
}
// Barra vertical «AIRE». nivel 0..1. Sin cifras.
export function barra(c, nivel, { x = 80, y = 700, w = 80, h = 640 } = {}) {
  c.save(); c.fillStyle = PAPEL; c.beginPath(); c.roundRect(x, y, w, h, 28); c.fill();
  const n = U.clamp(nivel) * (h - 20);
  if (n > 2) { c.fillStyle = '#6F9DB8'; c.beginPath(); c.roundRect(x + 10, y + h - 10 - n, w - 20, n, Math.min(20, n / 2)); c.fill(); }
  trazo(c, TINTA, 9); c.beginPath(); c.roundRect(x, y, w, h, 28); c.stroke();
  c.fillStyle = PAPEL; c.beginPath(); c.roundRect(x - 14, y + h + 16, w + 28, 70, 12); c.fill();
  c.fillStyle = TINTA; c.font = fuente(48); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('AIRE', x + w / 2, y + h + 53);
  c.restore();
}
// Punto de pantalla de la boca (para aire, soplo y nube).
export function boca({ esc, k }) {
  const h = k.j.cabezaMalla.localToWorld(new THREE.Vector3(0, -0.085, 0.175));
  return esc.proyectar(h);
}
// 3 líneas de aire curvas. entra = true: hacia la boca; false: soplo hacia fuera. p 0..1 recorre; dir = 1 boca mira a la derecha.
export function aire(c, b, p, { entra = true, dir = 1, largo = 280, color = TINTA } = {}) {
  if (p <= 0 || p >= 1) return;
  c.save(); c.globalAlpha = Math.min(1, 5 * Math.min(p, 1 - p)); 
  for (const s of [-1, 0, 1]) {
    const q = (u) => { const d = 24 + u * largo; return [b.x + dir * d, b.y + s * (8 + u * u * 110) + Math.sin(u * 9 + s) * 8]; };
    const u0 = entra ? Math.max(0, 1 - p * 1.4) : Math.max(0, p * 1.4 - 0.4), u1 = Math.min(1, u0 + 0.45);
    for (const [col, w] of [[PAPEL, 18], [color, 9]]) {
      trazo(c, col, w); c.beginPath();
      for (let i = 0; i <= 14; i++) { const [x, y] = q(u0 + (u1 - u0) * i / 14); i ? c.lineTo(x, y) : c.moveTo(x, y); }
      c.stroke();
    }
  }
  c.restore();
}
// Nube de bufido (plano 9). p 0..1 crece y avanza desde la boca.
export function nube(c, b, p, { dir = 1, largo = 330, radio = 170 } = {}) {
  if (p <= 0) return;
  const e = U.easeOut(U.clamp(p)), cx = b.x + dir * (40 + largo * e), cy = b.y + 20, r = radio * (0.25 + 0.75 * e);
  const bolas = [[0, 0, 0.75], [-0.65, 0.2, 0.45], [0.62, 0.1, 0.55], [-0.2, -0.5, 0.48], [0.3, -0.45, 0.42], [0.1, 0.48, 0.45]];
  c.save(); c.globalAlpha = 0.95;
  for (const [col, extra] of [[TINTA, 10], ['#FFFFFF', 0]]) {
    c.fillStyle = col; c.beginPath();
    for (const [x, y, s] of bolas) { const X = cx + dir * x * r, Y = cy + y * r; c.moveTo(X + s * r + extra, Y); c.arc(X, Y, s * r + extra, 0, 7); }
    c.moveTo(b.x + dir * 20, b.y - extra); c.lineTo(cx, cy - r * 0.25 - extra); c.lineTo(cx, cy + r * 0.25 + extra); c.fill();
  }
  c.restore();
}
// Iconos puño + soplo que se juntan (plano 4). p 0..1.
export function iconos(c, p, { x = 850, y = 850 } = {}) {
  const e = U.easeBack(U.clamp(p)), sep = 110 + 110 * (1 - e);
  const disco = (cy, dibujo) => { c.save(); c.translate(x, cy); c.fillStyle = PAPEL; trazo(c, TINTA, 9); c.beginPath(); c.arc(0, 0, 92, 0, 7); c.fill(); c.stroke(); dibujo(); c.restore(); };
  disco(y - sep, () => { c.beginPath(); c.roundRect(-45, -38, 90, 72, 20); c.stroke(); for (const dx of [-22, 0, 22]) { c.beginPath(); c.moveTo(dx, -38); c.lineTo(dx, -8); c.stroke(); } c.beginPath(); c.moveTo(-45, 6); c.lineTo(12, 6); c.stroke(); });
  disco(y + sep, () => { for (const [dy, l] of [[-28, 30], [2, 48], [32, 20]]) { c.beginPath(); c.moveTo(-52, dy); c.lineTo(l, dy); c.arc(l, dy - 14, 14, Math.PI / 2, -Math.PI * 0.7, true); c.stroke(); } });
  if (p >= 0.8) { trazo(c, TINTA, 14); c.beginPath(); c.moveTo(x - 24, y); c.lineTo(x + 24, y); c.moveTo(x, y - 24); c.lineTo(x, y + 24); c.stroke(); }
}
// Marca de verificación (tinta sobre disco de papel). p 0..1 la traza.
export function check(c, x, y, p, { r = 95 } = {}) {
  if (p <= 0) return;
  c.save(); c.translate(x, y); c.fillStyle = PAPEL; trazo(c, TINTA, 9); c.beginPath(); c.arc(0, 0, r * U.easeBack(U.clamp(p * 2)), 0, 7); c.fill(); c.stroke();
  const a = U.clamp(p * 2 - 0.6), pts = [[-r * 0.48, 0], [-r * 0.12, r * 0.35], [r * 0.5, -r * 0.35]];
  if (a > 0) { trazo(c, TINTA, 24); c.beginPath(); c.moveTo(...pts[0]); const m = Math.min(1, a * 2), n = U.clamp(a * 2 - 1);
    c.lineTo(U.lerp(pts[0][0], pts[1][0], m), U.lerp(pts[0][1], pts[1][1], m)); if (n) c.lineTo(U.lerp(pts[1][0], pts[2][0], n), U.lerp(pts[1][1], pts[2][1], n)); c.stroke(); }
  c.restore();
}
// Sello rojo «FALTA MUY GRAVE». p 0..1 cae de grande a su tamaño.
export function sello(c, p, { x = 540, y = 1300, lineas = ['FALTA', 'MUY GRAVE'] } = {}) {
  if (p <= 0) return;
  c.save(); c.translate(x, y); c.rotate(-0.12); const s = 1 + 1.2 * (1 - U.easeOut(U.clamp(p))); c.scale(s, s); c.globalAlpha = U.clamp(p * 3);
  c.fillStyle = 'rgba(244,239,230,0.93)'; c.beginPath(); c.roundRect(-290, -130, 580, 260, 26); c.fill();
  trazo(c, ROJO, 16); c.stroke(); c.fillStyle = ROJO; c.font = fuente(88); c.textAlign = 'center'; c.textBaseline = 'middle';
  lineas.forEach((l, i) => c.fillText(l, 0, (i - (lineas.length - 1) / 2) * 100)); c.restore();
}
// Destello rojo de golpe. p 0..1.
export function destello(c, x, y, p) {
  if (p <= 0 || p >= 1) return;
  c.save(); trazo(c, ROJO, 14 * (1 - p) + 3);
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.3, r0 = 40 + 60 * p, r1 = r0 + 55 * (1 - p) + 10; c.beginPath(); c.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); c.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); c.stroke(); }
  c.restore();
}
// Barrido de papel (plano 4): p 0..1, a 0,5 cubre toda la pantalla.
export function barrido(c, p) {
  if (p <= 0 || p >= 1) return;
  const x = U.lerp(1180, -1400, p); c.save(); c.fillStyle = PAPEL; c.beginPath(); c.moveTo(x + 100, 0); c.lineTo(x + 1400, 0); c.lineTo(x + 1300, 1920); c.lineTo(x, 1920); c.fill(); c.restore();
}
// Firma pequeña de cierre.
export function firma(c, { y = 1500 } = {}) { tarjeta(c, 'KARATE EMAKI', { y, size: 48 }); }
