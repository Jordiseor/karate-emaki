// Ayudas comunes de mae-geri (jefe de animación). Los tramos A y B IMPORTAN de aquí; si necesitan algo nuevo, lo definen en su plano y lo apuntan en plan.md.
import { crearEscenario, util as U } from '../../../../animacion/3d/escenario.js';
import { Karateka3D, cargarPoses, mezclar, espejo } from '../../../../animacion/3d/karateka3d.js';
import { Diagrama3D } from '../../../../animacion/3d/diagrama3d.js';
import { overlay } from '../../../../animacion/3d/overlay2d.js';
export { U, mezclar, espejo, overlay, Diagrama3D };
export const TINTA = '#1A1A1A', PAPEL = '#F4EFE6', ROJO = '#C8102E', GRIS = '#8A847A';
export const CINTURON = 'verde';           // el mismo en TODA la pieza

export function iniciar({ suelo = 'madera' } = {}) {
  const ctx = document.getElementById('c').getContext('2d');
  const esc = crearEscenario({ escala: 0.5, suelo });
  const P = cargarPoses();
  const k = new Karateka3D({ cinturon: CINTURON }); esc.escena.add(k.raiz); k.colocar(0, 0, 90); k.cara({});
  return { ctx, esc, P, k };
}

// Cámaras. LATERAL = perfil, personaje mira a la derecha (rumbo 90), azimut 0. Reencuadre: interpola con camara(esc, a, b, f).
export const CAM = {
  lateral: { centro: [0.45, 0.95, 0], distancia: 8.5, azimut: 0, elevacion: 3, fov: 26 },
  pierna:  { centro: [0.35, 0.75, 0], distancia: 4.2, azimut: 0, elevacion: 3, fov: 26 },
  medio:   { centro: [0.1, 1.15, 0], distancia: 4.6, azimut: 0, elevacion: 3, fov: 26 },
  partida: { centro: [0, 0.95, 0], distancia: 9.5, azimut: 0, elevacion: 3, fov: 26 },   // dos karatekas en x = ±PARTIDA_X
};
export const PARTIDA_X = 1.05;
export function camara(esc, a, b = a, f = 0) {
  const g = (n) => Array.isArray(a[n]) ? a[n].map((v, i) => U.lerp(v, b[n][i], f)) : U.lerp(a[n], b[n], f);
  esc.orbita({ centro: g('centro'), distancia: g('distancia'), azimut: g('azimut'), elevacion: g('elevacion'), fov: g('fov') });
}

// Pose con el pie de apoyo (izquierdo) ANCLADO: evita el deslizamiento al mezclar con neutra (chudan lleva gira 33°).
// ax = x del mundo del tobillo de apoyo (0 en plano único; ±PARTIDA_X en pantalla partida).
export function poner(k, pose, ax = 0) { k.aplicarPose(pose, { ancla: { pie: 'I', x: ax, z: 0 } }); return k; }
// Mezclas útiles (nombre → pose). M('neutra','mae-geri-prep', f)
export const mz = (P) => (a, b, f) => mezclar(typeof a === 'string' ? P[a] : a, typeof b === 'string' ? P[b] : b, f);

// Muestreador de trayectorias: un segundo karateka NO añadido a la escena. fn(u) → pose, u 0..1.
// rastro(ctx, esc, m, fn, p, { punto:'rodillaD', ax, rumbo }) dibuja en 2D (rojo) el camino del punto hasta u = p. Devuelve la posición actual en píxeles.
export function crearMuestreador() { const m = new Karateka3D({ cinturon: CINTURON }); m.colocar(0, 0, 90); return m; }
export function rastro(ctx, esc, m, fn, p, { punto = 'rodillaD', ax = 0, n = 28, grosor = 14, color = ROJO, alfa = 1, flecha = true, desde = 0 } = {}) {
  if (p <= desde) return null;
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const u = U.lerp(desde, p, i / n);
    poner(m, fn(u), ax); const q = esc.proyectar(m.punto(punto)); pts.push([q.x, q.y]);
  }
  ctx.save(); ctx.globalAlpha = alfa; ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = grosor; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
  const [x1, y1] = pts[pts.length - 1], [x0, y0] = pts[Math.max(0, pts.length - 4)];
  if (flecha && Math.hypot(x1 - x0, y1 - y0) > 4) {
    const a = Math.atan2(y1 - y0, x1 - x0), s = grosor * 2.4;
    ctx.beginPath(); ctx.moveTo(x1 + Math.cos(a) * s, y1 + Math.sin(a) * s);
    ctx.lineTo(x1 + Math.cos(a + 2.5) * s, y1 + Math.sin(a + 2.5) * s); ctx.lineTo(x1 + Math.cos(a - 2.5) * s, y1 + Math.sin(a - 2.5) * s); ctx.closePath(); ctx.fill();
  }
  ctx.restore(); return pts[pts.length - 1];
}

// Elementos 2D de marca
export function flecha2D(ctx, x0, y0, x1, y1, { grosor = 14, color = ROJO, alfa = 1, prog = 1 } = {}) {
  if (prog <= 0) return;
  const x = U.lerp(x0, x1, prog), y = U.lerp(y0, y1, prog), a = Math.atan2(y - y0, x - x0), s = grosor * 2.6;
  ctx.save(); ctx.globalAlpha = alfa; ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = grosor; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x - Math.cos(a) * s * 0.6, y - Math.sin(a) * s * 0.6); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a + 2.6) * s, y + Math.sin(a + 2.6) * s); ctx.lineTo(x + Math.cos(a - 2.6) * s, y + Math.sin(a - 2.6) * s); ctx.closePath(); ctx.fill();
  ctx.restore();
}
export function lineaPunteada(ctx, x0, y0, x1, y1, { grosor = 8, color = TINTA, alfa = 1, trazo = [26, 20] } = {}) {
  ctx.save(); ctx.globalAlpha = alfa; ctx.strokeStyle = color; ctx.lineWidth = grosor; ctx.lineCap = 'round'; ctx.setLineDash(trazo);
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore();
}
export function aspa(ctx, x, y, { r = 60, grosor = 18, prog = 1, color = ROJO } = {}) {
  if (prog <= 0) return;
  const a = U.prog(prog, 0, 0.5), b = U.prog(prog, 0.5, 1);
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = grosor; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - r, y - r); ctx.lineTo(x - r + 2 * r * a, y - r + 2 * r * a); ctx.stroke();
  if (b > 0) { ctx.beginPath(); ctx.moveTo(x + r, y - r); ctx.lineTo(x + r - 2 * r * b, y - r + 2 * r * b); ctx.stroke(); }
  ctx.restore();
}
// Número de paso (1, 2, 3): rojo, grande, con entrada de rebote. Va dentro de la zona segura (y ≥ 250).
export function numero(ctx, t, n, { t0 = 0, x = 150, y = 470, size = 260 } = {}) {
  const p = U.easeBack ? U.easeBack(U.prog(t, t0, t0 + 0.3)) : U.prog(t, t0, t0 + 0.3);
  if (p <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(p, p); ctx.globalAlpha = Math.min(1, p * 2);
  ctx.font = `900 ${size}px "Arial Black", "Helvetica Neue", Arial, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.lineWidth = 16; ctx.strokeStyle = PAPEL; ctx.strokeText(String(n), 0, 0); ctx.fillStyle = ROJO; ctx.fillText(String(n), 0, 0); ctx.restore();
}
// Marca de objetivo 2D (línea vertical punteada) en el píxel x, entre y0 e y1
export const objetivo = (ctx, x, y0, y1, o = {}) => lineaPunteada(ctx, x, y0, x, y1, { grosor: 9, ...o });
// Tarjeta de texto (≤ 7 palabras). Siempre con overlay (zona segura). t0 < 0: ya visible en t = 0.
export function tarjeta(ctx, t, lineas, o = {}) { overlay.tarjeta(ctx, t, { lineas: [].concat(lineas), t0: 0, t1: 3, size: 84, y: 330, ...o }); }
export const pequeno = (ctx, texto, o = {}) => overlay.letraPequena(ctx, texto, o);
// Pantalla partida: atenúa una mitad con velo de papel y dibuja el filete central. lado = 'izq' | 'der'
export function velo(ctx, lado, a = 0.55) {
  ctx.save(); ctx.fillStyle = PAPEL; ctx.globalAlpha = a; ctx.fillRect(lado === 'izq' ? 0 : 540, 0, 540, 1920); ctx.restore();
}
export function filete(ctx, { alfa = 1 } = {}) { ctx.save(); ctx.globalAlpha = alfa; ctx.fillStyle = TINTA; ctx.fillRect(536, 0, 8, 1920); ctx.restore(); }
