// Ayudas del tramo A (planos 3-6): cara seria sin sonrisa, rayitas «uy», gota, flecha roja. No toca comun.js.
import { TINTA, ROJO } from './comun.js';
// Cara seria: sonrisa 0 deja la boca algo curvada; se aplana el arco de la boca (solo esta pieza).
export function caraSeria(k, extra = {}) {
  k.cara({ cejas: -0.25, sonrisa: 0, ...extra });
  k.bocaArco.scale.y = 0.12; k.bocaArco.scale.x = 0.9;
}
const trazo = (ctx, w, col) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; };
// Dos rayitas de tinta «uy» junto a la cabeza. a = alfa 0..1
export function rayitas(ctx, x, y, a = 1) {
  ctx.save(); ctx.globalAlpha = a; trazo(ctx, 9, TINTA);
  for (const [dx, dy, ex, ey] of [[0, 0, 34, -40], [-18, 38, 30, 22]]) { ctx.beginPath(); ctx.moveTo(x + dx, y + dy); ctx.lineTo(x + dx + ex, y + dy + ey); ctx.stroke(); }
  ctx.restore();
}
// Gota de sudor en tinta (contorno) con brillo
export function gota(ctx, x, y, s = 1, a = 1) {
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s); trazo(ctx, 8, TINTA);
  ctx.fillStyle = '#F4EFE6';
  ctx.beginPath(); ctx.moveTo(0, -46); ctx.bezierCurveTo(26, -8, 30, 10, 0, 26); ctx.bezierCurveTo(-30, 10, -26, -8, 0, -46); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
}
// Flecha roja vertical hacia abajo; (x,y) = punta; sigue al extremo que baja
export function flechaRoja(ctx, x, y, L = 150, a = 1) {
  ctx.save(); ctx.globalAlpha = a; trazo(ctx, 16, ROJO); ctx.fillStyle = ROJO;
  ctx.beginPath(); ctx.moveTo(x, y - L); ctx.lineTo(x, y - 30); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 36, y - 46); ctx.lineTo(x + 36, y - 46); ctx.closePath(); ctx.fill();
  ctx.restore();
}
