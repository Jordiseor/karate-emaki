// Ayudas del tramo B (planos 7-11). Reexporta comun.js sin editarlo y añade lo que falta.
export * from './comun.js';
import { U, TINTA, PAPEL, ROJO, GRIS } from './comun.js';
// Barra horizontal 2D: etiqueta a la izquierda, valor dentro, anchura = frac * ancho
export function barra(ctx, { x, y, ancho, alto = 90, frac, prog = 1, color = TINTA, etiqueta, valor }) {
  if (prog <= 0) return;
  ctx.save(); ctx.globalAlpha = Math.min(1, prog * 2);
  ctx.font = '700 52px Arial, sans-serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = TINTA;
  ctx.fillText(etiqueta, x, y - 16);
  ctx.fillStyle = color; ctx.fillRect(x, y, ancho * frac * U.easeOut(prog), alto);
  ctx.strokeStyle = TINTA; ctx.lineWidth = 5; ctx.strokeRect(x, y, ancho, alto);
  ctx.font = '900 64px Arial, sans-serif'; ctx.textAlign = 'right'; ctx.fillStyle = TINTA;
  ctx.fillText(valor, x + ancho, y - 16);
  ctx.restore();
}
