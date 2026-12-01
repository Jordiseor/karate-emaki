// Ayudas del tramo B (planos 6-9). No modifica podio.js.
import * as C from './podio.js';
export function nuevo({ suelo = 'madera', escala = 0.5 } = {}) {
  const esc = C.crearEscenario({ escala, suelo, fondo: 'degradado' });
  if (esc.escena.fog) { esc.escena.fog.near = 16; esc.escena.fog.far = 60; }
  return esc;
}
// Atenúa las luces de esc por un factor f (guarda las intensidades originales la primera vez)
export function luz(esc, f) {
  for (const [n, l] of Object.entries(esc.luces)) { if (!l || l.intensity === undefined) continue; if (l.userData.i0 === undefined) l.userData.i0 = l.intensity; l.intensity = l.userData.i0 * f; }
}
