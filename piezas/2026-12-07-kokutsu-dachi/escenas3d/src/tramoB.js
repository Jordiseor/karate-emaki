// Ayudas del tramo B (planos 6-9). Solo 2D; no toca kokutsu.js.
import * as C from './kokutsu.js';
// Barra de peso inequívoca: ATRÁS (izq.) rojo ~70 %, DELANTE (der.) claro ~30 %; etiqueta «más peso atrás».
export function barraPeso2(ctx, p = 0.7, { y = 1530, w = 800, x = 540, alfa = 1, fuente = 56 } = {}) {
  const x0 = x - w / 2, mx = x0 + w * p, g = 44, y0 = y - g / 2;
  ctx.save(); ctx.globalAlpha = alfa;
  ctx.fillStyle = 'rgba(244,239,230,0.94)'; ctx.fillRect(x0 - 24, y0 - (fuente + 22), w + 48, g + fuente + 38);
  ctx.fillStyle = C.ROJO; ctx.fillRect(x0, y - g / 2, mx - x0, g);
  ctx.fillStyle = '#E4DCCB'; ctx.fillRect(mx, y - g / 2, x0 + w - mx, g);
  ctx.strokeStyle = C.TINTA; ctx.lineWidth = 6; ctx.strokeRect(x0, y - g / 2, w, g);
  ctx.fillStyle = C.TINTA; ctx.globalAlpha = Math.max(alfa, 0.95); ctx.font = `700 ${fuente}px Arial, sans-serif`; ctx.textAlign = 'left'; ctx.fillText('atrás: más peso', x0, y0 - 14);
  ctx.textAlign = 'right'; ctx.fillText('delante', x0 + w, y0 - 14);
  ctx.restore();
}
