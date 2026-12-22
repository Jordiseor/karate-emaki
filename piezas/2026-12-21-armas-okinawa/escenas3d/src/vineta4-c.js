// Tramo C: viñeta 4 de armas.js con el mosquete más arriba para que la cadena no quede tapada por los sellos.
import * as C from './armas.js';
const cl = (v) => Math.max(0, Math.min(1, v));
export const vineta4 = (s) => (c) => {
  C.mosquete(c, 540, 730, 700, cl((s - 0.1) / 0.3), cl((s - 0.5) / 0.6));
  C.selloAnio(c, '1613', 330, 1290, 150, cl((s - 1.0) / 0.25)); C.selloAnio(c, '1657', 750, 1290, 150, cl((s - 1.45) / 0.25), 0.09);
};
// igual que C.rolloEn, con `v` como viñetas ya preparadas; entra la viñeta i (1..6) deslizando desde i-1
export function rolloCon(env, i, t, v) {
  const { ctx } = env;
  ctx.fillStyle = '#2B2019'; ctx.fillRect(0, 0, 1080, 1920);
  C.rollo.dibujar(ctx, { abierto: 1, avance: (i - 2) + C.rollo.avance(t, [0]), vinetas: v });
}
