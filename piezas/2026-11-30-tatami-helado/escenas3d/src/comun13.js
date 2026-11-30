// Ayudas de los planos 1-3 de tatami-helado (el animador de 4-6 no lo edita; puede importar de aquí CAM0/POSE0/escarcha/termometro).
import { crearEscenario, util as U } from '../../../../animacion/3d/escenario.js';
import { Karateka3D, cargarPoses, mezclar, espejo } from '../../../../animacion/3d/karateka3d.js';
import { ponerPose, temblar } from '../../../../animacion/3d/seiza3d.js';
import { overlay } from '../../../../animacion/3d/overlay2d.js';
export { U, mezclar, espejo, ponerPose, temblar, overlay };
export const TINTA = '#1A1A1A', PAPEL = '#F4EFE6';

export function iniciar({ rumbo = 0 } = {}) {
  const ctx = document.getElementById('c').getContext('2d');
  const esc = crearEscenario({ escala: 0.5, suelo: 'tatami' });
  const P = cargarPoses();
  const k = new Karateka3D({ cinturon: 'blanco' }); esc.escena.add(k.raiz); k.colocar(0, 0, rumbo);
  if (esc.escena.fog) { esc.escena.fog.near = 16; esc.escena.fog.far = 60; }
  return { ctx, esc, P, k };
}

// ENCUADRE DE BUCLE (fotograma 0 del plano 1 = último del plano 6): karateka en (0,0) rumbo 0, pose pie-en-el-aire a secas, cámara baja.
export const CAM0 = { desde: [-2.5, 0.9, 6.0], hacia: [0, 1.0, 0], fov: 30 };
// Pose inicial del bucle: pie-en-el-aire con el pie más alto (muslo 62°, rodilla 95°) para que se lea en el aire. Plano 6 debe acabar en ESTA pose.
export function poseAire(P, f = 0) { const q = structuredClone(P['pie-en-el-aire']); q.piernaD.adelante = 62; q.rodillaD = 95; return f ? mezclar(q, P.neutra, f) : q; }
export const camBucle = (esc) => esc.mirar(CAM0.desde, CAM0.hacia, CAM0.fov);
export const caraFrio = (k, o = {}) => k.cara({ cejas: -0.6, sonrisa: 0.2, ojos: 0.6, ...o });

// Escarcha 2D sobre un punto 3D (planta). p 0..1 = cuánto ha crecido. Blanco hueso con trazo de tinta (nada de azul de fuera de marca).
export function escarcha(ctx, esc, k, nombres, p, t, { r = 62 } = {}) {
  if (p <= 0) return;
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  nombres.forEach((n, j) => {
    const pa = [].concat(n).map((m) => k.punto(m)); const v = pa[0].clone(); for (let i = 1; i < pa.length; i++) v.add(pa[i]); v.multiplyScalar(1 / pa.length); const q = esc.proyectar(v); const s = r * p;
    ctx.fillStyle = 'rgba(240,244,244,0.92)'; ctx.strokeStyle = TINTA; ctx.lineWidth = 5;
    ctx.beginPath();
    for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2, rr = s * (i % 2 ? 0.62 : 1.0 + 0.15 * Math.sin(i * 2.3 + j)); const x = q.x + Math.cos(a) * rr, y = q.y + Math.sin(a) * rr * 0.8; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.lineWidth = 4; ctx.strokeStyle = TINTA;
    for (let i = 0; i < 3; i++) { const a = i * 2.1 + j; ctx.beginPath(); ctx.moveTo(q.x - Math.cos(a) * s * 0.5, q.y - Math.sin(a) * s * 0.4); ctx.lineTo(q.x + Math.cos(a) * s * 0.5, q.y + Math.sin(a) * s * 0.4); ctx.stroke(); }
    const b = 0.5 + 0.5 * Math.sin(t * 6 + j * 2); // destello
    ctx.fillStyle = '#FFFFFF'; ctx.globalAlpha = 0.6 + 0.4 * b; ctx.beginPath(); ctx.arc(q.x + s * 0.3, q.y - s * 0.3, 7 * p, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
  });
  ctx.restore();
}

// Vaho junto a un punto (x,y píxeles)
export function vaho(ctx, x, y, t, a0 = 1) {
  ctx.save();
  for (let i = 0; i < 3; i++) {
    const u = ((t * 0.9) + i / 3) % 1, a = Math.sin(Math.PI * u) * 0.75 * a0;
    ctx.globalAlpha = a; ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = TINTA; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(x + 70 * u + i * 12, y - 90 * u, 22 + 30 * u, 0, 7); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}

// «brrr»: 3 rayitas de tinta a cada lado de (x,y), vibrando
export function brrr(ctx, x, y, t, a = 1) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = TINTA; ctx.lineWidth = 9; ctx.lineCap = 'round';
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
    const vib = Math.sin(t * 38 + i * 2) * 5, xx = x + s * (190 + i * 26) + vib;
    ctx.beginPath(); ctx.moveTo(xx, y - 120 + i * 80); ctx.lineTo(xx + s * 4, y - 60 + i * 80); ctx.stroke();
  }
  ctx.restore();
}

// Termómetro 2D de tinta, sin cifras ni escala. nivel 1 (lleno) … 0 (abajo). Mercurio en tinta; sin rojo.
export function termometro(ctx, nivel, t, { x = 905, y = 560, h = 560, alfa = 1 } = {}) {
  if (alfa <= 0) return;
  ctx.save(); ctx.globalAlpha = alfa;
  const w = 56, bx = x, by = y + h + 40, rb = 54;
  ctx.fillStyle = 'rgba(244,239,230,0.95)'; ctx.strokeStyle = TINTA; ctx.lineWidth = 9; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.roundRect(x - w / 2, y, w, h + 10, w / 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(bx, by, rb, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = TINTA;
  ctx.beginPath(); ctx.arc(bx, by, rb - 14, 0, 7); ctx.fill();
  const alto = 40 + (h - 60) * nivel + Math.sin(t * 30) * 1.5 * (1 - nivel);
  ctx.fillRect(x - 11, y + h + 20 - alto, 22, alto + 30);
  for (let i = 0; i < 4; i++) { const yy = y + 50 + i * (h - 100) / 3; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x + w / 2 + 8, yy); ctx.lineTo(x + w / 2 + 34, yy); ctx.stroke(); }
  ctx.restore();
}
