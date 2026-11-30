// Ayudas de los planos 4 y 5 (v2). Reutiliza comun.js y notas2d.js de v1 sin tocarlos.
import { crearCinturonSuelto } from '../../../../animacion/3d/judo3d.js';
import * as C from '../../escenas3d/src/comun.js';
export * from '../../escenas3d/src/comun.js';
export { crearCinturonSuelto };
// Altura de la cadera sentado (m, relativa a la de pie) para que los glúteos toquen el tatami. Se ajusta tras ver el fotograma.
export const ALT_SENTADO = -0.72;
// Pulgar fuera: puño derecho a media altura sin pulgar (f 0) → pulgar arriba (f 1)
export function sentado(P, f = 1) {
  const s = P['sentado-pulgar'], n = P.neutra;
  return C.mezclar({ ...s, brazoD: n.brazoD, codoD: n.codoD, manoD: 1 }, s, f);
}
// Estrellitas de tinta que giran alrededor de (x,y): n puntas de 4 brazos
export function estrellas(ctx, x, y, t, { n = 5, r = 190, size = 46, alfa = 1 } = {}) {
  if (alfa <= 0) return;
  ctx.save(); ctx.globalAlpha = alfa; ctx.fillStyle = C.TINTA; ctx.strokeStyle = C.PAPEL; ctx.lineWidth = 6;
  for (let i = 0; i < n; i++) {
    const a = t * 2.4 + (i / n) * Math.PI * 2, px = x + Math.cos(a) * r, py = y + Math.sin(a) * r * 0.4, s = size * (0.8 + 0.3 * Math.sin(t * 7 + i * 2));
    ctx.beginPath();
    for (let j = 0; j < 8; j++) { const rr = j % 2 ? s * 0.28 : s, b = (j / 8) * Math.PI * 2 - Math.PI / 2; ctx.lineTo(px + Math.cos(b) * rr, py + Math.sin(b) * rr); }
    ctx.closePath(); ctx.stroke(); ctx.fill();
  }
  ctx.restore();
}
