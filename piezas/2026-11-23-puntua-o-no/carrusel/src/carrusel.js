
import { crearEscenario } from '../../../../animacion/3d/escenario.js';
import { cargarPoses, mezclar } from '../../../../animacion/3d/karateka3d.js';
import { crearPareja, crearAreaWKF, crearTecnica } from '../../../../animacion/3d/kumite3d.js';
import { Diagrama3D } from '../../../../animacion/3d/diagrama3d.js';
const W = 1080, H = 1350, BAND = 300, VH = H - BAND;
const ROJO = '#C8102E', AZUL = '#1F4C9A', TINTA = '#1A1A1A', PAPEL = '#F4EFE6';
const FUENTE = (window.EMAKI && window.EMAKI.marca.fuente.titulo) || 'sans-serif';
const ctx = document.getElementById('c').getContext('2d');
const esc = crearEscenario({ escala: 0.75, suelo: 'tatami' });
esc.renderer.setSize(Math.round(W * 0.75), Math.round(VH * 0.75), false); esc.camara.aspect = W / VH; esc.camara.updateProjectionMatrix();
esc.dibujar = (c) => { esc.renderer.render(esc.escena, esc.camara); c.save(); c.imageSmoothingQuality = 'high'; c.drawImage(esc.lienzoGL, 0, 0, W, VH); c.restore(); return esc; };
esc.escena.fog.near = 16; esc.escena.fog.far = 60;
const P = cargarPoses(), par = crearPareja(esc, { distancia: 1.6 }); crearAreaWKF(esc);
const { aka, ao } = par; const d = new Diagrama3D(esc, aka);
const proy = (v) => { const q = v.clone().project(esc.camara); return { x: (q.x + 1) / 2 * W, y: (1 - q.y) / 2 * VH }; };
const U = { prog: (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a))), ease: (x) => x * x * (3 - 2 * x) };
const CAMP = { azimut: -90, distancia: 6.8, elevacion: 3, fov: 24, centro: [0, 0.95, 0] };
const SIT = {
  2: { tec: 'mawashi-geri-chudan', atk: 'ao', rastro: 'tobilloD', ven: 0.5 },
  4: { tec: 'mawashi-geri-jodan', hueco: 0.05, rastro: 'tobilloD', ven: 0.5 },
  6: { tec: 'gyaku-zuki-union', atk: 'ao', rastro: 'manoD', ven: 0.45 },
  8: { tec: 'gyaku-zuki-chudan', atk: 'ao', rastro: 'manoD', ven: 0.45 },
};
// ---------- 2D ----------
function texto(partes, y0, s, { ancho = 960, lh = 1.14, centro = W / 2 } = {}) {
  ctx.save(); ctx.font = `900 ${s}px ${FUENTE}`; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  const pal = []; for (const [t, c] of partes) for (const w of t.split(' ')) if (w) pal.push([w, c || TINTA]);
  const sp = ctx.measureText(' ').width, lineas = [[]]; let ac = 0;
  for (const p of pal) { const w = ctx.measureText(p[0]).width; if (ac + w > ancho && lineas.at(-1).length) { lineas.push([]); ac = 0; } lineas.at(-1).push([...p, w]); ac += w + sp; }
  const alto = lineas.length * s * lh; let y = y0 - alto / 2 + s * lh / 2;
  for (const L of lineas) { const tot = L.reduce((a, p) => a + p[2], 0) + sp * (L.length - 1); let x = centro - tot / 2; for (const p of L) { ctx.fillStyle = p[1]; ctx.fillText(p[0], x, y); x += p[2] + sp; } y += s * lh; }
  ctx.restore(); return lineas.length;
}
function caja(x, y, w, h, r = 22) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); }
function marcador(a, b, { tachado = false } = {}) { // viewport coords
  const w = 330, h = 120, x = W / 2 - w / 2, y = 24; ctx.save(); ctx.fillStyle = PAPEL; ctx.strokeStyle = TINTA; ctx.lineWidth = 6; caja(x, y, w, h); ctx.fill(); ctx.stroke();
  ctx.fillStyle = ROJO; ctx.beginPath(); ctx.arc(x + 38, y + h / 2, 14, 0, 7); ctx.fill(); ctx.fillStyle = AZUL; ctx.beginPath(); ctx.arc(x + w - 38, y + h / 2, 14, 0, 7); ctx.fill();
  ctx.fillStyle = TINTA; ctx.font = `900 92px ${FUENTE}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(`${a} – ${b}`, W / 2, y + h / 2 + 4);
  if (tachado) { ctx.strokeStyle = ROJO; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + 20, y + 16); ctx.lineTo(x + w - 20, y + h - 16); ctx.moveTo(x + w - 20, y + 16); ctx.lineTo(x + 20, y + h - 16); ctx.stroke(); }
  ctx.restore();
}
function icono(ok, cx, cy, r) { ctx.save(); ctx.fillStyle = ROJO; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill(); ctx.strokeStyle = PAPEL; ctx.lineWidth = r * 0.2; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath();
  if (ok) { ctx.moveTo(cx - r * 0.45, cy + r * 0.02); ctx.lineTo(cx - r * 0.1, cy + r * 0.38); ctx.lineTo(cx + r * 0.5, cy - r * 0.38); }
  else { ctx.moveTo(cx - r * 0.4, cy - r * 0.4); ctx.lineTo(cx + r * 0.4, cy + r * 0.4); ctx.moveTo(cx + r * 0.4, cy - r * 0.4); ctx.lineTo(cx - r * 0.4, cy + r * 0.4); }
  ctx.stroke(); ctx.restore(); }
function respuesta(ok, n) { const w = 470, h = 220, x = W / 2 - w / 2, y = VH - h - 26; ctx.save(); ctx.fillStyle = PAPEL; ctx.strokeStyle = TINTA; ctx.lineWidth = 7; caja(x, y, w, h, 30); ctx.fill(); ctx.stroke(); ctx.restore();
  icono(ok, x + 120, y + h / 2, 72); ctx.save(); ctx.fillStyle = ROJO; ctx.font = `900 190px ${FUENTE}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(n), x + 335, y + h / 2 + 10); ctx.restore(); }
function halo(c, r, a = 0.18) { ctx.save(); ctx.strokeStyle = ROJO; ctx.lineWidth = 7; ctx.beginPath(); ctx.arc(c.x, c.y, r, 0, 7); ctx.stroke(); ctx.globalAlpha = a; ctx.fillStyle = ROJO; ctx.fill(); ctx.restore(); }
function cruz(c, r) { ctx.save(); ctx.strokeStyle = ROJO; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(c.x - r, c.y - r); ctx.lineTo(c.x + r, c.y + r); ctx.moveTo(c.x + r, c.y - r); ctx.lineTo(c.x - r, c.y + r); ctx.stroke(); ctx.restore(); }
function regla(a, b, txt) { const A = proy(a), B = proy(b), mx = (A.x + B.x) / 2, my = Math.min(A.y, B.y) - 120; ctx.save(); ctx.strokeStyle = ROJO; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(A.x, A.y - 18); ctx.lineTo(A.x, A.y + 18); ctx.moveTo(B.x, B.y - 18); ctx.lineTo(B.x, B.y + 18); ctx.moveTo(A.x, A.y); ctx.lineTo(B.x, B.y); ctx.stroke();
  ctx.setLineDash([8, 8]); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(mx, (A.y + B.y) / 2 - 20); ctx.lineTo(mx, my + 40); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.font = `900 80px ${FUENTE}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = 20; ctx.strokeStyle = PAPEL; ctx.strokeText(txt, mx, my); ctx.fillStyle = ROJO; ctx.fillText(txt, mx, my); ctx.restore(); }
function rotulos(akaIzq) { ctx.save(); ctx.font = `900 56px ${FUENTE}`; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = 18; ctx.strokeStyle = PAPEL;
  const R = (t, col, izq) => { ctx.textAlign = izq ? 'left' : 'right'; const x = izq ? 36 : W - 36; ctx.strokeText(t, x, 60); ctx.fillStyle = col; ctx.fillText(t, x, 60); }; R('Aka', ROJO, akaIzq); R('Ao', AZUL, !akaIzq); ctx.restore(); }
// ---------- escena 3D de una situación ----------
function situacion(n, tt) { // tt: tiempo del giro (solo 8)
  const c = SIT[n]; par.colocar(1.6); const X = crearTecnica(par, P, c.tec, { atacante: c.atk, hueco: c.hueco }); X.poner(0.7);
  const [cx, cz] = par.centro(); const cam = { ...CAMP }; if (c.atk === 'ao') cam.azimut = n === 8 ? 55 : 90;
  const kk = c.atk === 'ao' ? ao : aka; d.k = kk;
  const fgiro = n === 8 ? U.ease(U.prog(tt ?? 0, 0.5, 1.5)) : 0;
  d.rastro((tau) => { X.poner(tau); return kk.punto(c.rastro); }, { t: 0.7, ventana: c.ven, muestras: 24 }); X.poner(0.7);
  if (n === 8 && fgiro > 0) ao.aplicarPose(mezclar(P['gyaku-zuki-kiai'], P['espalda-tras-puno'], fgiro));
  aka.cara({ cejas: -0.5 }); ao.cara({ ojos: 0.6, cejas: 0.5 });
  esc.sombraEn(cx, cz); esc.orbita({ ...cam, centro: [cx + cam.centro[0], cam.centro[1], cz] });
  return X;
}
const FIN = 'Adultos, reglamento WKF 2026';
function banda(partes, s = 62, extra) { ctx.save(); ctx.fillStyle = PAPEL; ctx.fillRect(0, 0, W, BAND); ctx.fillStyle = TINTA; ctx.fillRect(0, BAND - 6, W, 6); ctx.restore(); texto(partes, BAND / 2 - 4, s, extra); }
function dibujar(i, tt) { // i = 1..10
  ctx.clearRect(0, 0, W, H); d.limpiar(); ctx.save(); ctx.translate(0, BAND);
  if (i === 1) { par.colocar(2.4); aka.aplicarPose(P.kamae); ao.aplicarPose(P.kamae); aka.cara({ cejas: -0.5 }); ao.cara({ ojos: 0.6, cejas: 0.5 });
    const [cx, cz] = par.centro(); esc.sombraEn(cx, cz); esc.orbita({ azimut: -62, distancia: 8.2, elevacion: 4, fov: 24, centro: [cx, 1.0, cz] }); esc.dibujar(ctx);
    marcador(0, 0);
    // flecha de desliza
    ctx.save(); ctx.strokeStyle = TINTA; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const ax = W - 130, ay = VH - 170; ctx.beginPath(); ctx.moveTo(ax - 50, ay); ctx.lineTo(ax + 40, ay); ctx.moveTo(ax + 5, ay - 38); ctx.lineTo(ax + 45, ay); ctx.lineTo(ax + 5, ay + 38); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.fillStyle = PAPEL; ctx.fillRect(0, VH - 100, W, 100); ctx.fillStyle = TINTA; ctx.fillRect(0, VH - 100, W, 5); ctx.restore(); ctx.save(); ctx.font = `800 50px ${FUENTE}`; ctx.fillStyle = TINTA; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(FIN, W / 2, VH - 48); ctx.restore();
    ctx.restore(); banda([['¿Eres '], ['juez', ROJO], [' de kumite? ¿Puntúa o no?']].map(([a, b]) => [a, b]), 86, { ancho: 980 }); return; }
  if (i === 10) { par.colocar(1.5); aka.aplicarPose(P.rei); ao.aplicarPose(P.rei); aka.cara({ cejas: 0 }); ao.cara({ cejas: 0 });
    const [cx, cz] = par.centro(); esc.sombraEn(cx, cz); esc.orbita({ azimut: -90, distancia: 7.6, elevacion: 4, fov: 24, centro: [cx, 0.95, cz] }); esc.dibujar(ctx);
    // marcador final _ / 4
    ctx.save(); ctx.fillStyle = PAPEL; ctx.strokeStyle = TINTA; ctx.lineWidth = 6; caja(W / 2 - 215, 24, 430, 120); ctx.fill(); ctx.stroke(); ctx.strokeStyle = ROJO; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(W / 2 - 170, 100); ctx.lineTo(W / 2 - 80, 100); ctx.stroke();
    ctx.fillStyle = TINTA; ctx.font = `900 92px ${FUENTE}`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('/ 4', W / 2 - 40, 88); ctx.restore();
    ctx.save(); ctx.fillStyle = PAPEL; ctx.fillRect(0, VH - 100, W, 100); ctx.fillStyle = TINTA; ctx.fillRect(0, VH - 100, W, 5); ctx.font = `800 50px ${FUENTE}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('Fuente: WKF 2026.', W / 2, VH - 48); ctx.restore();
    ctx.restore(); banda([['¿Cuántas acertaste?', ROJO], ['Cuéntalo en los comentarios.']], 80, { ancho: 980 }); return; }
  const n = { 2: 2, 3: 2, 4: 4, 5: 4, 6: 6, 7: 6, 8: 8, 9: 8 }[i]; const resp = [3, 5, 7, 9].includes(i);
  const X = situacion(n, i === 9 ? 99 : tt); esc.dibujar(ctx);
  if (n === 4) regla(aka.punto('tobilloD'), ao.punto('cabeza'), '5 cm');
  const hom = () => { const a = aka.punto('hombroI'), b = aka.punto('hombroD'), m = ao.punto('manoD'); return proy(a.distanceTo(m) < b.distanceTo(m) ? a : b); };
  if (n === 6) { const h = hom(); halo(h, 46, resp ? 0.28 : 0.12); if (i === 7) cruz(h, 52); }
  if (i === 2) rotulos(false);
  let marc = [0, 0], tach = false, ans = null, txt;
  if (i === 2) txt = [['Ao clava un mawashi-geri (patada circular) al abdomen, controlado. '], ['¿Puntúa?', ROJO]];
  if (i === 3) { marc = [0, 2]; ans = [true, 2]; txt = [['Sí:', ROJO], [' 2 puntos (waza-ari). Patada al cuerpo: 2. Art. 8.6']]; }
  if (i === 4) txt = [['Aka patea a la cabeza y se detiene a 5 cm. '], ['¿Puntúa?', ROJO]];
  if (i === 5) { marc = [3, 0]; ans = [true, 3]; txt = [['Sí:', ROJO], [' 3 puntos (ippon). Cabeza: hasta 5 cm. Arts. 8.6 y 8.8']]; }
  if (i === 6) txt = [['Ao golpea la unión brazo-hombro de aka. '], ['¿Puntúa?', ROJO]];
  if (i === 7) { ans = [false, 0]; txt = [['No:', ROJO], [' 0 puntos. La unión brazo-hombro no es zona válida. Art. 8.4']]; }
  if (i === 8) { marc = [0, 1]; txt = [['Ao conecta un puñetazo perfecto y se da la vuelta. '], ['¿Puntúa?', ROJO]]; }
  if (i === 9) { tach = true; ans = [false, 0]; txt = [['No:', ROJO], [' 0 puntos. Dar la espalda anula la técnica. Art. 8.11 e']]; }
  marcador(marc[0], marc[1], { tachado: tach }); if (ans) respuesta(ans[0], ans[1]);
  ctx.restore(); banda(txt, 64, { ancho: 980 });
}
// t: 0..9 = diapositiva 1..10 (8 = fotograma 0 del vídeo, 9 = último). En el vídeo (window.VIDEO): t = segundos.
window.render = (t) => {
  if (window.VIDEO) { dibujar(8, t); return; }
  dibujar(Math.round(t) + 1, 99);
};
window.DURACION = 3;
