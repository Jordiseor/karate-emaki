// Ayudas comunes de kiba-dachi (jefe de animación). Los tramos IMPORTAN de aquí; lo que falte, lo definen en su plano y lo apuntan en plan.md.
import { crearEscenario, util as U } from '../../../../animacion/3d/escenario.js';
import { Karateka3D, cargarPoses, mezclar } from '../../../../animacion/3d/karateka3d.js';
import { overlay } from '../../../../animacion/3d/overlay2d.js';
export { U, mezclar, overlay };
export const TINTA = '#1A1A1A', PAPEL = '#F4EFE6', ROJO = '#C8102E', GRIS = '#8A847A';

// Defensor único: cinturón VERDE, dōjō de madera, de frente (rumbo 0). Perfil: k.colocar(0,0,90).
export function iniciar({ rumbo = 0 } = {}) {
  const ctx = document.getElementById('c').getContext('2d');
  const esc = crearEscenario({ escala: 0.5 });
  if (esc.escena.fog) { esc.escena.fog.near = 40; esc.escena.fog.far = 120; }
  const P = cargarPoses();
  const k = new Karateka3D({ cinturon: 'verde' }); esc.escena.add(k.raiz); k.colocar(0, 0, rumbo); k.cara({});
  return { ctx, esc, P, k };
}
export const CAM = {
  frontal: { centro: [0, 0.95, 0], distancia: 7, azimut: 0, elevacion: 3, fov: 26 },
  cenital: { centro: [0, 0.45, 0.15], distancia: 7, azimut: 0, elevacion: 60, fov: 26 },   // 85° tapa los pies: 60° (README 2026-12-04)
  piernas: { centro: [0, 1.15, 0], distancia: 5.8, azimut: 0, elevacion: 3, fov: 26 },
  perfil:  { centro: [0.1, 0.95, 0], distancia: 7.2, azimut: 0, elevacion: 3, fov: 26 },
};
export function camara(esc, a, b = a, f = 0) {
  const g = (n) => Array.isArray(a[n]) ? a[n].map((v, i) => U.lerp(v, b[n][i], f)) : U.lerp(a[n], b[n], f);
  esc.orbita({ centro: g('centro'), distancia: g('distancia'), azimut: g('azimut'), elevacion: g('elevacion'), fov: g('fov') });
}
let _V3 = null;
export function proy(esc, k, x, y, z) { _V3 = _V3 || k.raiz.position.constructor; return esc.proyectar(new _V3(x, y, z)); }
// Punto del cuerpo (nombre de k.punto) → píxel; y opcional para forzar altura (p. ej. suelo).
export function pxP(esc, k, nombre, y = null) { const p = k.punto(nombre); return proy(esc, k, p.x, y === null ? p.y : y, p.z); }

export function flecha2D(ctx, x0, y0, x1, y1, { grosor = 14, color = ROJO, alfa = 1, prog = 1 } = {}) {
  if (prog <= 0) return;
  const x = U.lerp(x0, x1, prog), y = U.lerp(y0, y1, prog), a = Math.atan2(y - y0, x - x0), s = grosor * 2.6;
  ctx.save(); ctx.globalAlpha = alfa; ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = grosor; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x - Math.cos(a) * s * 0.6, y - Math.sin(a) * s * 0.6); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a + 2.6) * s, y + Math.sin(a + 2.6) * s); ctx.lineTo(x + Math.cos(a - 2.6) * s, y + Math.sin(a - 2.6) * s); ctx.closePath(); ctx.fill();
  ctx.restore();
}
export function punteada(ctx, x0, y0, x1, y1, { grosor = 8, color = TINTA, alfa = 1, trazo = [26, 20] } = {}) {
  ctx.save(); ctx.globalAlpha = alfa; ctx.strokeStyle = color; ctx.lineWidth = grosor; ctx.lineCap = 'round'; ctx.setLineDash(trazo);
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore();
}
// Cuadro «No alineado» (aspa roja) / «Alineado» (visto rojo). estado 0 = no alineado, 1 = alineado; mezcla = fundido entre ambos. Zona: y 1330–1530.
export function cuadro(ctx, estado = 0, { alfa = 1, x = 540, y = 1400, w = 640, h = 170 } = {}) {
  ctx.save(); ctx.globalAlpha = alfa;
  ctx.fillStyle = 'rgba(244,239,230,0.96)'; ctx.fillRect(x - w / 2, y, w, h);
  ctx.strokeStyle = TINTA; ctx.lineWidth = 8; ctx.strokeRect(x - w / 2, y, w, h);
  ctx.fillStyle = TINTA; ctx.textAlign = 'center'; ctx.font = '700 72px Arial, sans-serif';
  const ok = estado >= 0.5; ctx.fillText(ok ? 'Alineado' : 'No alineado', x + 50, y + 112);
  ctx.strokeStyle = ROJO; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  const cx = x - w / 2 + 80, cy = y + h / 2;
  if (ok) { ctx.moveTo(cx - 34, cy + 2); ctx.lineTo(cx - 8, cy + 30); ctx.lineTo(cx + 38, cy - 30); }
  else { ctx.moveTo(cx - 32, cy - 32); ctx.lineTo(cx + 32, cy + 32); ctx.moveTo(cx + 32, cy - 32); ctx.lineTo(cx - 32, cy + 32); }
  ctx.stroke(); ctx.restore();
}
export function tarjeta(ctx, t, lineas, o = {}) { overlay.tarjeta(ctx, t, { lineas: [].concat(lineas), t0: -1, t1: 99, size: 84, y: 290, ...o }); }
export const pequeno = (ctx, texto, o = {}) => overlay.letraPequena(ctx, texto, o);
// Pose kiba con f = cierre de rodillas (0 correcta, 1 error). Los pies no se mueven (< 1 cm).
export const kiba = (P, f) => mezclar(P['kiba-dachi'], P['kiba-dachi-cerrado'], f);
