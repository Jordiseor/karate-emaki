// Utilidades del tramo C (planos 7-11) de «Itosu». Solo 2D/ayudas; no toca itosu.js.
import { Karateka3D } from '../../../../animacion/3d/karateka3d.js';
import { overlay } from '../../../../animacion/3d/overlay2d.js';
export const TINTA = '#1A1A1A', PAPEL = '#F4EFE6', ROJO = '#C8102E';
// Silueta de tinta con banda de papel en el cinturón (no existe asset: se resuelve aquí).
export function siluetaCinturon(esc, banda = PAPEL) {
  const k = new Karateka3D({ cinturon: 'negro' }); k.silueta(TINTA);
  const c = k.partes && k.partes.cinturon; if (c) c.material = c.material.clone(), c.material.color.set(banda);
  esc.escena.add(k.raiz); return k;
}
// Tarjeta de texto del storyboard (>= 48 px, zona segura). [r]..[/r] = rojo.
export const tarjeta = (ctx, t, lineas, t0, o = {}) => overlay.tarjeta(ctx, t, Object.assign({ lineas, t0, y: 300, size: 84 }, o));
export const f2t = (f) => f / 30;
