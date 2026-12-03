// Ayudas comunes de osu (jefe de animación). Los tramos A y B IMPORTAN de aquí; si necesitan algo nuevo, lo definen en su plano y lo apuntan en plan.md.
import { crearEscenario, util as U } from '../../../../animacion/3d/escenario.js';
import { Karateka3D, cargarPoses, mezclar, espejo } from '../../../../animacion/3d/karateka3d.js';
import { overlay } from '../../../../animacion/3d/overlay2d.js';
export { U, mezclar, espejo, overlay, Karateka3D };
export const TINTA = '#1A1A1A', PAPEL = '#F4EFE6', ROJO = '#C8102E', GRIS = '#8A847A';
export const CINTURON = 'azul';            // el mismo en TODA la pieza (karateka). El sensei es 'negro'.
const FUENTE = '"Arial Black", "Helvetica Neue", Arial, sans-serif';

// Karateka (k) en el origen. rumbo 0 = de frente a cámara (azimut 0); rumbo 90 = perfil mirando a la derecha.
export function iniciar({ suelo = 'madera', rumbo = 0, fondo = 'dojo' } = {}) {
  const ctx = document.getElementById('c').getContext('2d');
  const esc = crearEscenario({ escala: 0.5, suelo, fondo });
  const P = cargarPoses();
  const k = new Karateka3D({ cinturon: CINTURON }); esc.escena.add(k.raiz); k.colocar(0, 0, rumbo); k.cara({});
  return { ctx, esc, P, k };
}
// Segundo personaje: sensei = mismo diseño, cinturón negro. Colócalo con s.colocar(x, z, rumbo).
export function sensei(esc, x = 0, z = 0, rumbo = 0) {
  const s = new Karateka3D({ cinturon: 'negro' }); esc.escena.add(s.raiz); s.colocar(x, z, rumbo); s.cara({}); return s;
}
// Otro karateka del mismo cinturón (plano 2 y 4: dos karatekas).
export function karateka(esc, x = 0, z = 0, rumbo = 0) {
  const s = new Karateka3D({ cinturon: CINTURON }); esc.escena.add(s.raiz); s.colocar(x, z, rumbo); s.cara({}); return s;
}

// Cámaras. Karateka a rumbo 0 (de frente) → azimut 0. Reencuadre único por plano: camara(esc, a, b, f).
export const CAM = {
  cara:    { centro: [0, 1.55, 0], distancia: 2.1, azimut: 0, elevacion: 2, fov: 30 },   // primer plano cara y hombros (plano 1, 10)
  medio:   { centro: [0, 1.15, 0], distancia: 4.6, azimut: 0, elevacion: 3, fov: 26 },   // plano medio / entero (5, 9)
  general: { centro: [0, 1.0, 0], distancia: 9.0, azimut: 0, elevacion: 4, fov: 26 },    // dos personajes en x = ±1
  lateral: { centro: [0, 0.95, 0], distancia: 8.0, azimut: 0, elevacion: 3, fov: 26 },   // dos en perfil (rumbo 90 y -90)
};
export function camara(esc, a, b = a, f = 0) {
  const g = (n) => Array.isArray(a[n]) ? a[n].map((v, i) => U.lerp(v, b[n][i], f)) : U.lerp(a[n], b[n], f);
  esc.orbita({ centro: g('centro'), distancia: g('distancia'), azimut: g('azimut'), elevacion: g('elevacion'), fov: g('fov') });
}
// Mezclas: M('neutra','osu-puno-pecho', f). Acepta nombre o pose.
export const mz = (P) => (a, b, f) => mezclar(typeof a === 'string' ? P[a] : a, typeof b === 'string' ? P[b] : b, f);
// Pulso 0→1→0 (para gestos: asentir, puño al pecho). t0 inicio, sube hasta t0+subida, mantiene, baja en t1.
export const pulso = (t, t0, t1, sub = 0.12, baj = 0.2) => U.easeOut(U.prog(t, t0, t0 + sub)) * (1 - U.easeInOut(U.prog(t, t1 - baj, t1)));

// ---------- 2D de marca (se dibujan DESPUÉS de esc.dibujar) ----------
// Palabra «OSU» grande con rebote. Centrada en (x, y). color por defecto rojo (dato clave). t0 < 0: ya visible en t = 0 (rebote activo desde el frame 0).
export function palabraOsu(ctx, t, { x = 540, y = 420, size = 330, t0 = 0, texto = 'OSU', color = ROJO, alfa = 1, giro = 0 } = {}) {
  const p = U.easeBack ? U.easeBack(U.prog(t, t0, t0 + 0.35)) : U.prog(t, t0, t0 + 0.35);
  if (t0 < 0 && p <= 0) return;
  const q = t0 < 0 ? 1 + 0.12 * Math.max(0, 1 - (t - 0) * 5) : p;      // t0 < 0: golpe de escala al inicio
  if (q <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(giro); ctx.scale(q, q); ctx.globalAlpha = alfa * Math.min(1, q * 2);
  ctx.font = `900 ${size}px ${FUENTE}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.lineWidth = size * 0.07; ctx.lineJoin = 'round'; ctx.strokeStyle = PAPEL; ctx.strokeText(texto, 0, 0);
  ctx.fillStyle = color; ctx.fillText(texto, 0, 0); ctx.restore();
}
// Signo «?» de tinta con rebote en (x, y).
export function interrogacion(ctx, t, { x = 540, y = 600, size = 200, t0 = 0, color = TINTA, giro = 0 } = {}) {
  const p = U.easeBack ? U.easeBack(U.prog(t, t0, t0 + 0.3)) : U.prog(t, t0, t0 + 0.3);
  if (p <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(giro); ctx.scale(p, p); ctx.font = `900 ${size}px ${FUENTE}`;
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = size * 0.07; ctx.lineJoin = 'round'; ctx.strokeStyle = PAPEL; ctx.strokeText('?', 0, 0);
  ctx.fillStyle = color; ctx.fillText('?', 0, 0); ctx.restore();
}
// Aspa roja (solo datos clave, p. ej. plano 8 sobre «origen»).
export function aspa(ctx, x, y, { r = 60, grosor = 18, prog = 1, color = ROJO } = {}) {
  if (prog <= 0) return;
  const a = U.prog(prog, 0, 0.5), b = U.prog(prog, 0.5, 1);
  ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = grosor; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - r, y - r); ctx.lineTo(x - r + 2 * r * a, y - r + 2 * r * a); ctx.stroke();
  if (b > 0) { ctx.beginPath(); ctx.moveTo(x + r, y - r); ctx.lineTo(x + r - 2 * r * b, y - r + 2 * r * b); ctx.stroke(); }
  ctx.restore();
}
// Fondo papel liso a pantalla completa (planos 5–8: pinta ANTES de los elementos 2D; en el 5 se pinta en lugar de esc.dibujar con el karateka sobre papel: usa fondo 'degradado' si hace falta 3D).
export function fondoPapel(ctx) { ctx.save(); ctx.fillStyle = PAPEL; ctx.fillRect(0, 0, 1080, 1920); ctx.restore(); }

// ---------- Texto (SOLO estas funciones: zona segura 250 arriba / 350 abajo, ≥ 48 px, títulos ≥ 72) ----------
// Tarjeta del plano (≤ 2 líneas, ≤ 7 palabras). [r]OSU[/r] = rojo. t0: -1 → visible desde t = 0. Con y o abajo:true para colocarla.
export function tarjeta(ctx, t, lineas, o = {}) { overlay.tarjeta(ctx, t, { lineas: [].concat(lineas), t0: -1, t1: null, size: 84, y: 330, ...o }); }
// Letra pequeña (≥ 48 px) pegada al borde seguro inferior: «se dice», «hipótesis», «kumite: combate»…
export const pequeno = (ctx, texto, o = {}) => overlay.letraPequena(ctx, texto, o);
