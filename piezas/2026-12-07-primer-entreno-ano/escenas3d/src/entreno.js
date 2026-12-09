// KARATE EMAKI · assets de «primer entreno del año» (calentamos un poco). Todo determinista (solo depende de T global en s).
// Se dibuja en 2D DESPUÉS de esc.dibujar(ctx). Rojo #C8102E SOLO en el contador (y «POV» de portada, según storyboard).
import { crearEscenario, util as U } from '../../../../animacion/3d/escenario.js';
import { Karateka3D, cargarPoses, mezclar } from '../../../../animacion/3d/karateka3d.js';
import { overlay } from '../../../../animacion/3d/overlay2d.js';
import { gotaSudor } from '../../../../animacion/3d/seiza2d.js';
import { mezclarCara } from '../../../../animacion/3d/logo3d.js';
export { U, overlay, gotaSudor, mezclarCara, mezclar };
export const ROJO = '#C8102E', TINTA = '#1A1A1A', PAPEL = '#F4EFE6';
export const FPS = 30, TOTAL = 20;
// Planos: inicio/fin en segundos (storyboard) y en fotogramas. Tramo A = 1-5, B = 6-10.
export const PLANOS = [null, [0, 2.8], [2.8, 4.8], [4.8, 6.8], [6.8, 8.6], [8.6, 10.6], [10.6, 12.4], [12.4, 14.8], [14.8, 17.0], [17.0, 18.6], [18.6, 20.0]];
export const CAMS = {
  medio:  { centro: [0, 1.65, 0], distancia: 3.6, azimut: 0, elevacion: 2, fov: 26 },     // planos 1, 9, 10 (medio cuerpo frontal)
  cerca:  { centro: [0, 1.5, 0], distancia: 3.0, azimut: 0, elevacion: 2, fov: 26 },      // plano 2
  entero: { centro: [0, 0.95, 0], distancia: 7, azimut: 0, elevacion: 3, fov: 26 },       // 3, 5, 8
  tres4:  { centro: [0, 0.95, 0], distancia: 7, azimut: 40, elevacion: 3, fov: 26 },      // 4
  perfil: { centro: [0, 0.95, 0], distancia: 7, azimut: 90, elevacion: 3, fov: 26 },      // 5, 6
  sensei: { centro: [0, 1.1, 0.5], distancia: 6, azimut: 180, elevacion: 3, fov: 28 },    // 7: cámara DETRÁS del alumno (alumno de espaldas, sensei al fondo)
};
export const CARAS = {
  seguro:    { sonrisa: 1, cejas: 1 },                         // planos 1 y 10 (idénticos)
  aguanta:   { sonrisa: 0.8, cejas: 0.3 },                     // 4
  tiembla:   { sonrisa: 0.5, cejas: -0.3 },                    // 6
  jadea:     { ojos: 1, sonrisa: 0, cejas: -0.4 },             // 8
  resignada: { torcida: 0.6, sonrisa: 0.5, cejas: -0.2 },      // 9
};
export function crearToma(o = {}) {
  const esc = crearEscenario({ escala: o.escala ?? 0.5 });
  const P = cargarPoses();
  const k = new Karateka3D({ cinturon: 'naranja' }); esc.escena.add(k.raiz); k.colocar(0, 0, 0);
  let sensei = null;
  if (o.sensei) { sensei = new Karateka3D({ cinturon: 'negro' }); esc.escena.add(sensei.raiz); sensei.colocar(0, -2.4, 180); sensei.raiz.visible = false; sensei.aplicarPose(P.neutra); sensei.cara({ sonrisa: 0.15 }); }
  return { esc, k, P, sensei };
}
// Trote en el sitio: neutra + rebote y balanceo de brazos (sin pose nueva). v = intensidad 0..1.
export function trote(k, P, T, v = 1) {
  const ph = T * 2 * Math.PI * 2.6, rebote = Math.abs(Math.sin(ph / 2));
  const bal = Math.sin(ph / 2) * 28 * v, pose = { ...P.neutra };
  pose.brazoD = { ...(P.neutra.brazoD || {}), adelante: (P.neutra.brazoD?.adelante || 0) + bal, flex: 60 };
  pose.brazoI = { ...(P.neutra.brazoI || {}), adelante: (P.neutra.brazoI?.adelante || 0) - bal, flex: 60 };
  k.aplicarPose(pose, { suelo: true }); k.raiz.position.y = 0.07 * v * rebote;
}
// Sentadilla: f 0 (de pie) .. 1 (abajo). periodo en s.
export function sentadilla(k, P, T, periodo = 1.2) {
  const f = U.easeInOut(0.5 - 0.5 * Math.cos(2 * Math.PI * T / periodo));
  k.aplicarPose(mezclar(P.neutra, P['en-cuclillas-medio'], f), { suelo: true }); return f;
}
// Contador rojo mm:ss. Valor en segundos: sube lento y acelera; no representa ningún dato.
export function valorContador(T) { return T < 4.8 ? 0 : Math.floor(((T - 4.8) ** 1.5) * 9); }
// o: { x: 760, y: 330, size: 84, alfa, tam: 1 (escala; crece en plano 8), girando: 0..1 (cifras que giran) }
export function contador(ctx, T, o = {}) {
  const s = Math.max(72, (o.size ?? 84) * (o.tam ?? 1)), v = valorContador(T), g = o.girando ?? 0;
  const dig = (n) => String(n).padStart(2, '0'), gi = (i) => String((Math.floor(T * 31 + i * 7) * 13) % 10);
  const txt = g > 0.5 ? `${gi(1)}${gi(2)}:${gi(3)}${gi(4)}` : `${dig(Math.floor(v / 60) % 100)}:${dig(v % 60)}`;
  ctx.save(); ctx.globalAlpha = o.alfa ?? 1; ctx.font = `700 ${s}px "DejaVu Sans Mono", monospace`;
  const w = ctx.measureText(txt).width + s * 0.7, h = s * 1.4, x0 = Math.min(1010 - w, (o.x ?? 1010) - w), y0 = (o.y ?? 330) - h / 2;
  ctx.shadowColor = 'rgba(26,26,26,0.3)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6;
  ctx.beginPath(); ctx.roundRect(x0, y0, w, h, s * 0.25); ctx.fillStyle = PAPEL; ctx.fill(); ctx.shadowColor = 'transparent'; ctx.lineWidth = 6; ctx.strokeStyle = TINTA; ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = ROJO; ctx.fillText(txt, x0 + w / 2, y0 + h / 2 + s * 0.04);
  ctx.restore();
}
// Tarjeta de texto (una a la vez): tinta sobre franja papel, ≥72 px, zona segura. t = local en s. linea(s) [r]…[/r] NO usar (rojo solo en contador).
export function tarjeta(ctx, t, lineas, o = {}) { return overlay.tarjeta(ctx, t, { lineas, t0: o.t0 ?? 0, t1: o.t1 ?? 99, size: o.size ?? 84, y: o.y ?? 1150 }); }
// Nube de dibujo con n turrones (iconos: rectángulo de turrón con tira de papel). Sin cifras. (x, y) centro de la nube. p 0..1 aparición.
export function nubeTurrones(ctx, x, y, p, o = {}) {
  if (p <= 0) return; const s = o.size ?? 1, n = o.n ?? 10, e = U.easeOut ? U.easeOut(Math.min(1, p)) : p;
  ctx.save(); ctx.translate(x, y - (1 - e) * 40); ctx.scale(s * (0.6 + 0.4 * e), s * (0.6 + 0.4 * e)); ctx.globalAlpha = Math.min(1, p * 2);
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = TINTA; ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.beginPath();
  [[-240, 40, 90], [-170, -60, 90], [-40, -110, 100], [110, -80, 95], [225, -10, 90], [210, 80, 80], [60, 120, 90], [-100, 115, 90]].forEach(([cx, cy, r]) => { ctx.moveTo(cx + r, cy); ctx.arc(cx, cy, r, 0, 6.2832); });
  ctx.fill(); ctx.stroke(); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(0, 0, 175, 0, 6.2832); ctx.fill(); // relleno liso interior
  for (let i = 0; i < n; i++) { // dos filas de 5
    const c = i % 5, r = Math.floor(i / 5), tx = -200 + c * 100, ty = -35 + r * 80;
    ctx.save(); ctx.translate(tx, ty); ctx.rotate(((i * 37) % 11 - 5) * 0.012);
    ctx.fillStyle = '#E9D7B0'; ctx.fillRect(-38, -24, 76, 48); ctx.strokeRect(-38, -24, 76, 48);
    ctx.fillStyle = '#C9A46A'; ctx.fillRect(-38, -24, 76, 12); ctx.restore();
  }
  ctx.restore();
}
// Charco de sudor de dibujo (elipse azulada) bajo los pies. (x, y) = centro; p 0..1 crece.
export function charco(ctx, x, y, p) {
  if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(1, 0.28);
  const g = ctx.createLinearGradient(0, -300, 0, 300); g.addColorStop(0, '#D9ECF5'); g.addColorStop(1, '#8FBFD6');
  ctx.beginPath(); ctx.arc(0, 0, 330 * p, 0, 6.2832); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 14; ctx.strokeStyle = TINTA; ctx.stroke(); ctx.restore();
}
// Sudor en la cabeza (gotas ancladas a la sien). nivel 0..3: nº de gotas. Ancla con esc.proyectar(k.punto('cabeza')).
export function sudor(ctx, esc, k, T, nivel, o = {}) {
  const c = esc.proyectar(k.punto('cabeza')), s = o.size ?? 72;
  const pos = [[-1.5, 0.2], [1.5, 0.0], [1.35, -1.0]];
  for (let i = 0; i < Math.min(3, nivel); i++) gotaSudor(ctx, c.x + pos[i][0] * (o.radio ?? 100), c.y + pos[i][1] * (o.radio ?? 100), T, { size: s, ciclo: 1.1 + 0.2 * i, t0: i * 0.37, caida: 140 });
}
// Portada / plano 1 y 10: «POV» pequeño (rojo) + «CALENTAMOS UN POCO» en 3 líneas sobre franja papel (tercio superior), ≥120 px.
// portada: true añade franja y «POV»; en el plano 1 normal usa tarjeta(ctx,t,'POV: calentamos un poco.')
export function titularPortada(ctx) {
  ctx.save(); ctx.fillStyle = 'rgba(244,239,230,0.92)'; ctx.fillRect(0, 270, 1080, 560);
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '900 80px "Noto Sans","DejaVu Sans",sans-serif'; ctx.fillStyle = ROJO; ctx.fillText('POV', 540, 330);
  ctx.font = '900 140px "Noto Sans","DejaVu Sans",sans-serif'; ctx.fillStyle = TINTA;
  ['CALENTAMOS', 'UN', 'POCO'].forEach((l, i) => ctx.fillText(l, 540, 470 + i * 150));
  ctx.restore();
}
