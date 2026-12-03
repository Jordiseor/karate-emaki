// Ayudas comunes de obi-suelto (jefe de animación). El tramo A IMPORTA de aquí y NO lo edita; lo que le falte, lo define en su plano y lo apunta en plan.md.
import { crearEscenario, util as U } from '../../../../animacion/3d/escenario.js';
import { Karateka3D, cargarPoses, mezclar } from '../../../../animacion/3d/karateka3d.js';
import { crearObi } from '../../../../animacion/3d/obi3d.js';
import { overlay } from '../../../../animacion/3d/overlay2d.js';
export { U, mezclar, overlay, crearObi };
export const TINTA = '#1A1A1A', PAPEL = '#F4EFE6', ROJO = '#C8102E';
export const CINTURON = 'blanco';          // el mismo en TODA la pieza

// Un karateka de frente (rumbo 0), dōjō de madera, escala 0,5, obi 3D blanco atado (p = 0).
export function iniciar({ suelo = 'madera', rumbo = 0 } = {}) {
  const ctx = document.getElementById('c').getContext('2d');
  const esc = crearEscenario({ escala: 0.5, suelo });
  const P = cargarPoses();
  const k = new Karateka3D({ cinturon: CINTURON }); esc.escena.add(k.raiz); k.colocar(0, 0, rumbo); k.cara({});
  const obi = crearObi(k, { color: CINTURON }); esc.escena.add(obi.raiz);
  if (esc.escena.fog) { esc.escena.fog.near = 14; esc.escena.fog.far = 40; }   // la niebla por defecto lava al karateka a 9 m
  return { ctx, esc, P, k, obi };
}

// Cámaras (karateka de frente, rumbo 0, azimut 0). Reencuadre: camara(esc, a, b, f).
export const CAM = {
  general: { centro: [0, 1, 0], distancia: 9, azimut: 0, elevacion: 3, fov: 28 },     // planos 1 y 6 (bucle)
  nudo:    { centro: [0, 0.98, 0], distancia: 2.6, azimut: 0, elevacion: 4, fov: 22 }, // planos 2 y 4 (más cerca)
  tres4:   { centro: [0, 1.05, 0], distancia: 7, azimut: 25, elevacion: 3, fov: 26 },  // plano 3
  medio:   { centro: [0, 1.05, 0], distancia: 7, azimut: 0, elevacion: 3, fov: 26 },   // plano 5
};
export function camara(esc, a, b = a, f = 0) {
  const g = (n) => Array.isArray(a[n]) ? a[n].map((v, i) => U.lerp(v, b[n][i], f)) : U.lerp(a[n], b[n], f);
  esc.orbita({ centro: g('centro'), distancia: g('distancia'), azimut: g('azimut'), elevacion: g('elevacion'), fov: g('fov') });
}
export const mz = (P) => (a, b, f) => mezclar(typeof a === 'string' ? P[a] : a, typeof b === 'string' ? P[b] : b, f);

// Saludo inicial (plano 1, t en s desde 0): rei en t = 0 (= fotograma final del plano 6), mantiene y se incorpora a pies-juntos.
export function saludoInicial(P, t) { return mezclar(P.rei, P['pies-juntos'], U.easeInOut(U.prog(t, 0.45, 1.2))); }

// Elementos 2D
export function tarjeta(ctx, t, lineas, o = {}) { overlay.tarjeta(ctx, t, { lineas: [].concat(lineas), t0: 0, t1: 3, size: 84, y: 330, ...o }); }
export const pequeno = (ctx, texto, o = {}) => overlay.letraPequena(ctx, texto, o);
