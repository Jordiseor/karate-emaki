// Carrusel 4:5 (1080×1350) del embusen de Heian Shodan. 2D cenital (reutiliza la ruta del reel de anuncio, escenas/src/comun.js).
// Posiciones esquemáticas (cada paso = 1 unidad). Rumbos de 1–17 deducidos sumando giros: solo se dibujan, no se escriben como dato.
export const cv = document.getElementById('c'), ctx = cv.getContext('2d');
export const U = window.EMAKI.util;
export const ROJO = '#C8102E', TINTA = '#1A1A1A', PAPEL = '#F4EFE6', GRIS = '#8A847A', MADERA = '#D9C39B';
export const W = 1080, H = 1350, YPIE = 985; // el pie de texto empieza en YPIE
export const fuente = (s, peso = 900) => `${peso} ${s}px Inter, "Noto Sans CJK JP", sans-serif`;
export const VERSION = 'Versión habitual en Shotokan';

// Pasos 1–17: [giro (− = izquierda), mueve, lado del pie delantero, técnica]
const G = [[-90,1,'L','gedan'],[0,1,'R','oi'],[180,1,'R','gedan'],[0,0,'R','kentsui'],[0,1,'L','oi'],[-90,1,'L','gedan'],[0,1,'R','age'],[0,1,'L','age'],[0,1,'R','age'],
  [-270,1,'L','gedan'],[0,1,'R','oi'],[180,1,'R','gedan'],[0,1,'L','oi'],[-90,1,'L','gedan'],[0,1,'R','oi'],[0,1,'L','oi'],[0,1,'R','oi']];
const PXY = [[0,0],[-1,0],[0,0],[0,0],[1,0],[0,0],[0,1],[0,2],[0,3],[0,3],[1,3],[0,3],[-1,3],[0,3],[0,2],[0,1],[0,0]];
export const TEC = G.map((g) => g[3]); // técnica del paso i+1
export function ruta(u, ox, oy) {
  const off = 0, P = [{ x: ox, y: oy, a: 0, bx: ox, by: oy, lado: '', u, mov: 0 }]; let a = 0;
  G.forEach(([g, m, l, tec], i) => { a += g; const r = a * Math.PI / 180, x = ox + PXY[i][0] * 1.25 * u, y = oy - PXY[i][1] * u;
    P.push({ x: x + off * Math.cos(r), y: y + off * Math.sin(r), a, g, bx: x, by: y, lado: l, mov: m, tec, u }); });
  return P;
}
export const MAPA = ruta(200, 540, 840);

export function suelo(c, aclara = 0.32) {
  c.fillStyle = MADERA; c.fillRect(0, 0, W, H);
  const r = U.rng(7);
  for (let i = 0; i < 12; i++) { const x = i * 90; c.fillStyle = i % 2 ? 'rgba(120,90,50,0.05)' : 'rgba(255,255,255,0.05)'; c.fillRect(x, 0, 90, H);
    c.fillStyle = 'rgba(90,65,35,0.35)'; c.fillRect(x, 0, 3, H);
    for (let k = 0; k < 6; k++) { const y = r() * (H - 20); c.fillStyle = 'rgba(90,65,35,0.18)'; c.fillRect(x + 8 + r() * 60, y, 2, 40 + r() * 120); }
    for (let k = 0; k < 3; k++) { const y = (r() * H) | 0; c.fillStyle = 'rgba(90,65,35,0.3)'; c.fillRect(x, y, 90, 3); } }
  c.fillStyle = `rgba(244,239,230,${aclara})`; c.fillRect(0, 0, W, H);   // aclarado para que se lean trazos y huellas
  const g = c.createRadialGradient(540, 600, 350, 540, 600, 1000); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(40,25,10,0.25)');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
}
export function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
export function texto(c, s, x, y, size, { color = TINTA, alfa = 1, align = 'center', halo = 0 } = {}) {
  c.save(); c.globalAlpha = alfa; c.font = fuente(size); c.textAlign = align; c.textBaseline = 'middle';
  if (halo) { c.lineJoin = 'round'; c.lineWidth = halo; c.strokeStyle = PAPEL; c.strokeText(s, x, y); }
  c.fillStyle = color; c.fillText(s, x, y); c.restore();
}
function lineas(c, s, size, ancho) { c.font = fuente(size); const pal = s.split(' '), L = []; let l = '';
  for (const p of pal) { const t = l ? l + ' ' + p : p; if (c.measureText(t).width > ancho && l) { L.push(l); l = p; } else l = t; } L.push(l); return L; }
// Pie de texto fijo (papel): texto (máx. 12 palabras con la etiqueta) + etiqueta de certeza opcional (borde tinta | rojo discontinuo)
export function pie(c, s, { etiqueta = '', size = 62, rojo = false } = {}) {
  c.save(); c.fillStyle = PAPEL; c.fillRect(0, YPIE, W, H - YPIE); c.fillStyle = TINTA; c.fillRect(0, YPIE, W, 6);
  const L = lineas(c, s, size, 900), lh = size * 1.22, hTot = L.length * lh, zona = etiqueta ? (H - YPIE - 110) : (H - YPIE);
  let y = YPIE + 6 + (zona - hTot) / 2 + lh / 2 + 4;
  c.fillStyle = TINTA; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = fuente(size);
  L.forEach((l) => { c.fillText(l, 540, y); y += lh; });
  if (etiqueta) { c.font = fuente(48, 800); const w = c.measureText(etiqueta).width + 56, yy = H - 66;
    rr(c, 540 - w / 2, yy - 38, w, 76, 38); c.lineWidth = 5; c.strokeStyle = rojo ? ROJO : TINTA; if (rojo) c.setLineDash([16, 10]); c.stroke(); c.setLineDash([]);
    c.fillStyle = TINTA; c.fillText(etiqueta, 540, yy + 2); }
  c.restore();
}
// Rótulo de versión (arriba) y rótulo de paso
export function rotuloVersion(c, alfa = 1) { c.save(); c.globalAlpha = alfa; c.font = fuente(48, 800); const w = c.measureText(VERSION).width + 60;
  c.fillStyle = 'rgba(244,239,230,0.94)'; rr(c, 540 - w / 2, 36, w, 80, 40); c.fill(); c.lineWidth = 4; c.strokeStyle = TINTA; c.stroke();
  c.fillStyle = TINTA; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(VERSION, 540, 78); c.restore(); }
export function rotuloPaso(c, s) { c.save(); c.font = fuente(56); const w = c.measureText(s).width + 50; c.fillStyle = TINTA; rr(c, 50, 500, w, 84, 22); c.fill();
  c.fillStyle = PAPEL; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(s, 75, 543); c.restore(); }

// ---- trazos ----
const mueve = (P, i) => Math.hypot(P[i].x - P[i - 1].x, P[i].y - P[i - 1].y) > 6;
export function flecha(c, x0, y0, x1, y1, { color = ROJO, w = 14, alfa = 1, cab = 34 } = {}) {
  const a = Math.atan2(y1 - y0, x1 - x0); c.save(); c.globalAlpha = alfa; c.strokeStyle = color; c.fillStyle = color; c.lineWidth = w; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1 - Math.cos(a) * cab * 0.6, y1 - Math.sin(a) * cab * 0.6); c.stroke();
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x1 - cab * Math.cos(a - 0.45), y1 - cab * Math.sin(a - 0.45)); c.lineTo(x1 - cab * Math.cos(a + 0.45), y1 - cab * Math.sin(a + 0.45)); c.closePath(); c.fill(); c.restore();
}
// Segmento del paso i (de P[i-1] a P[i]) con avance f 0–1; punta de flecha a mitad si cab
export function seg(c, P, i, f, { color = ROJO, w = 16, alfa = 1, cab = false } = {}) {
  if (i < 1 || !mueve(P, i) || f <= 0) return; const a = P[i - 1], b = P[i], x = a.x + (b.x - a.x) * f, y = a.y + (b.y - a.y) * f;
  c.save(); c.globalAlpha = alfa; c.strokeStyle = color; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(x, y); c.stroke(); c.restore();
  if (cab && f >= 1) { const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, d = Math.hypot(b.x - a.x, b.y - a.y), ux = (b.x - a.x) / d, uy = (b.y - a.y) / d;
    flecha(c, mx - ux * 10, my - uy * 10, mx + ux * 22, my + uy * 22, { color, w: 1, alfa, cab: 40 }); }
}
export function embusenGris(c, P, hasta = 17, alfa = 0.55) { for (let i = 1; i <= hasta; i++) seg(c, P, i, 1, { color: GRIS, w: 12, alfa }); }
// Huellas (dos pies) del paso n; el paso 0 en gris tinta
export function huellas(c, P, n, { alfa = 1, sello = 1, color } = {}) {
  const p = P[n], u = p.u, s = u / 62;
  c.save(); c.translate(p.x, p.y); c.rotate(p.a * Math.PI / 180); c.scale(sello, sello); c.globalAlpha = alfa;
  const f = n === 0 ? [[-11, 2], [11, 2]] : (p.lado === 'L' ? [[-9, -10], [9, 13]] : [[9, -10], [-9, 13]]);
  f.forEach(([x, y]) => { c.beginPath(); c.ellipse(x * s, y * s, 15 * (u / 170), 33 * (u / 170), 0, 0, 7);
    c.fillStyle = color || (n === 0 ? 'rgba(26,26,26,0.55)' : ROJO); c.fill(); c.lineWidth = 3; c.strokeStyle = PAPEL; c.stroke(); });
  c.restore();
}
// Arco de giro (rojo) alrededor de (x,y) de rumbo a0 a a1 (grados, − = izquierda)
export function arcoGiro(c, x, y, a0, a1, f, { r = 120, alfa = 1 } = {}) {
  if (f <= 0 || a0 === a1) return; const s0 = (-90 + a0) * Math.PI / 180, s1 = s0 + (a1 - a0) * f * Math.PI / 180, izq = a1 < a0;
  c.save(); c.globalAlpha = alfa; c.strokeStyle = ROJO; c.fillStyle = ROJO; c.lineWidth = 12; c.lineCap = 'round'; c.beginPath(); c.arc(x, y, r, s0, s1, izq); c.stroke();
  const tx = x + r * Math.cos(s1), ty = y + r * Math.sin(s1), d = izq ? -1 : 1, tan = s1 + d * Math.PI / 2;
  c.translate(tx, ty); c.rotate(tan); c.beginPath(); c.moveTo(26, 0); c.lineTo(-10, -20); c.lineTo(-10, 20); c.closePath(); c.fill(); c.restore();
}
// Karateka visto desde arriba (silueta de tinta sin rostro) con técnica: tec ∈ gedan|oi|age|kentsui, p 0–1, lado 'L'|'R' (brazo que ejecuta)
export function karateka(c, x, y, ang, esc = 1, { tec = '', p = 0, lado = 'R', alfa = 1 } = {}) {
  const s = lado === 'L' ? -1 : 1, mix = (a, b) => a + (b - a) * p;
  c.save(); c.globalAlpha = alfa; c.translate(x, y); c.rotate(ang * Math.PI / 180); c.scale(esc, esc);
  c.fillStyle = 'rgba(0,0,0,0.2)'; c.beginPath(); c.ellipse(8, 10, 66, 34, 0, 0, 7); c.fill();
  c.strokeStyle = TINTA; c.fillStyle = TINTA; c.lineCap = 'round'; c.lineJoin = 'round';
  const brazo = (pts, r = 14) => { c.lineWidth = 20; c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); pts.slice(1).forEach((q) => c.lineTo(q[0], q[1])); c.stroke();
    const q = pts[pts.length - 1]; c.beginPath(); c.arc(q[0], q[1], r, 0, 7); c.fill(); };
  // hikite (brazo contrario en la cadera) si hay técnica
  if (tec) brazo([[-s * 42, 0], [-s * 54, 16]]); else { brazo([[-42, 0], [-50, 20]]); brazo([[42, 0], [50, 20]]); }
  if (tec === 'gedan') brazo([[s * 42, 0], [mix(-s * 18, s * 62), mix(-34, -84)]]);
  else if (tec === 'oi') brazo([[s * 42, 0], [mix(s * 54, s * 16), mix(14, -118)]]);
  else if (tec === 'age') brazo([[s * 42, 0], [mix(-s * 8, s * 60), mix(-24, -42)], [mix(-s * 14, s * 32), mix(-40, -76)]], 17);
  else if (tec === 'kentsui') brazo([[s * 42, 0], [mix(s * 74, s * 38), mix(-28, -70)]], 20);
  c.beginPath(); c.ellipse(0, 0, 56, 26, 0, 0, 7); c.fill();
  c.fillStyle = PAPEL; c.fillRect(-56, 6, 112, 7); c.fillStyle = TINTA; c.beginPath(); c.arc(0, -4, 21, 0, 7); c.fill();
  c.restore();
}
export function kiai(c, x, y, p) {
  if (p <= 0 || p >= 1) return; const e = 1 - (1 - p) * (1 - p); c.save(); c.translate(x, y); c.globalAlpha = 1 - p * p;
  c.strokeStyle = ROJO; c.lineWidth = 14 * (1 - p) + 3; c.beginPath(); c.arc(0, 0, 40 + 150 * e, 0, 7); c.stroke();
  c.lineWidth = 10; c.lineCap = 'round'; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; c.beginPath(); c.moveTo(Math.cos(a) * (70 + 100 * e), Math.sin(a) * (70 + 100 * e)); c.lineTo(Math.cos(a) * (100 + 150 * e), Math.sin(a) * (100 + 150 * e)); c.stroke(); }
  c.restore();
}
export function interrogante(c, P, alfa = 1) { const p = P[17]; c.save(); c.globalAlpha = alfa; c.strokeStyle = TINTA; c.lineWidth = 8; c.setLineDash([4, 18]); c.lineCap = 'round'; c.beginPath(); c.arc(p.x, p.y, 110, 0, 7); c.stroke(); c.restore();
  texto(c, '?', p.x + 120, p.y + 95, 110, { color: TINTA, alfa, halo: 14 }); }
export function marcaKiai(c, P, n, alfa = 1, dx = 0, dy = -85) { const p = P[n]; c.save(); c.globalAlpha = alfa; c.strokeStyle = ROJO; c.lineWidth = 8; c.beginPath(); c.arc(p.x, p.y, 58, 0, 7); c.stroke(); c.restore();
  texto(c, 'kiai', p.x + dx, p.y + dy, 52, { color: ROJO, alfa, halo: 12 }); }
