// Utilidades del tramo A (planos 1-4). Determinista.
import { crearEscenario, util as U } from '../../../../animacion/3d/escenario.js';
import { Karateka3D, cargarPoses, mezclar } from '../../../../animacion/3d/karateka3d.js';
import * as A from './alcance.js';
export { U, mezclar, A };
export const cl = (x) => Math.max(0, Math.min(1, x));
export const ease = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
export function montar() {
  const ctx = document.getElementById('c').getContext('2d');
  const esc = crearEscenario({ escala: 0.5, fondo: 'degradado' }); A.fondoPapel(esc);
  const P = cargarPoses(), k = new Karateka3D({ cinturon: 'naranja' }); k.j.cabezaMalla.scale.multiplyScalar(0.7); k.verRostro?.(true); esc.luces.hemi.intensity = 1.6; esc.luces.relleno.intensity = 1.2; esc.escena.add(k.raiz); k.colocar(0, 0, 90);
  return { ctx, esc, P, k };
}
// Tarjeta de texto con pop (scale 0.85->1 en 8 fotogramas). lineas: array; y = centro de la primera línea.
export function tarjeta(ctx, f, f0, lineas, y, size = 84) {
  const p = cl((f - f0 + 4) / 8); if (p <= 0) return; const e = 0.85 + 0.15 * (1 - Math.pow(1 - p, 3));
  ctx.save(); ctx.translate(540, y + (lineas.length - 1) * size * 0.55); ctx.scale(e, e); ctx.globalAlpha = cl(p * 3 + 0.3);
  ctx.font = `800 ${size}px ${window.EMAKI?.fuente?.sans || 'Inter, Helvetica, Arial, sans-serif'}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.2; ctx.strokeStyle = A.PAPEL;
  lineas.forEach((l, i) => { const yy = (i - (lineas.length - 1) / 2) * size * 1.1; ctx.strokeText(l, 0, yy); ctx.fillStyle = A.TINTA; ctx.fillText(l, 0, yy); });
  ctx.restore();
}
// Flecha curva roja 2D (arco con punta). grados de pantalla, + horario.
export function flechaArco(ctx, cx, cy, r, desde, hasta, p) {
  p = cl(p); if (p <= 0) return; const a0 = desde * A.rad, a1 = (desde + (hasta - desde) * p) * A.rad, ccw = a1 < a0;
  ctx.save(); ctx.strokeStyle = A.ROJO; ctx.fillStyle = A.ROJO; ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(cx, cy, r, a0, a1, ccw); ctx.stroke();
  const x = cx + Math.cos(a1) * r, y = cy + Math.sin(a1) * r, d = (ccw ? -1 : 1), tx = -Math.sin(a1) * d, ty = Math.cos(a1) * d, nx = Math.cos(a1), ny = Math.sin(a1);
  ctx.beginPath(); ctx.moveTo(x + tx * 40, y + ty * 40); ctx.lineTo(x + nx * 30, y + ny * 30); ctx.lineTo(x - nx * 30, y - ny * 30); ctx.closePath(); ctx.fill(); ctx.restore();
}
