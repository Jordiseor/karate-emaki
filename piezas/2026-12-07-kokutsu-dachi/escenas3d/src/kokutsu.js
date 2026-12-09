// Ayudas comunes de kokutsu-dachi (jefe de animación). Los tramos IMPORTAN de aquí; lo que falte, lo definen en su plano y lo apuntan en plan.md.
import { crearEscenario, util as U } from '../../../../animacion/3d/escenario.js';
import { Karateka3D, cargarPoses, mezclar } from '../../../../animacion/3d/karateka3d.js';
import { overlay } from '../../../../animacion/3d/overlay2d.js';
export { U, mezclar, overlay };
export const TINTA = '#1A1A1A', PAPEL = '#F4EFE6', ROJO = '#C8102E', GRIS = '#8A847A';

// Defensor único: cinturón VERDE, dōjō de madera, de frente (rumbo 0). Perfil: k.colocar(0,0,90).
export function iniciar({ rumbo = 90 } = {}) {
  const ctx = document.getElementById('c').getContext('2d');
  const esc = crearEscenario({ escala: 0.5 });
  if (esc.escena.fog) { esc.escena.fog.near = 40; esc.escena.fog.far = 120; }
  const P = cargarPoses(['kokutsu-dachi','kokutsu-dachi-rodilla-cerrada']);
  const k = new Karateka3D({ cinturon: 'verde' }); esc.escena.add(k.raiz); k.colocar(0, 0, rumbo); k.cara({});
  return { ctx, esc, P, k };
}
export const CAM = {
  frontal: { centro: [0, 0.95, 0], distancia: 7, azimut: 0, elevacion: 3, fov: 26 },
  cenital: { centro: [0, 0.45, 0.15], distancia: 7, azimut: 0, elevacion: 60, fov: 26 },   // 85° tapa los pies: 60° (README 2026-12-04)
  piernas: { centro: [0, 1.15, 0], distancia: 5.8, azimut: 0, elevacion: 3, fov: 26 },
  perfil:  { centro: [0.1, 0.95, 0], distancia: 7.2, azimut: 0, elevacion: 3, fov: 26 },
};
export function camara(esc, a, b = a, f = 0) {
  const g = (n) => Array.isArray(a[n]) ? a[n].map((v, i) => U.lerp(v, b[n][i], f)) : U.lerp(a[n], b[n], f);
  esc.orbita({ centro: g('centro'), distancia: g('distancia'), azimut: g('azimut'), elevacion: g('elevacion'), fov: g('fov') });
}
let _V3 = null;
export function proy(esc, k, x, y, z) { _V3 = _V3 || k.raiz.position.constructor; return esc.proyectar(new _V3(x, y, z)); }
// Punto del cuerpo (nombre de k.punto) → píxel; y opcional para forzar altura (p. ej. suelo).
export function pxP(esc, k, nombre, y = null) { const p = k.punto(nombre); return proy(esc, k, p.x, y === null ? p.y : y, p.z); }

export function flecha2D(ctx, x0, y0, x1, y1, { grosor = 14, color = ROJO, alfa = 1, prog = 1 } = {}) {
  if (prog <= 0) return;
  const x = U.lerp(x0, x1, prog), y = U.lerp(y0, y1, prog), a = Math.atan2(y - y0, x - x0), s = grosor * 2.6;
  ctx.save(); ctx.globalAlpha = alfa; ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = grosor; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x - Math.cos(a) * s * 0.6, y - Math.sin(a) * s * 0.6); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a + 2.6) * s, y + Math.sin(a + 2.6) * s); ctx.lineTo(x + Math.cos(a - 2.6) * s, y + Math.sin(a - 2.6) * s); ctx.closePath(); ctx.fill();
  ctx.restore();
}
export function punteada(ctx, x0, y0, x1, y1, { grosor = 8, color = TINTA, alfa = 1, trazo = [26, 20] } = {}) {
  ctx.save(); ctx.globalAlpha = alfa; ctx.strokeStyle = color; ctx.lineWidth = grosor; ctx.lineCap = 'round'; ctx.setLineDash(trazo);
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore();
}
// Cuadro «No alineado» (aspa roja) / «Alineado» (visto rojo). estado 0 = no alineado, 1 = alineado; mezcla = fundido entre ambos. Zona: y 1330–1530.
export function cuadro(ctx, estado = 0, { alfa = 1, x = 540, y = 1400, w = 640, h = 170 } = {}) {
  ctx.save(); ctx.globalAlpha = alfa;
  ctx.fillStyle = 'rgba(244,239,230,0.96)'; ctx.fillRect(x - w / 2, y, w, h);
  ctx.strokeStyle = TINTA; ctx.lineWidth = 8; ctx.strokeRect(x - w / 2, y, w, h);
  ctx.fillStyle = TINTA; ctx.textAlign = 'center'; ctx.font = '700 72px Arial, sans-serif';
  const ok = estado >= 0.5; ctx.fillText(ok ? 'Alineado' : 'No alineado', x + 50, y + 112);
  ctx.strokeStyle = ROJO; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  const cx = x - w / 2 + 80, cy = y + h / 2;
  if (ok) { ctx.moveTo(cx - 34, cy + 2); ctx.lineTo(cx - 8, cy + 30); ctx.lineTo(cx + 38, cy - 30); }
  else { ctx.moveTo(cx - 32, cy - 32); ctx.lineTo(cx + 32, cy + 32); ctx.moveTo(cx + 32, cy - 32); ctx.lineTo(cx - 32, cy + 32); }
  ctx.stroke(); ctx.restore();
}
export function tarjeta(ctx, t, lineas, o = {}) { overlay.tarjeta(ctx, t, { lineas: [].concat(lineas), t0: -1, t1: 99, size: 84, y: 290, ...o }); }
export const pequeno = (ctx, texto, o = {}) => overlay.letraPequena(ctx, texto, o);
// ---- Assets propios de kokutsu-dachi ----
// Pose con f = cierre de la rodilla trasera (0 correcta, 1 error). Pies fijos.
export const kokutsu = (P, f) => mezclar(P['kokutsu-dachi'], P['kokutsu-dachi-rodilla-cerrada'], f);
export const PERFIL = { centro: [0.1, 0.95, 0], distancia: 7.2, azimut: 0, elevacion: 3, fov: 26 };
export const CENITAL = { centro: [0, 0.3, 0], distancia: 7, azimut: 0, elevacion: 85, fov: 26 };
export const FRONTAL34 = { centro: [0, 0.75, 0], distancia: 6.2, azimut: 35, elevacion: 3, fov: 26 };

// Barra de peso 2D bajo los pies. p = proporción de peso ATRÁS (0..1). El karateka mira a la derecha:
// ATRÁS = izquierda de pantalla, DELANTE = derecha. Relleno rojo de izquierda al marcador (o gris si gris:true). Sin cifras.
// o: { y=1540, w=800, x=540, alfa=1, gris=false, grosor=44, etiquetas=true }
export function barraPeso(ctx, p, o = {}) {
  const { y = 1540, w = 800, x = 540, alfa = 1, gris = false, grosor = 44, etiquetas = true } = o;
  const x0 = x - w / 2, mx = x0 + w * Math.min(1, Math.max(0, p)), col = gris ? GRIS : ROJO;
  ctx.save(); ctx.globalAlpha = alfa;
  ctx.fillStyle = 'rgba(244,239,230,0.92)'; ctx.fillRect(x0 - 24, y - grosor / 2 - 70, w + 48, grosor + 100);
  ctx.fillStyle = col; ctx.fillRect(x0, y - grosor / 2, mx - x0, grosor);
  ctx.strokeStyle = TINTA; ctx.lineWidth = 6; ctx.strokeRect(x0, y - grosor / 2, w, grosor);
  ctx.beginPath(); ctx.moveTo(x, y - grosor / 2); ctx.lineTo(x, y + grosor / 2); ctx.stroke();   // centro 50/50 de referencia
  ctx.fillStyle = col; ctx.strokeStyle = TINTA; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(mx, y, grosor * 0.62, 0, 7); ctx.fill(); ctx.stroke();                // marcador
  if (etiquetas) { ctx.fillStyle = TINTA; ctx.font = '700 48px Arial, sans-serif'; ctx.textAlign = 'left'; ctx.fillText('atrás', x0, y - grosor / 2 - 16);
    ctx.textAlign = 'right'; ctx.fillText('delante', x0 + w, y - grosor / 2 - 16); }
  ctx.restore();
}
// Oscilación del marcador (plano 1): sin-wave determinista entre a y b, periodo T s.
export const oscila = (t, a = 0.25, b = 0.85, T = 1.4) => a + (b - a) * (0.5 + 0.5 * Math.sin((t / T) * 2 * Math.PI - 1.2));
// Sello «guía» (plano 3 y 9): rectángulo de tinta inclinado, texto 84.
export function selloGuia(ctx, p = 1, { x = 540, y = 1250, texto = 'guía' } = {}) {
  if (p <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(-0.06); ctx.scale(1 + 0.25 * (1 - p), 1 + 0.25 * (1 - p)); ctx.globalAlpha = Math.min(1, p * 2);
  ctx.fillStyle = 'rgba(244,239,230,0.94)'; ctx.fillRect(-190, -70, 380, 140); ctx.strokeStyle = TINTA; ctx.lineWidth = 10; ctx.strokeRect(-190, -70, 380, 140);
  ctx.fillStyle = TINTA; ctx.font = '700 84px Arial, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(texto, 0, 30); ctx.restore();
}
// Cruce rojo (aspa) centrado en (x,y), tamaño r, progreso p.
export function cruce(ctx, x, y, r = 70, p = 1, grosor = 22) {
  if (p <= 0) return; ctx.save(); ctx.strokeStyle = ROJO; ctx.lineWidth = grosor; ctx.lineCap = 'round';
  const a = Math.min(1, p * 2), b = Math.max(0, p * 2 - 1);
  ctx.beginPath(); ctx.moveTo(x - r, y - r); ctx.lineTo(x - r + 2 * r * a, y - r + 2 * r * a); ctx.stroke();
  if (b > 0) { ctx.beginPath(); ctx.moveTo(x + r, y - r); ctx.lineTo(x + r - 2 * r * b, y - r + 2 * r * b); ctx.stroke(); } ctx.restore();
}
// Flecha de la rodilla trasera (rodillaD) y flecha de la punta del pie trasero (puntaD) en píxeles; si se cruzan (f→1) la rodilla apunta hacia dentro.
// Devuelve { r, pie } con los puntos de pantalla para colocar el cruce. dx: sentido de pantalla «hacia dentro» (+1/-1, ver prueba).
export function flechasRodilla(ctx, esc, k, f, o = {}) {
  const { alfa = 1, dx = 1, largo = 150, prog = 1 } = o;
  const r = pxP(esc, k, 'rodillaD'), pie = pxP(esc, k, 'puntaD', 0.02), s = Math.sign(dx);
  flecha2D(ctx, pie.x, pie.y - 40, pie.x + s * largo * 0.6, pie.y - 40 - 10, { grosor: 18, alfa, prog });               // dirección del pie
  flecha2D(ctx, r.x, r.y, r.x - s * largo * (f * 1.1 - 0.15), r.y + 20 * f, { grosor: 22, alfa: alfa * Math.min(1, f * 3), prog });    // rodilla que cae hacia dentro
  return { r, pie };
}
// Fantasma gris de la rodilla correcta: círculo discontinuo en pantalla.
export function fantasmaRodilla(ctx, x, y, r = 54, alfa = 0.9) {
  ctx.save(); ctx.globalAlpha = alfa; ctx.strokeStyle = GRIS; ctx.lineWidth = 8; ctx.setLineDash([16, 12]); ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); ctx.restore();
}

// Barra de peso v2 (inequívoca): dos segmentos sin marcador. «atrás» (izq., rojo o gris) mide p·w; «delante» (der., claro) mide (1-p)·w.
// Con p=0,7 el rojo ocupa el 70 % y el claro el 30 %. Etiquetas fijas en los extremos, rotuladas dentro/encima de cada segmento.
// o: { y=1540, w=800, x=540, alfa=1, gris=false, grosor=52 }
export function barraPeso2(ctx, p, o = {}) {
  const { y = 1540, w = 800, x = 540, alfa = 1, gris = false, grosor = 52, fuente = 56 } = o;
  const x0 = x - w / 2, mx = x0 + w * Math.min(1, Math.max(0, p)), col = gris ? GRIS : ROJO, y0 = y - grosor / 2;
  ctx.save(); ctx.globalAlpha = alfa;
  ctx.fillStyle = 'rgba(244,239,230,0.92)'; ctx.fillRect(x0 - 24, y0 - (fuente + 22), w + 48, grosor + fuente + 38);
  ctx.fillStyle = col; ctx.fillRect(x0, y0, mx - x0, grosor);
  ctx.fillStyle = '#E3DACB'; ctx.fillRect(mx, y0, x0 + w - mx, grosor);
  ctx.strokeStyle = TINTA; ctx.lineWidth = 6; ctx.strokeRect(x0, y0, w, grosor);
  ctx.beginPath(); ctx.moveTo(mx, y0 - 6); ctx.lineTo(mx, y0 + grosor + 6); ctx.stroke();
  ctx.fillStyle = TINTA; ctx.font = `700 ${fuente}px Arial, sans-serif`;
  ctx.textAlign = 'left'; ctx.fillText('atrás', x0, y0 - 14); ctx.textAlign = 'right'; ctx.fillText('delante', x0 + w, y0 - 14);
  ctx.restore();
}
