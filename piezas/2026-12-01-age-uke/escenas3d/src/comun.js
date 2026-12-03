// Ayudas comunes de age-uke (jefe de animación). Los tramos A y B IMPORTAN de aquí; si necesitan algo nuevo, lo definen en su plano y lo apuntan en plan.md.
import { crearEscenario, util as U } from '../../../../animacion/3d/escenario.js';
import { Karateka3D, cargarPoses, mezclar, espejo } from '../../../../animacion/3d/karateka3d.js';
import { Diagrama3D } from '../../../../animacion/3d/diagrama3d.js';
import { overlay } from '../../../../animacion/3d/overlay2d.js';
export { U, mezclar, espejo, overlay, Diagrama3D, Karateka3D };
export const TINTA = '#1A1A1A', PAPEL = '#F4EFE6', ROJO = '#C8102E', GRIS = '#8A847A';
export const CINT_DEF = 'negro', CINT_ATA = 'blanco';   // defensor / atacante en TODA la pieza

// iniciar(): defensor (k) con cinturón negro, rumbo 90 (perfil). Para cenital usa rumbo 0 (mira abajo en pantalla) con k.colocar(x,z,rumbo).
export function iniciar({ suelo = 'madera', rumbo = 90 } = {}) {
  const ctx = document.getElementById('c').getContext('2d');
  const esc = crearEscenario({ escala: 0.5, suelo });
  if (esc.escena.fog) { esc.escena.fog.near = 40; esc.escena.fog.far = 120; }   // la niebla por defecto borra todo a >9 m (cenital)
  const P = cargarPoses();
  const k = new Karateka3D({ cinturon: CINT_DEF }); esc.escena.add(k.raiz); k.colocar(0, 0, rumbo); k.cara({});
  return { ctx, esc, P, k };
}
// Atacante (cinturón blanco): mismo diseño, solo si el plano lo necesita (planos 10-11 u opcional).
export function crearAtacante(esc, x = 0, z = 0, rumbo = -90) { const a = new Karateka3D({ cinturon: CINT_ATA }); esc.escena.add(a.raiz); a.colocar(x, z, rumbo); return a; }

// Cámaras. lateral = perfil, mira a la derecha (rumbo 90), azimut 0. cenital: arriba mirando abajo (arriba de pantalla = -z; el atacante llega desde +z, abajo).
export const CAM = {
  lateral:  { centro: [0.45, 0.95, 0], distancia: 8.5, azimut: 0, elevacion: 3, fov: 26 },
  medio:    { centro: [0.1, 1.15, 0], distancia: 4.6, azimut: 0, elevacion: 3, fov: 26 },
  partida:  { centro: [0, 0.95, 0], distancia: 9.5, azimut: 0, elevacion: 3, fov: 26 },
  cenital:  { centro: [0, 0, 0.1], distancia: 10.5, azimut: 0, elevacion: 86, fov: 26 },
  cenitalBaja: { centro: [0, 0, 0.3], distancia: 8.5, azimut: 0, elevacion: 72, fov: 26 },   // plano 2: «cámara baja un poco»
};
export function camara(esc, a, b = a, f = 0) {
  const g = (n) => Array.isArray(a[n]) ? a[n].map((v, i) => U.lerp(v, b[n][i], f)) : U.lerp(a[n], b[n], f);
  esc.orbita({ centro: g('centro'), distancia: g('distancia'), azimut: g('azimut'), elevacion: g('elevacion'), fov: g('fov') });
}
// Pose con el pie de apoyo anclado (evita deslizar al mezclar). ax,az = mundo del tobillo izquierdo.
export function poner(k, pose, ax = 0, az = 0) { k.aplicarPose(pose, { ancla: { pie: 'I', x: ax, z: az } }); return k; }
export const mz = (P) => (a, b, f) => mezclar(typeof a === 'string' ? P[a] : a, typeof b === 'string' ? P[b] : b, f);
// Punto de mundo → píxel (x, y, z en metros)
let _V3 = null;
export function proy(esc, k, x, y, z) { _V3 = _V3 || k.raiz.position.constructor; return esc.proyectar(new _V3(x, y, z)); }

// ---------- 2D de marca ----------
export function flecha2D(ctx, x0, y0, x1, y1, { grosor = 14, color = ROJO, alfa = 1, prog = 1 } = {}) {
  if (prog <= 0) return;
  const x = U.lerp(x0, x1, prog), y = U.lerp(y0, y1, prog), a = Math.atan2(y - y0, x - x0), s = grosor * 2.6;
  ctx.save(); ctx.globalAlpha = alfa; ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = grosor; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x - Math.cos(a) * s * 0.6, y - Math.sin(a) * s * 0.6); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a + 2.6) * s, y + Math.sin(a + 2.6) * s); ctx.lineTo(x + Math.cos(a - 2.6) * s, y + Math.sin(a - 2.6) * s); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// Curva roja (Bézier cuadrática) con punta; prog 0..1 hace que crezca. Para la trayectoria del puño desviado (plano 3, 5-7, 9).
export function curva2D(ctx, p0, pc, p1, { grosor = 14, color = ROJO, alfa = 1, prog = 1, flecha = true } = {}) {
  if (prog <= 0) return;
  const B = (u) => [(1 - u) ** 2 * p0[0] + 2 * (1 - u) * u * pc[0] + u * u * p1[0], (1 - u) ** 2 * p0[1] + 2 * (1 - u) * u * pc[1] + u * u * p1[1]];
  const n = 30, pts = []; for (let i = 0; i <= n; i++) pts.push(B(prog * i / n));
  ctx.save(); ctx.globalAlpha = alfa; ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = grosor; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
  const [x1, y1] = pts[n], [x0, y0] = pts[n - 3];
  if (flecha && Math.hypot(x1 - x0, y1 - y0) > 2) {
    const a = Math.atan2(y1 - y0, x1 - x0), s = grosor * 2.4;
    ctx.beginPath(); ctx.moveTo(x1 + Math.cos(a) * s, y1 + Math.sin(a) * s);
    ctx.lineTo(x1 + Math.cos(a + 2.5) * s, y1 + Math.sin(a + 2.5) * s); ctx.lineTo(x1 + Math.cos(a - 2.5) * s, y1 + Math.sin(a - 2.5) * s); ctx.closePath(); ctx.fill();
  }
  ctx.restore(); return pts[n];
}
export function lineaPunteada(ctx, x0, y0, x1, y1, { grosor = 8, color = TINTA, alfa = 1, trazo = [26, 20] } = {}) {
  ctx.save(); ctx.globalAlpha = alfa; ctx.strokeStyle = color; ctx.lineWidth = grosor; ctx.lineCap = 'round'; ctx.setLineDash(trazo);
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore();
}
// Muro 2D: bloque de tinta (no objeto del dōjō). Centrado en (x, y), ancho w, alto h. golpe 0..1 = sacudida al chocar.
export function muro2D(ctx, x, y, { w = 520, h = 60, prog = 1, golpe = 0, alfa = 1 } = {}) {
  if (prog <= 0) return;
  const dx = golpe > 0 ? Math.sin(golpe * 40) * 8 * (1 - golpe) : 0, ww = w * U.easeOut(prog);
  ctx.save(); ctx.globalAlpha = alfa; ctx.translate(dx, 0); ctx.fillStyle = TINTA; ctx.fillRect(x - ww / 2, y - h / 2, ww, h);
  ctx.strokeStyle = PAPEL; ctx.lineWidth = 5; ctx.globalAlpha = alfa * 0.45;       // juntas de ladrillo
  for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(x + i * w / 5, y - h / 2); ctx.lineTo(x + i * w / 5, y + h / 2); ctx.stroke(); }
  ctx.restore();
}
// Par de vectores 2D (plano 4, 7, 9): flecha grande «parar» y pequeña «desviar», una junto a otra, arriba→abajo. Esquemáticas, SIN escala.
// pulso: la pequeña respira (usa t). Devuelve {grande:{x,y0,y1}, pequena:{x,y0,y1}}. etiquetas: 48 px mín.
export function parDeVectores(ctx, t, { xg = 330, xp = 700, yBase = 1250, largoG = 620, largoP = 210, prog = 1, pulso = true, alfaG = 1, etiquetas = true, size = 56 } = {}) {
  const pg = U.easeOut(U.prog(prog, 0, 0.6)), pp = U.easeOut(U.prog(prog, 0.4, 1));
  const resp = pulso ? 1 + 0.06 * Math.sin(t * 6) : 1;
  flecha2D(ctx, xg, yBase, xg, yBase - largoG, { grosor: 30, prog: pg, alfa: alfaG });
  flecha2D(ctx, xp, yBase, xp, yBase - largoP * resp, { grosor: 18, prog: pp });
  if (etiquetas && pg > 0.9) { ctx.save(); ctx.font = `700 ${size}px Arial, sans-serif`; ctx.textAlign = 'center'; ctx.fillStyle = TINTA; ctx.fillText('parar', xg, yBase + 80); if (pp > 0.9) ctx.fillText('desviar', xp, yBase + 80); ctx.restore(); }
  return { grande: { x: xg, y0: yBase, y1: yBase - largoG }, pequena: { x: xp, y0: yBase, y1: yBase - largoP } };
}
// Marcas de distancia (lejos / medio / tarde): tres rayas de tinta horizontales sobre el tatami, a distancia creciente de la cara.
// activa: 'lejos' | 'medio' | 'tarde' (la activa en rojo). Se colocan entre yCara (píxel) y yLejos con reparto esquemático (sin cifras).
export const MARCAS = ['lejos', 'medio', 'tarde'];
export function marcasDistancia(ctx, { x = 540, yCara = 900, yLejos = 300, activa = null, prog = 1, ancho = 460, size = 54, solo = null } = {}) {
  // reparto esquemático: tarde cerca de la cara, medio a media altura, lejos al fondo
  const ys = { tarde: U.lerp(yCara, yLejos, 0.12), medio: U.lerp(yCara, yLejos, 0.52), lejos: yLejos };
  MARCAS.forEach((m, i) => {
    if (solo && solo !== m) return;
    const a = U.prog(prog, i * 0.2, i * 0.2 + 0.4); if (a <= 0) return;
    const on = activa === m, y = ys[m];
    ctx.save(); ctx.globalAlpha = a * (on ? 1 : 0.55); ctx.strokeStyle = on ? ROJO : TINTA; ctx.lineWidth = on ? 12 : 8; ctx.lineCap = 'round'; ctx.setLineDash(on ? [] : [22, 16]);
    ctx.beginPath(); ctx.moveTo(x - ancho / 2, y); ctx.lineTo(x + ancho / 2, y); ctx.stroke(); ctx.setLineDash([]);
    ctx.font = `700 ${size}px Arial, sans-serif`; ctx.textAlign = 'left'; ctx.fillStyle = on ? ROJO : TINTA; ctx.fillText(m, x + ancho / 2 + 24, y + size * 0.35); ctx.restore();
  });
  return ys;
}
// Etiqueta fija «modelo simplificado» (≥48 px, discreta, abajo). Planos 3 a 9. alfa: para fundirla.
export function etiquetaModelo(ctx, { alfa = 1, texto = 'modelo simplificado' } = {}) {
  ctx.save(); ctx.globalAlpha = alfa; overlay.letraPequena(ctx, texto); ctx.restore();
}
// Cartel de aviso de seguridad (plano 10, ≥2,5 s legible): tinta sobre papel, borde rojo. Zona segura: y 255–600.
export function cartelAviso(ctx, t, lineas = ['Practica lento,', 'con tu sempai'], { pie = 'Con control, sin contacto', t0 = -1, size = 76 } = {}) {
  ctx.save(); ctx.fillStyle = 'rgba(244,239,230,0.97)'; ctx.fillRect(60, 255, 960, 345);
  ctx.strokeStyle = ROJO; ctx.lineWidth = 12; ctx.strokeRect(60, 255, 960, 345); ctx.restore();
  overlay.tarjeta(ctx, t, { lineas, t0, t1: 99, size, y: 285 });
  if (pie) overlay.letraPequena(ctx, pie, { abajo: false, y: 505, size: 56 });
}
// Tarjeta de texto (≤ 6 palabras), SIEMPRE por overlay (zona segura). Títulos ≥ 72, resto ≥ 48. t0 < 0: visible desde t = 0.
export function tarjeta(ctx, t, lineas, o = {}) { overlay.tarjeta(ctx, t, { lineas: [].concat(lineas), t0: 0, t1: 99, size: 80, y: 330, ...o }); }
export const pequeno = (ctx, texto, o = {}) => overlay.letraPequena(ctx, texto, o);
// Fondo de tarjeta rojo tenue (plano 7, «tarde»): rect translúcido tras el texto.
export function fondoRojoTenue(ctx, { alfa = 0.14, y = 250, h = 300 } = {}) { ctx.save(); ctx.globalAlpha = alfa; ctx.fillStyle = ROJO; ctx.fillRect(0, y, 1080, h); ctx.restore(); }
