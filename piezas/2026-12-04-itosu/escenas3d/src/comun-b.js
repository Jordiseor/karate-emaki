// Utilidades comunes del tramo B (planos 1-6) de «Itosu». No toca itosu.js.
import { crearEscenario, util as U } from '../../../../animacion/3d/escenario.js';
import { cargarPoses, mezclar } from '../../../../animacion/3d/karateka3d.js';
import { overlay } from '../../../../animacion/3d/overlay2d.js';
import { THREE, crearMaestro, anadirMaestro } from '../../../../animacion/3d/historia3d.js';
import * as I from './itosu.js';
export { U, mezclar, overlay, THREE, crearMaestro, anadirMaestro, I };
export const FPS = 30;
export function iniciar(o = {}) {
  const ctx = document.getElementById('c').getContext('2d');
  const esc = crearEscenario({ escala: o.escala ?? 0.5, fondo: 'degradado' });
  const P = cargarPoses(); I.fondoPapel(esc, o.fondo || {});
  return { esc, P, ctx };
}
// Tarjeta con golpe de entrada (pop 7 fotogramas: 0.55 -> 1.1 -> 1) en el fotograma f0. Sin pop si o.fijo.
export function pop(ctx, f, f0, o) {
  const a = (f - f0) / 7; if (a < 0) return;
  const p = Math.min(1, a), s = o.fijo ? 1 : (p < 0.65 ? 0.55 + 0.55 * (p / 0.65) : 1.1 - 0.1 * ((p - 0.65) / 0.35));
  const yc = (o.y ?? 400) + (o.size || 84) * (o.lineas.length || 1) * 0.6;
  ctx.save(); ctx.translate(540, yc); ctx.scale(s, s); ctx.translate(-540, -yc);
  overlay.texto(ctx, Object.assign({ size: 84 }, o, { alpha: o.fijo ? 1 : Math.min(1, p * 1.6) })); ctx.restore();
}
export const lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
// plano de lienzo 2D dentro de la escena 3D (no le afecta la niebla)
export function planoTextura(esc, c, ancho, alto) {
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(ancho, alto), new THREE.MeshBasicMaterial({ map: t, transparent: true, fog: false, depthWrite: false }));
  esc.escena.add(m); return m;
}
// silueta de maestro con color propio
export function maestroColor(esc, color) { return anadirMaestro(esc, crearMaestro({ silueta: color })); }
// pose del maestro con cabeceo (a 0..1)
export function conAsentir(P, base, a) { const b = P[base]; return Object.assign({}, b, { nombre: base, cabeza: { inclina: (b.cabeza?.inclina || 0) + 22 * a }, tronco: { inclina: (b.tronco?.inclina || 0) + 4 * a } }); }
export const bump = (f, f0, up, down) => f < f0 ? 0 : f < f0 + up ? U.clamp((f - f0) / up, 0, 1) : U.clamp(1 - (f - f0 - up) / down, 0, 1);
