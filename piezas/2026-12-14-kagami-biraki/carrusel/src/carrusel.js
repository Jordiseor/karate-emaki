import { crearEscenario } from '../../../../animacion/3d/escenario.js';
import { Karateka3D, cargarPoses } from '../../../../animacion/3d/karateka3d.js';
const W = 1080, H = 1350, BAND = 290, VH = H - BAND;
const ROJO = '#C8102E', TINTA = '#1A1A1A', PAPEL = '#F4EFE6', MOCHI = '#FBF7EE', MOCHI2 = '#EFE6D2', MADERA = '#A9743F', MADERA2 = '#7C5229';
const FUENTE = (window.EMAKI && window.EMAKI.marca.fuente.titulo) || 'sans-serif';
const ctx = document.getElementById('c').getContext('2d');
const ease = (x) => x * x * (3 - 2 * x), prog = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
const hash = (i, k) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); }; // determinista
const esc = crearEscenario({ escala: 1 });
const P = cargarPoses();
const k = new Karateka3D({ cinturon: 'marron' }); esc.escena.add(k.raiz);
function panel3D(x, w, h) { // dibuja el 3D en un recuadro (x,0,w,h) del lienzo
  esc.renderer.setSize(w, h, false); esc.camara.aspect = w / h; esc.camara.updateProjectionMatrix();
  esc.renderer.render(esc.escena, esc.camara);
  ctx.save(); ctx.beginPath(); ctx.rect(x, 0, w, h); ctx.clip(); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(esc.lienzoGL, x, 0, w, h); ctx.restore();
}
const proy = (v, w, h) => { const q = v.clone().project(esc.camara); return { x: (q.x + 1) / 2 * w, y: (1 - q.y) / 2 * h }; };
// ---------- texto ----------
function texto(partes, y0, s, { ancho = 960, lh = 1.12, x0 = W / 2 } = {}) {
  ctx.save(); ctx.font = `900 ${s}px ${FUENTE}`; ctx.textBaseline = 'middle';
  const pal = []; for (const [t, c] of partes) for (const w of t.split(' ')) if (w) pal.push([w, c || TINTA]);
  const sp = ctx.measureText(' ').width, L = [[]]; let ac = 0;
  for (const p of pal) { const w = ctx.measureText(p[0]).width; if (ac + w > ancho && L.at(-1).length) { L.push([]); ac = 0; } L.at(-1).push([...p, w]); ac += w + sp; }
  let y = y0 - L.length * s * lh / 2 + s * lh / 2;
  for (const l of L) { const tot = l.reduce((a, p) => a + p[2], 0) + sp * (l.length - 1); let x = x0 - tot / 2; for (const p of l) { ctx.fillStyle = p[1]; ctx.textAlign = 'left'; ctx.fillText(p[0], x, y); x += p[2] + sp; } y += s * lh; }
  ctx.restore();
}
function banda(partes, s, fondo = PAPEL) { ctx.save(); ctx.fillStyle = fondo; ctx.fillRect(0, VH, W, BAND); ctx.fillStyle = TINTA; ctx.fillRect(0, VH, W, 6); ctx.restore(); texto(partes, VH + BAND / 2 + 3, s); }
function chip(txt, x, y, centro = false, fs = 52) {
  ctx.save(); ctx.font = `900 ${fs}px ${FUENTE}`; const w = ctx.measureText(txt).width + 56, h = 84; if (centro) x = x - w / 2;
  ctx.fillStyle = PAPEL; ctx.strokeStyle = TINTA; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(x, y, w, h, 24); ctx.fill(); ctx.stroke();
  ctx.fillStyle = TINTA; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(txt, x + 28, y + h / 2 + 3); ctx.restore();
}
function fondoPapel(h = VH) {
  ctx.fillStyle = PAPEL; ctx.fillRect(0, 0, W, H);
  const g = ctx.createRadialGradient(W / 2, h * 0.45, 80, W / 2, h * 0.45, 820); g.addColorStop(0, 'rgba(255,214,150,0.45)'); g.addColorStop(1, 'rgba(255,214,150,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, h);
}
// ---------- objetos ----------
function peana(cx, y, w) { // sanbō: tablero de madera sobre pie
  ctx.save(); ctx.lineWidth = 7; ctx.strokeStyle = TINTA; ctx.lineJoin = 'round';
  ctx.fillStyle = MADERA2; ctx.beginPath(); ctx.roundRect(cx - w * 0.3, y + 26 * w / 640, w * 0.6, 80 * w / 640, 8); ctx.fill(); ctx.stroke();
  ctx.fillStyle = MADERA; ctx.beginPath(); ctx.roundRect(cx - w / 2, y, w, 34 * w / 640, 10); ctx.fill(); ctx.stroke();
  ctx.restore();
}
function disco(cx, yT, rx, ry, h) {
  ctx.save(); ctx.lineWidth = 7; ctx.strokeStyle = TINTA; ctx.lineJoin = 'round';
  ctx.fillStyle = MOCHI; ctx.beginPath(); ctx.ellipse(cx, yT, rx, ry, 0, Math.PI, 2 * Math.PI); ctx.lineTo(cx + rx, yT + h); ctx.ellipse(cx, yT + h, rx, ry, 0, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(26,26,26,0.08)'; ctx.fillRect(cx + rx * 0.35, yT - ry, rx, h + 2 * ry); ctx.restore();
  ctx.fillStyle = MOCHI2; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(cx, yT, rx, ry, 0, 0, 2 * Math.PI); ctx.fill(); ctx.stroke();
  ctx.restore();
}
function geo(cx, by, s) {
  const rb = 260 * s, yb = 72 * s, hb = 130 * s, rt = 190 * s, yt = 56 * s, ht = 110 * s;
  const yTb = by - yb - hb, yTt = yTb - ht; return { cx, by, s, rb, yb, hb, rt, yt, ht, yTb, yTt, dai: { x: cx, y: yTt - 46 * s, r: 64 * s } };
}
function daidai(g, dx = 0, dy = 0, rot = 0) {
  const { x, y, r } = g.dai; ctx.save(); ctx.translate(x + dx, y + dy); ctx.rotate(rot); ctx.lineWidth = 6; ctx.strokeStyle = TINTA;
  ctx.fillStyle = '#E8832A'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.beginPath(); ctx.ellipse(-r * 0.32, -r * 0.36, r * 0.22, r * 0.14, -0.6, 0, 7); ctx.fill();
  ctx.fillStyle = '#3C5A2A'; ctx.beginPath(); ctx.ellipse(r * 0.28, -r * 1.0, r * 0.42, r * 0.18, -0.5, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore();
}
function pila(g) { disco(g.cx, g.yTb, g.rb, g.yb, g.hb); disco(g.cx, g.yTt, g.rt, g.yt, g.ht); }
function grieta(g, p = 1) { // grieta roja en la torta de arriba
  const x0 = g.cx - g.rt * 0.15, y0 = g.yTt - g.yt * 0.1, pts = [[0, 0], [-14, 40], [26, 72], [-22, 118], [18, 160], [-6, 205]];
  const s = g.s, n = Math.max(2, Math.round(pts.length * p));
  ctx.save(); ctx.strokeStyle = ROJO; ctx.lineWidth = 11 * Math.max(0.7, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  pts.slice(0, n).forEach(([a, b], i) => { const X = x0 + a * s * 1.1, Y = y0 + b * s * 0.8; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); }); ctx.stroke(); ctx.restore();
}
function pilaPartida(g, a, { gota = 0 } = {}) { // a 0..1: las dos mitades se abren
  const off = a * 150 * g.s / 0.9, rot = a * 0.2;
  for (const side of [-1, 1]) {
    ctx.save(); ctx.translate(g.cx + side * (g.rb + off), g.by); ctx.rotate(side * rot); ctx.translate(-(g.cx + side * g.rb), -g.by);
    ctx.beginPath(); ctx.rect(side < 0 ? g.cx - 600 : g.cx, g.yTt - 200, 600, 700); ctx.clip();
    pila(g);
    ctx.fillStyle = '#E4D8BE'; ctx.fillRect(g.cx - 7, g.yTt - g.yt, 14, g.by - g.yTt + g.yt); ctx.fillStyle = TINTA; ctx.fillRect(g.cx - 3.5, g.yTt - g.yt, 7, g.by - g.yTt + g.yt);
    ctx.restore();
  }
}
function mazo(gx, gy, th, { s = 1, mano = true } = {}) { // origen en la mano; la cabeza queda en la dirección th
  ctx.save(); ctx.translate(gx, gy); const dx = Math.cos(th), dy = Math.sin(th);
  if (mano) { ctx.strokeStyle = TINTA; ctx.lineWidth = 120 * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-dx * 900, -dy * 900); ctx.stroke(); }
  ctx.rotate(th); ctx.lineJoin = 'round'; ctx.strokeStyle = TINTA; ctx.lineWidth = 7;
  ctx.fillStyle = MADERA; ctx.beginPath(); ctx.roundRect(0, -16 * s, 300 * s, 32 * s, 10); ctx.fill(); ctx.stroke();      // mango
  ctx.fillStyle = MADERA2; ctx.beginPath(); ctx.roundRect(250 * s, -105 * s, 150 * s, 210 * s, 18); ctx.fill(); ctx.stroke(); // cabeza
  ctx.fillStyle = ROJO; ctx.fillRect(262 * s, -103 * s, 22 * s, 206 * s); ctx.fillRect(366 * s, -103 * s, 22 * s, 206 * s);
  ctx.fillStyle = 'rgba(255,255,255,0.14)'; ctx.fillRect(292 * s, -96 * s, 20 * s, 192 * s);
  ctx.restore();
  if (mano) { ctx.save(); ctx.fillStyle = TINTA; ctx.beginPath(); ctx.arc(gx, gy, 62 * s, 0, 7); ctx.fill(); ctx.restore(); }
}
function sello(x, y, t = '鏡餅') { ctx.save(); ctx.font = `900 60px ${FUENTE}`; const w = ctx.measureText(t).width + 40; ctx.fillStyle = TINTA; ctx.beginPath(); ctx.roundRect(x, y, w, 90, 12); ctx.fill(); ctx.fillStyle = PAPEL; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(t, x + 20, y + 47); ctx.restore(); }
function espejo(cx, cy, r) {
  ctx.save(); ctx.fillStyle = TINTA; ctx.beginPath(); ctx.roundRect(cx - 26, cy + r - 10, 52, 190, 16); ctx.fill();
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill();
  ctx.strokeStyle = PAPEL; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(cx, cy, r - 24, 0, 7); ctx.stroke();
  ctx.fillStyle = PAPEL; ctx.font = `900 130px ${FUENTE}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('鏡', cx, cy + 8); ctx.restore();
}
function flechaR(a, b, col = TINTA, gr = 9) {
  const an = Math.atan2(b.y - a.y, b.x - a.x), L = 40; ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = gr; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x - Math.cos(an) * 20, b.y - Math.sin(an) * 20); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(b.x + Math.cos(an + 2.6) * L, b.y + Math.sin(an + 2.6) * L); ctx.lineTo(b.x + Math.cos(an - 2.6) * L, b.y + Math.sin(an - 2.6) * L); ctx.closePath(); ctx.fill(); ctx.restore();
}
function aspa(cx, cy, r, col = '#8A8A8A') { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx - r, cy - r); ctx.lineTo(cx + r, cy + r); ctx.moveTo(cx + r, cy - r); ctx.lineTo(cx - r, cy + r); ctx.stroke(); ctx.restore(); }
function cuchillo(cx, cy, ang = -0.5, s = 1) {
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang); ctx.lineJoin = 'round'; ctx.strokeStyle = TINTA; ctx.lineWidth = 7;
  ctx.fillStyle = '#CFCFCF'; ctx.beginPath(); ctx.moveTo(-230 * s, -34 * s); ctx.lineTo(120 * s, -34 * s); ctx.lineTo(230 * s, 20 * s); ctx.lineTo(-230 * s, 34 * s); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = TINTA; ctx.beginPath(); ctx.roundRect(-380 * s, -26 * s, 170 * s, 52 * s, 14); ctx.fill(); ctx.restore();
}
function manoSil(x, y, dir) { // silueta de mano que sujeta una mitad
  ctx.save(); ctx.translate(x, y); ctx.scale(dir * 0.55, 0.55); ctx.fillStyle = TINTA;
  ctx.beginPath(); ctx.roundRect(40, -50, 190, 100, 40); ctx.fill();
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.roundRect(-30, -62 + i * 42, 100, 36, 18); ctx.fill(); }
  ctx.beginPath(); ctx.roundRect(-4, 44, 90, 38, 18); ctx.fill(); ctx.restore();
}
// ---------- diapositivas ----------
function d1() {
  fondoPapel(); const g = geo(540, 840, 1.28); peana(540, g.by - 12, 840); pila(g); daidai(g); grieta(g, 1);
  sello(60, 70); banda([['¿Por qué se '], ['rompe', ROJO], [' esta torta?']], 78);
}
function d2() {
  fondoPapel(); const g = geo(400, 840, 0.85); peana(400, g.by - 9, 560); pila(g); daidai(g);
  flechaR({ x: 40, y: g.yTt + 10 }, { x: 400 - g.rt - 16, y: g.yTt + 24 }, TINTA);
  flechaR({ x: 40, y: g.yTb + 40 }, { x: 400 - g.rb - 16, y: g.yTb + 50 }, TINTA);
  espejo(880, 470, 150); sello(60, 70);
  banda([['Kagami mochi: '], ['la torta espejo.', ROJO]], 78);
}
function d3() {
  fondoPapel(); ctx.save(); ctx.strokeStyle = TINTA; ctx.lineWidth = 6; ctx.setLineDash([6, 16]); ctx.beginPath(); ctx.moveTo(500, 90); ctx.lineTo(500, 1000); ctx.stroke(); ctx.restore();
  cuchillo(250, 520, -0.45, 0.68); aspa(250, 520, 150);
  ctx.save(); ctx.font = `900 120px ${FUENTE}`; ctx.fillStyle = TINTA; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('切る', 250, 800);
  ctx.strokeStyle = '#8A8A8A'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(110, 800); ctx.lineTo(390, 800); ctx.stroke(); ctx.restore();
  const g = geo(790, 760, 0.5); peana(790, g.by - 6, 440); pilaPartida(g, 0.8); daidai(g, 8, 90, 0.4);
  manoSil(790 - 205, g.by - 70, -1); manoSil(790 + 205, g.by - 70, 1);
  ctx.save(); ctx.font = `900 130px ${FUENTE}`; ctx.fillStyle = ROJO; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('開く', 790, 270); ctx.restore();
  banda([['No se corta: se '], ['abre.', ROJO]], 86);
}
function japon(ox, oy, w, h) {
  const p = (a, b) => ({ x: ox + a * w, y: oy + b * h });
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const trazo = [[0.84, 0.2], [0.74, 0.33], [0.6, 0.43], [0.44, 0.52], [0.28, 0.62], [0.18, 0.72]];
  const dib = (col, gr) => { ctx.strokeStyle = col; ctx.lineWidth = gr; ctx.beginPath(); trazo.forEach(([a, b], i) => { const q = p(a, b); i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); }); ctx.stroke(); };
  dib(TINTA, 86); dib('#E3D9C4', 70);
  for (const [a, b, rx, ry, rot] of [[0.9, 0.06, 56, 44, -0.5], [0.1, 0.84, 40, 56, 0.4], [0.3, 0.76, 34, 20, 0.3]]) { const q = p(a, b); ctx.fillStyle = '#E3D9C4'; ctx.strokeStyle = TINTA; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(q.x, q.y, rx, ry, rot, 0, 7); ctx.fill(); ctx.stroke(); }
  const punto = (a, b, n, col) => { const q = p(a, b); ctx.fillStyle = col; ctx.strokeStyle = PAPEL; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(q.x, q.y, 40, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = PAPEL; ctx.font = `900 52px ${FUENTE}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(n, q.x, q.y + 3); };
  punto(0.66, 0.38, '11', ROJO); punto(0.43, 0.43, '4', TINTA); punto(0.34, 0.6, '15', TINTA);
  ctx.restore();
}
function d4() {
  fondoPapel();
  ctx.save(); ctx.fillStyle = '#FFFDF8'; ctx.strokeStyle = TINTA; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(50, 70, 500, 740, 30); ctx.fill(); ctx.stroke();
  ctx.fillStyle = TINTA; ctx.beginPath(); ctx.roundRect(50, 70, 500, 120, [30, 30, 0, 0]); ctx.fill();
  ctx.fillStyle = PAPEL; ctx.font = `900 72px ${FUENTE}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('ENERO', 300, 132);
  ctx.strokeStyle = ROJO; ctx.lineWidth = 16; ctx.beginPath(); ctx.ellipse(300, 500, 205, 215, -0.08, 0, 7); ctx.stroke();
  ctx.fillStyle = TINTA; ctx.font = `900 330px ${FUENTE}`; ctx.fillText('11', 300, 510); ctx.restore();
  japon(580, 90, 440, 700);
  chip('Kantō: 11 · Kansai: 15 · Kioto: 4', W / 2, 870, true, 48);
  banda([['11 de enero.', ROJO], [' Ese es el día.']], 88);
}
function d5() {
  ctx.fillStyle = PAPEL; ctx.fillRect(0, 0, W, H);
  // izquierda: gran general + mazo + mochi gigante en un gran salón
  ctx.fillStyle = '#EADFC6'; ctx.fillRect(0, 0, 540, VH);
  ctx.save(); ctx.strokeStyle = 'rgba(26,26,26,0.55)'; ctx.lineWidth = 10;
  for (const x of [50, 490]) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 900); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(0, 90); ctx.lineTo(540, 90); ctx.moveTo(0, 150); ctx.lineTo(540, 150); ctx.stroke();
  ctx.fillStyle = 'rgba(26,26,26,0.18)'; ctx.fillRect(0, 880, 540, VH - 880); ctx.restore();
  const g = geo(345, 900, 0.7); peana(345, g.by - 8, 470); pila(g); daidai(g);
  ctx.save(); ctx.fillStyle = TINTA; ctx.strokeStyle = TINTA; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(60, 780); ctx.lineTo(80, 470); ctx.lineTo(205, 470); ctx.lineTo(230, 780); ctx.closePath(); ctx.fill();            // torso
  ctx.fillRect(66, 650, 170, 24); ctx.beginPath(); ctx.arc(142, 395, 44, 0, 7); ctx.fill();                                                    // cabeza
  ctx.beginPath(); ctx.ellipse(142, 380, 66, 54, 0, Math.PI, 2 * Math.PI); ctx.fill();                                                          // kabuto
  ctx.beginPath(); ctx.moveTo(66, 380); ctx.lineTo(40, 450); ctx.lineTo(70, 460); ctx.lineTo(90, 410); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(218, 380); ctx.lineTo(244, 450); ctx.lineTo(214, 460); ctx.lineTo(194, 410); ctx.closePath(); ctx.fill();
  ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(142, 300, 70, 3.7, 5.7); ctx.stroke();                                    // media luna
  ctx.lineWidth = 46; ctx.beginPath(); ctx.moveTo(200, 500); ctx.lineTo(260, 420); ctx.stroke(); ctx.restore();                                 // brazo
  mazo(262, 410, -1.05, { s: 0.62, mano: false });
  // derecha: karateka 3D en seiza y mochi pequeño en el shinzen
  k.colocar(-0.05, 0, 0).aplicarPose(P.seiza);
  esc.orbita({ centro: [0, 0.5, 0], distancia: 3.9, azimut: 0, elevacion: 3, fov: 28 });
  panel3D(540, 540, VH);
  ctx.save(); ctx.beginPath(); ctx.rect(540, 0, 540, VH); ctx.clip();
  ctx.fillStyle = MADERA2; ctx.strokeStyle = TINTA; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(850, 600, 200, 26, 8); ctx.fill(); ctx.stroke();
  const gs = geo(950, 600, 0.22); pila(gs); daidai(gs); ctx.restore();
  ctx.fillStyle = TINTA; ctx.fillRect(536, 0, 8, VH);
  banda([['En algunos dōjōs, '], ['primera práctica', ROJO], [' del año.']], 70);
}
function d6() {
  k.colocar(0, 0, 0).aplicarPose(P.yoi); k.raiz.position.x = -0.35;
  esc.orbita({ centro: [0.1, 0.95, 0], distancia: 5.4, azimut: 0, elevacion: 3, fov: 28 }); panel3D(0, W, VH);
  const pie = proy(k.punto('cadera').clone().setY(0).add({ x: 0.75, y: 0, z: 0.1 }), W, VH);
  const g = geo(pie.x + 20, pie.y + 40, 0.3); peana(g.cx, g.by - 6, 230); pila(g); daidai(g);
  // bocadillo con interrogación grande roja
  ctx.save(); ctx.fillStyle = PAPEL; ctx.strokeStyle = TINTA; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(560, 110, 420, 420, 60); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(620, 520); ctx.lineTo(560, 640); ctx.lineTo(720, 524); ctx.fillStyle = PAPEL; ctx.fill(); ctx.stroke();
  ctx.fillStyle = PAPEL; ctx.fillRect(626, 514, 90, 14);
  ctx.fillStyle = ROJO; ctx.font = `900 380px ${FUENTE}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', 770, 335);
  ctx.translate(W - 140, 40); ctx.fillStyle = PAPEL; ctx.strokeStyle = TINTA; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(0, 0, 0, 0, 1); ctx.restore();
  ctx.save(); ctx.translate(60, 50); ctx.fillStyle = PAPEL; ctx.strokeStyle = TINTA; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(0, 0, 96, 120, 18); ctx.fill(); ctx.stroke();
  ctx.fillStyle = TINTA; ctx.beginPath(); ctx.moveTo(24, 26); ctx.lineTo(72, 26); ctx.lineTo(72, 94); ctx.lineTo(48, 72); ctx.lineTo(24, 94); ctx.closePath(); ctx.fill(); ctx.restore();
  banda([['¿Tu dōjō '], ['lo hace?', ROJO]], 110);
}
// ---------- vídeo 5 s ----------
function video(t) {
  fondoPapel(VH);
  // planos: a 0–1,5 general; b 1,5–2,6 primer plano del golpe; c 2,6–4 partículas
  const zoom = t < 1.5 ? [1, 540, 640] : t < 2.6 ? [1.55, 540, 700] : [1.2, 540, 760];
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, VH); ctx.clip();
  ctx.translate(W / 2, VH / 2 + 60); ctx.scale(zoom[0], zoom[0]); ctx.translate(-zoom[1], -zoom[2]);
  const g = geo(540, 880, 1.0); peana(540, g.by - 10, 700);
  const tg = 1.5, ab = ease(prog(t, tg, 4)), tau = Math.max(0, t - tg) * 0.55;
  if (t < tg) { pila(g); daidai(g, -120, 0); } else { pilaPartida(g, ab); daidai(g, -120, Math.min(1, tau * 1.6) ** 2 * 190 - 20 * Math.min(1, tau * 4), tau * 3); }
  // vapor
  if (t > tg) for (let i = 0; i < 9; i++) { const u = (tau * 0.9 + hash(i, 1)) % 1, x = 540 + (hash(i, 2) - 0.5) * 120 + Math.sin(u * 6 + i) * 24, y = g.yTt + 40 - u * 380; ctx.fillStyle = `rgba(255,255,255,${0.5 * Math.sin(u * Math.PI)})`; ctx.beginPath(); ctx.arc(x, y, 38 + u * 50, 0, 7); ctx.fill(); }
  // granos de arroz
  if (t > tg) for (let i = 0; i < 70; i++) { const a = -Math.PI / 2 + (hash(i, 3) - 0.5) * 2.6, v = 260 + hash(i, 4) * 520, x = 540 + Math.cos(a) * v * tau, y = g.yTt - 10 + Math.sin(a) * v * tau + 900 * tau * tau * 0.5;
    ctx.save(); ctx.translate(x, y); ctx.rotate(hash(i, 5) * 6 + tau * (hash(i, 6) - 0.5) * 8); ctx.globalAlpha = 1 - prog(tau, 1.0, 1.5); ctx.fillStyle = MOCHI; ctx.strokeStyle = TINTA; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(0, 0, 14, 7, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
  // mazo: sube, se mantiene, golpea en 1–1,5 y se retira
  const hit = { gx: 723, gy: 265, th: 1.92 - 2 * Math.PI }, alto = { gx: 800, gy: 430, th: -1.4 };
  let gx, gy, th;
  if (t < 1.0) { gx = alto.gx; gy = alto.gy + Math.sin(t * 5) * 6; th = alto.th; }
  else if (t < 1.5) { const e = ((t - 1.0) / 0.5) ** 2; gx = alto.gx + (hit.gx - alto.gx) * e; gy = alto.gy + (hit.gy - alto.gy) * e; th = alto.th + (hit.th - alto.th) * e; }
  else { const e = ease(prog(t, 1.5, 2.6)); gx = hit.gx + 330 * e; gy = hit.gy - 300 * e; th = hit.th + 0.7 * e; }
  mazo(gx, gy, th, { s: 1 });
  // destello rojo en el impacto
  const f = prog(t, 1.5, 2.05); if (t >= 1.5 && f < 1) { const px = 610, py = g.yTt - 10; const r = 80 + 420 * ease(f);
    const gr = ctx.createRadialGradient(px, py, 0, px, py, r); gr.addColorStop(0, `rgba(200,16,46,${0.75 * (1 - f)})`); gr.addColorStop(1, 'rgba(200,16,46,0)'); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(px, py, r, 0, 7); ctx.fill();
    ctx.strokeStyle = `rgba(200,16,46,${1 - f})`; ctx.lineWidth = 16 * (1 - f) + 2; ctx.beginPath(); ctx.arc(px, py, 60 + 360 * ease(f), 0, 7); ctx.stroke(); }
  ctx.restore();
  const a = ease(prog(t, 4, 4.35));
  ctx.save(); ctx.globalAlpha = a; ctx.translate(0, (1 - a) * 30); banda([['Kagami biraki: '], ['abrir el espejo.', ROJO]], 78); ctx.restore();
  if (a < 1) { ctx.fillStyle = PAPEL; ctx.globalAlpha = 1 - a; ctx.fillRect(0, VH, W, BAND); ctx.globalAlpha = 1; }
}
window.render = (t) => {
  ctx.clearRect(0, 0, W, H);
  if (window.VIDEO) { video(t); return; }
  [d1, d2, d3, d4, d5, d6][Math.round(t)]();
};
window.DURACION = 5;
