// KARATE EMAKI · examen-minuto · convenciones comunes de los 7 planos (importar desde src/plano-NN.html).
import { crearEscenario, util as U } from '../../../../animacion/3d/escenario.js';
import { Karateka3D, cargarPoses, mezclar, espejo } from '../../../../animacion/3d/karateka3d.js';
import { CARAS_SEIZA, ponerPose, temblar, levantarse, mezclarCara } from '../../../../animacion/3d/seiza3d.js';
import { CARAS } from '../../../../animacion/3d/logo3d.js';
import { gotaSudor } from '../../../../animacion/3d/seiza2d.js';
import { overlay } from '../../../../animacion/3d/overlay2d.js';
import { burbuja, medir } from './burbujas.js';
export { U, mezclar, espejo, CARAS_SEIZA, ponerPose, temblar, levantarse, mezclarCara, CARAS, gotaSudor, overlay, burbuja, medir };

export const CINTURON = 'verde';           // fijo en los 7 planos (no negro; no dice grado)
export const TINTA = '#1A1A1A', PAPEL = '#F4EFE6', ROJO = '#C8102E';

export function iniciar() {
  const ctx = document.getElementById('c').getContext('2d');
  const esc = crearEscenario({ escala: 0.5 });              // dōjō cálido de siempre
  const P = cargarPoses();
  const k = new Karateka3D({ cinturon: CINTURON }); esc.escena.add(k.raiz);
  return { ctx, esc, P, k };
}

// Cámara del plano 1 (y base del 2): frontal, medio plano de la figura en seiza. zoom 1,0 → 1,15 (plano 2) acerca la cámara.
export const SEIZA_CAM = { centro: [0, 0.92, 0], distancia: 5.6, elevacion: 3, fov: 26 };
export function camSeiza(esc, zoom = 1, o = {}) {
  const c = SEIZA_CAM; esc.orbita({ centro: o.centro || c.centro, distancia: c.distancia / zoom, azimut: o.azimut || 0, elevacion: c.elevacion, fov: c.fov });
}

// Primera burbuja (plano 1, y burbuja VACÍA del final del plano 7: misma posición, tamaño y cola => el bucle 7→1 sin salto).
export const BURBUJA1 = { x: 540, y: 585, lineas: ['¿Cuál era el', 'primer paso?'], size: 60, cola: [545, 790] };
