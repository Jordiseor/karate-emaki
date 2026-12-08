// Assets propios de «Diccionario del dōjō». Determinista: todo depende de t / p.
import { Karateka3D } from '../../../../animacion/3d/karateka3d.js';
import { util as U } from '../../../../animacion/3d/escenario.js';
export const COL = { tinta: '#1A1A1A', papel: '#F4EFE6', rojo: '#C8102E', gris: '#8A847A' };
const FUENTE = () => window.EMAKI.marca.fuente.titulo;
const pop = (p) => U.easeBack ? U.easeBack(U.clamp(p)) : U.clamp(p);

// Sensei (cinturón negro) y alumno (blanco). Sensei a la izquierda (x -0.9, mira a +x ligero), alumno a la derecha.
export function crearSensei(esc, o = {}) {
  const k = new Karateka3D({ cinturon: 'negro', peinado: 'corto', pelo: '#2A1E18' }); esc.escena.add(k.raiz);
  k.colocar(o.x ?? -0.9, o.z ?? 0, o.rumbo ?? 20); k.cara({ sonrisa: 0.3, cejas: 0.1 }); return k;
}
export function crearAlumnoBlanco(esc, o = {}) {
  const k = new Karateka3D({ cinturon: 'blanco', peinado: 'flequillo', pelo: '#4A3226' }); esc.escena.add(k.raiz);
  k.colocar(o.x ?? 0.9, o.z ?? 0, o.rumbo ?? -20); k.cara({ sonrisa: 0.2 }); return k;
}
export const CAM = {
  duo:    { centro: [0, 1.05, 0], distancia: 8.2, azimut: 0, elevacion: 3, fov: 42 },   // los dos de cuerpo entero (x ±0,9)
  sensei: { centro: [-0.9, 1.0, 0], distancia: 7.2, azimut: 0, elevacion: 3, fov: 26 }, // plano medio-entero del sensei
  alumno: { centro: [0.9, 1.0, 0], distancia: 7.2, azimut: 0, elevacion: 3, fov: 26 },
  fila:   { centro: [0, 1.0, -1.5], distancia: 14, azimut: 0, elevacion: 5, fov: 30 },
  pareja: { centro: [0, 1.0, 0], distancia: 8.5, azimut: 0, elevacion: 3, fov: 26 }      // rei lado a lado (x ±0,6)
};

// Bocadillo de cómic (papel, borde tinta) con cola hacia (colaX, colaY). p 0..1 (pop). o: { cx, cy, w, h, vacio, alfa }
export function bocadillo(ctx, p, o = {}) {
  if (p <= 0) return; const s = 0.6 + 0.4 * pop(p), w = (o.w ?? 560), h = (o.h ?? 190), cx = o.cx ?? 540, cy = o.cy ?? 420;
  ctx.save(); ctx.globalAlpha = (o.alfa ?? 1) * U.clamp(p * 4); ctx.translate(cx, cy); ctx.scale(s, s);
  ctx.fillStyle = COL.papel; ctx.strokeStyle = COL.tinta; ctx.lineWidth = 8; ctx.lineJoin = 'round';
  const tx = (o.colaX ?? cx) - cx, ty = (o.colaY ?? cy + 260) - cy;
  ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 56); ctx.fill(); ctx.stroke();
  ctx.beginPath(); const bx = Math.max(-w / 2 + 90, Math.min(w / 2 - 90, tx * 0.4));
  ctx.moveTo(bx - 34, h / 2 - 3); ctx.lineTo(tx * 0.85, ty * 0.85); ctx.lineTo(bx + 34, h / 2 - 3); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = COL.papel; ctx.fillRect(bx - 30, h / 2 - 12, 60, 14);
  if (o.vacio) { ctx.fillStyle = COL.gris; for (const dx of [-50, 0, 50]) { ctx.beginPath(); ctx.arc(dx, 0, 9, 0, 6.2832); ctx.fill(); } }
  ctx.restore();
}

// Texto con [r]rojo[/r] centrado en (x,y); size ≥ 72 (≥48 siempre). Devuelve el ancho.
function lineaRica(ctx, txt, x, y, size, peso = 900, alfa = 1) {
  const partes = txt.split(/(\[r\].*?\[\/r\])/g).filter(Boolean).map((s) => s.startsWith('[r]') ? { s: s.slice(3, -4), r: 1 } : { s });
  ctx.font = `${peso} ${size}px ${FUENTE()}`; const ws = partes.map((q) => ctx.measureText(q.s).width), W = ws.reduce((a, b) => a + b, 0);
  ctx.save(); ctx.globalAlpha = alfa; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; let xx = x - W / 2;
  partes.forEach((q, i) => { ctx.fillStyle = q.r ? COL.rojo : COL.tinta; ctx.fillText(q.s, xx, y); xx += ws[i]; }); ctx.restore(); return W;
}

// Tarjeta tipo diccionario. modo 'sensei': { orden:'Yoi', traduccion:'preparados' } → «[r]Yoi[/r] = preparados»
// modo 'tu': { oyes:'¿yo?' } → «Tú: ¿yo?» en tinta. modo 'cierre': { lineas:['Cada dōjō','lo dice distinto'] }.
// p 0..1 (entrada con pop ~9 fotogramas); y entre 250 y 1570 (centro de la tarjeta). Papel #F4EFE6, borde tinta, ≥72 px.
export function tarjetaDic(ctx, p, o = {}) {
  if (p <= 0) return; const size = o.size ?? 84, y = Math.max(330, Math.min(1500, o.y ?? 360)), s = 0.7 + 0.3 * pop(p);
  let l1, l2 = null, etiqueta = o.etiqueta;
  if (o.modo === 'sensei') l1 = `[r]${o.orden}[/r] = ${o.traduccion}`;
  else if (o.modo === 'tu') { l1 = `Tú: ${o.oyes}`; etiqueta = etiqueta ?? 'lo que oyes'; }
  else { l1 = o.lineas[0]; l2 = o.lineas[1] ?? null; }
  ctx.save(); ctx.font = `900 ${size}px ${FUENTE()}`;
  const w = Math.min(960, Math.max(...[l1, l2].filter(Boolean).map((q) => ctx.measureText(q.replace(/\[\/?r\]/g, '')).width)) + 90), h = (l2 ? 2 : 1) * size * 1.15 + 70;
  ctx.globalAlpha = U.clamp(p * 4); ctx.translate(540, y); ctx.scale(s, s);
  ctx.fillStyle = COL.papel; ctx.strokeStyle = COL.tinta; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 26); ctx.fill(); ctx.stroke();
  // lomo de diccionario: raya fina a la izquierda
  ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-w / 2 + 28, -h / 2 + 14); ctx.lineTo(-w / 2 + 28, h / 2 - 14); ctx.stroke();
  lineaRica(ctx, l1, 12, l2 ? -size * 0.55 : 0, size); if (l2) lineaRica(ctx, l2, 12, size * 0.6, size);
  ctx.restore(); return { w, h };
}
