// Ayudas de la v2 (planos 1-3). Reutiliza comun.js/notas2d.js de v1 sin tocarlos.
import * as C from '../../escenas3d/src/comun.js';
import { crearCinturonSuelto } from '../../../../animacion/3d/judo3d.js';
export * from '../../escenas3d/src/comun.js';
export { crearCinturonSuelto };
export const DUR2 = [3.5, 3.5, 3.5, 3.0, 4.0];
export const CABECERA = 'Notas de un cinturón blanco';
// marco con cabecera fija (50 px) y devuelve la hoja
export function hojaConCabecera(ctx, o = {}) {
  const hoja = C.N.marco(ctx, o);
  C.N.escribir(ctx, hoja, CABECERA, { y: 92, size: 50, p: 1, color: '#6B655B', x: hoja.margenX - 24 });
  return hoja;
}
// nota: lineas ya partidas, y de cada una en el renglón (260, 370…)
export function nota(ctx, hoja, lineas, p, t, y0 = 260) {
  C.N.escribirLineas(ctx, hoja, lineas, { p, y: y0, paso: 110, size: 72, cursor: 1, t, cursorFinal: true });
}
export function ponerSinCinturon(k, v) { for (const n of ['cinturon', 'nudo', 'lazo', 'colaI', 'colaD']) if (k.partes[n]) k.partes[n].visible = v; }
