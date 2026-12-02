// Retoque 4: el destello 2D aclaraba las siluetas oscuras con bordes duros (parche en la pierna).
// Dibuja el destello y devuelve a su valor original los píxeles oscuros (la silueta de tinta).
import * as C from './podio.js';
export function destelloSeguro(ctx, x, y, r, t, o) {
  const W = 1080, H = 1920, ant = ctx.getImageData(0, 0, W, H);
  C.destello(ctx, x, y, r, t, o);
  const nue = ctx.getImageData(0, 0, W, H), a = ant.data, n = nue.data;
  for (let i = 0; i < a.length; i += 4) {
    const l = a[i] * 0.3 + a[i + 1] * 0.6 + a[i + 2] * 0.1;
    if (l < 85) { const k = Math.min(1, (85 - l) / 25); n[i] += (a[i] - n[i]) * k; n[i + 1] += (a[i + 1] - n[i + 1]) * k; n[i + 2] += (a[i + 2] - n[i + 2]) * k; }
  }
  ctx.putImageData(nue, 0, 0);
}
