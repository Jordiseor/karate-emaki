import { crearEscenario } from '../../../../animacion/3d/escenario.js';
import { Karateka3D, cargarPoses, mezclar } from '../../../../animacion/3d/karateka3d.js';
const W = 1080, H = 1350, BAND = 300, VH = H - BAND;
const ROJO = '#C8102E', TINTA = '#1A1A1A', PAPEL = '#F4EFE6';
const FUENTE = (window.EMAKI && window.EMAKI.marca.fuente.titulo) || 'sans-serif';
const ctx = document.getElementById('c').getContext('2d');
const ESC = window.VIDEO ? 0.75 : 1;
const esc = crearEscenario({ escala: ESC });
esc.renderer.setSize(Math.round(W * ESC), Math.round(VH * ESC), false); esc.camara.aspect = W / VH; esc.camara.updateProjectionMatrix();
esc.dibujar = (c) => { esc.renderer.render(esc.escena, esc.camara); c.save(); c.imageSmoothingQuality = 'high'; c.drawImage(esc.lienzoGL, 0, 0, W, VH); c.restore(); return esc; };
const P = cargarPoses(), CINT = 'marron';
const k = new Karateka3D({ cinturon: CINT }); esc.escena.add(k.raiz);
const k2 = new Karateka3D({ cinturon: CINT }); esc.escena.add(k2.raiz); k2.raiz.visible = false;
const ease = (x) => x * x * (3 - 2 * x), prog = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
const proy = (v) => { const q = v.clone().project(esc.camara); return { x: (q.x + 1) / 2 * W, y: (1 - q.y) / 2 * VH }; };
const GINI = mezclar(P['gedan-barai-prep'], P['zenkutsu-dachi'], { piernas: 1, brazos: 0, tronco: 0, cabeza: 0 });
const T = {
  soto: { a: P['soto-uke-inicio'], b: P['soto-uke-final'], mano: 'manoD' },
  uchi: { a: P['uchi-uke-inicio'], b: P['uchi-uke-final'], mano: 'manoD' },
  gedan: { a: GINI, b: P['zenkutsu-dachi'], mano: 'manoI' },
};
const poseT = (n, f) => mezclar(T[n].a, T[n].b, f);
// trayectoria real de la mano (proyectada) para el personaje kk colocado en x
function trayecto(kk, n, x) {
  const pts = [];
  for (let i = 0; i <= 40; i++) { kk.colocar(x, 0, 0).aplicarPose(poseT(n, ease(0.14 + 0.86 * i / 40))); pts.push(proy(kk.punto(T[n].mano))); }
  return pts;
}
function camUno() { esc.orbita({ centro: [0, 0.95, 0], distancia: 4.9, azimut: 0, elevacion: 3, fov: 26 }); }
function camDos() { esc.orbita({ centro: [0, 0.95, 0], distancia: 6.6, azimut: 0, elevacion: 3, fov: 26 }); }
// ---------- 2D ----------
function texto(partes, y0, s, { ancho = 940, lh = 1.12 } = {}) {
  ctx.save(); ctx.font = `900 ${s}px ${FUENTE}`; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  const pal = []; for (const [t, c] of partes) for (const w of t.split(' ')) if (w) pal.push([w, c || TINTA]);
  const sp = ctx.measureText(' ').width, L = [[]]; let ac = 0;
  for (const p of pal) { const w = ctx.measureText(p[0]).width; if (ac + w > ancho && L.at(-1).length) { L.push([]); ac = 0; } L.at(-1).push([...p, w]); ac += w + sp; }
  let y = y0 - L.length * s * lh / 2 + s * lh / 2;
  for (const l of L) { const tot = l.reduce((a, p) => a + p[2], 0) + sp * (l.length - 1); let x = W / 2 - tot / 2; for (const p of l) { ctx.fillStyle = p[1]; ctx.fillText(p[0], x, y); x += p[2] + sp; } y += s * lh; }
  ctx.restore();
}
function banda(partes, s, fondo = PAPEL) { ctx.save(); ctx.fillStyle = fondo; ctx.fillRect(0, VH, W, BAND); ctx.fillStyle = TINTA; ctx.fillRect(0, VH, W, 6); ctx.restore(); texto(partes, VH + BAND / 2 + 2, s); }
function chip(txt, x, y) {
  ctx.save(); ctx.font = `900 52px ${FUENTE}`; const w = ctx.measureText(txt).width + 56, h = 84;
  ctx.fillStyle = PAPEL; ctx.strokeStyle = TINTA; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(x, y, w, h, 24); ctx.fill(); ctx.stroke();
  ctx.fillStyle = TINTA; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(txt, x + 28, y + h / 2 + 3); ctx.restore();
}
function flecha(pts, { p = 1, alfa = 1, grosor = 16, anillo = true } = {}) {
  if (p <= 0 || alfa <= 0) return;
  const n = Math.max(2, Math.round((pts.length - 1) * p) + 1), q = pts.slice(0, n);
  ctx.save(); ctx.globalAlpha = alfa; ctx.strokeStyle = ROJO; ctx.fillStyle = ROJO; ctx.lineWidth = grosor; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(q[0].x, q[0].y); for (const a of q.slice(1)) ctx.lineTo(a.x, a.y); ctx.stroke();
  if (anillo) { ctx.fillStyle = PAPEL; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(q[0].x, q[0].y, 20, 0, 7); ctx.fill(); ctx.stroke(); }
  const e = q.at(-1), b = q[Math.max(0, q.length - 6)], an = Math.atan2(e.y - b.y, e.x - b.x), L = grosor * 3.3;
  ctx.fillStyle = ROJO; ctx.beginPath(); ctx.moveTo(e.x + Math.cos(an) * L * .6, e.y + Math.sin(an) * L * .6);
  ctx.lineTo(e.x + Math.cos(an + 2.5) * L, e.y + Math.sin(an + 2.5) * L); ctx.lineTo(e.x + Math.cos(an - 2.5) * L, e.y + Math.sin(an - 2.5) * L); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function zona(kk, tipo) { // sombreado suave
  const a = kk.punto('hombroI'), b = kk.punto('hombroD'), c = kk.punto('cadera');
  let y0, y1, xa, xb;
  if (tipo === 'tronco') { const A = proy(a), B = proy(b), C = proy(c); y0 = Math.min(A.y, B.y) + 8; y1 = C.y - 6; xa = Math.min(A.x, B.x) + 20; xb = Math.max(A.x, B.x) - 20; }
  else { const C = proy(c), D = proy(c.clone().add({ x: 0, y: -0.2, z: 0 })); y0 = C.y + 12; y1 = D.y + 10; xa = C.x - 105; xb = C.x + 105; }
  ctx.save(); ctx.fillStyle = 'rgba(26,26,26,0.17)'; ctx.strokeStyle = 'rgba(26,26,26,0.55)'; ctx.lineWidth = 4; ctx.setLineDash([14, 10]);
  ctx.beginPath(); ctx.roundRect(xa, y0, xb - xa, y1 - y0, 26); ctx.fill(); ctx.stroke(); ctx.restore();
}
function marcoSombra() {}
// ---------- diapositivas ----------
function uno(i) {
  k2.raiz.visible = false; k.raiz.visible = true; camUno();
  k.colocar(0, 0, 0).aplicarPose(i === 1 ? P.yoi : P.yoi); esc.dibujar(ctx);
  const sh = proy(k.punto('hombroD')), sh2 = proy(k.punto('hombroI')), cad = proy(k.punto('cadera'));
  const midX = (sh.x + sh2.x) / 2;
  // tres flechas sin nombre
  const curva = (a, c, b) => Array.from({ length: 31 }, (_, j) => { const u = j / 30; return { x: (1 - u) ** 2 * a.x + 2 * u * (1 - u) * c.x + u * u * b.x, y: (1 - u) ** 2 * a.y + 2 * u * (1 - u) * c.y + u * u * b.y }; });
  flecha(curva({ x: 90, y: 330 }, { x: 160, y: 140 }, { x: 330, y: 270 }), { anillo: false });          // hacia dentro (izq)
  flecha(curva({ x: 780, y: 270 }, { x: 930, y: 140 }, { x: 1000, y: 330 }), { anillo: false });       // hacia fuera (der)
  flecha(curva({ x: 100, y: 560 }, { x: 150, y: 740 }, { x: 250, y: 880 }), { anillo: false });        // diagonal abajo
  banda([['Tres bloqueos, tres '], ['trayectorias.', ROJO], [' ¿Los distingues?']], 72);
}
function tecnica(n, p, { texto: tx, etiqueta, z }) {
  k2.raiz.visible = false; k.raiz.visible = true; camUno();
  k.colocar(0, 0, 0).aplicarPose(poseT(n, 1)); const pts = trayecto(k, n, 0);
  k.colocar(0, 0, 0).aplicarPose(poseT(n, 1)); esc.dibujar(ctx);
  zona(k, z); flecha(pts, { p: 1, anillo: n !== 'gedan' });
  if (etiqueta) chip(etiqueta, 40, 40);
  banda(tx, 60);
}
function cinco() {
  camDos(); k.raiz.visible = true; k2.raiz.visible = true;
  k.colocar(-0.78, 0, 0).aplicarPose(poseT('soto', 1)); k2.colocar(0.78, 0, 0).aplicarPose(poseT('uchi', 1));
  const a = trayecto(k, 'soto', -0.78), b = trayecto(k2, 'uchi', 0.78);
  k.colocar(-0.78, 0, 0).aplicarPose(poseT('soto', 1)); k2.colocar(0.78, 0, 0).aplicarPose(poseT('uchi', 1)); esc.dibujar(ctx);
  flecha(a, { grosor: 13 }); flecha(b, { grosor: 13 });
  chip('Según fuentes', 40, 40);
  banda([['Ojo: en Wadō-ryū, '], ['soto y uchi', ROJO], [' van al revés.']], 70, '#EADFC6');
}
const ORDEN = ['soto', 'uchi', 'gedan'];
function seis(t, { poster = false } = {}) { // t en [0,3)
  k2.raiz.visible = false; k.raiz.visible = true; camUno();
  const seg = Math.min(2, Math.floor(t / 1)), u = t - seg, n = ORDEN[seg];
  // brazos: llega desde la pose final anterior, golpea, mantiene
  const prevFin = poseT(ORDEN[(seg + 2) % 3], 1), p0 = poseT(n, 0), p1 = poseT(n, 1);
  let pose;
  if (u < 0.15) pose = mezclar(prevFin, p0, ease(prog(u, 0, 0.15)));
  else pose = mezclar(p0, p1, ease(prog(u, 0.15, 0.55)));
  k.colocar(0, 0, 0).aplicarPose(pose);
  // en el primer tramo el «previo» es el final de gedan: bucle limpio al volver
  const pts = trayecto(k, n, 0); k.colocar(0, 0, 0).aplicarPose(pose); esc.dibujar(ctx);
  flecha(pts, { p: ease(prog(u, 0.15, 0.55)), alfa: 1 - prog(u, 0.82, 0.98), grosor: 16, anillo: n !== 'gedan' });
  // guardar
  ctx.save(); ctx.translate(W - 140, 40); ctx.fillStyle = PAPEL; ctx.strokeStyle = TINTA; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(0, 0, 96, 120, 18); ctx.fill(); ctx.stroke();
  ctx.fillStyle = TINTA; ctx.beginPath(); ctx.moveTo(24, 26); ctx.lineTo(72, 26); ctx.lineTo(72, 94); ctx.lineTo(48, 72); ctx.lineTo(24, 94); ctx.closePath(); ctx.fill(); ctx.restore();
  banda([['Guárdalo', ROJO], [' para tu próximo examen.']], 76);
}
window.render = (t) => {
  ctx.clearRect(0, 0, W, H); ctx.fillStyle = PAPEL; ctx.fillRect(0, 0, W, H);
  if (window.VIDEO) { seis(t % 3); return; }
  const i = Math.round(t) + 1;
  if (i === 1) uno();
  if (i === 2) tecnica('soto', 1, { z: 'tronco', etiqueta: 'JKA', texto: [['Soto-uke: en Shotokan, '], ['de fuera hacia dentro.', ROJO], [' Protege el tronco.']] });
  if (i === 3) tecnica('uchi', 1, { z: 'tronco', etiqueta: 'Según fuentes', texto: [['Uchi-uke: en Shotokan, '], ['de dentro hacia fuera.', ROJO], [' Mismo nivel: tronco.']] });
  if (i === 4) tecnica('gedan', 1, { z: 'bajo', etiqueta: 'JKA', texto: [['Gedan-barai: '], ['diagonal hacia abajo.', ROJO], [' Protege el bajo vientre.']] });
  if (i === 5) cinco();
  if (i === 6) seis(2.5);
};
window.DURACION = 3;
