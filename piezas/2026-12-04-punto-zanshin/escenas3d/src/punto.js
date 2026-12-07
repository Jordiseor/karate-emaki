// Assets propios de la pieza «Tu puño llegó y no hay punto» (2026-12-04-punto-zanshin). Sobre overlay2d / kumite3d, sin modificarlos.
// import * as Q from './punto.js'   (rutas relativas a animacion/3d: ../../../../animacion/3d/)
// Todo es determinista (solo depende de los argumentos p 0..1). 2D en el lienzo 1080×1920 TRAS esc.dibujar(ctx); texto ≥ 48 px, zona segura 250/350.
import { THREE } from '../../../../animacion/3d/kumite3d.js';
import { overlay } from '../../../../animacion/3d/overlay2d.js';
export const ROJO = '#C8102E', TINTA = '#1A1A1A', PAPEL = '#F4EFE6', GRIS = '#8A847A';
const cl = (x) => Math.max(0, Math.min(1, x)), ease = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
const eb = (x) => { x = cl(x); const c = 1.70158 + 1; return 1 + c * Math.pow(x - 1, 3) + 1.70158 * Math.pow(x - 1, 2); };   // rebote
const FUENTE = () => (window.EMAKI && window.EMAKI.marca.fuente.titulo) || 'sans-serif';
const txt = (ctx, s, x, y, size, color = TINTA, o = {}) => {
  size = Math.max(48, size); ctx.save(); ctx.globalAlpha = o.alfa ?? 1; ctx.font = `${o.peso || 900} ${size}px ${FUENTE()}`; ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.26; ctx.strokeStyle = 'rgba(244,239,230,0.95)'; ctx.strokeText(s, x, y); ctx.fillStyle = color; ctx.fillText(s, x, y); ctx.restore();
};

// ---------------------------------------------------------------------------
// 0. Distancia real (m) del puño / pie de aka a la cabeza de ao (esfera r 0,19, igual que kumite3d) y alineación del pie.
//    parte: 'mano' (manoD, margen 0,05) | 'pie' (tobillo, punta, talón, medio; márgenes de kumite3d). Devuelve metros de superficie a superficie.
const muestras = (aka, parte) => parte === 'mano' ? [[aka.punto('manoD'), 0.05]]
  : [[aka.punto('tobilloD'), 0.05], [aka.punto('puntaD'), 0.04], [aka.punto('talonD'), 0.045], [aka.punto('tobilloD').lerp(aka.punto('puntaD'), 0.5), 0.045]];
export function distanciaCabeza(aka, ao, parte = 'mano') {
  const c = ao.punto('cabeza'); let m = 9;
  for (const [p, g] of muestras(aka, parte)) m = Math.min(m, p.distanceTo(c) - 0.19 - g);
  return m;
}
// Puntos de superficie [a, b] para la regla: a = superficie del puño/pie más cercano a la cabeza, b = superficie de la cabeza. |a-b| = distanciaCabeza (m).
export function puntosRegla(aka, ao, parte = 'mano') {
  const c = ao.punto('cabeza'); let mejor = null;
  for (const [p, g] of muestras(aka, parte)) { const d = p.distanceTo(c) - 0.19 - g; if (!mejor || d < mejor.d) mejor = { d, p, g }; }
  const u = c.clone().sub(mejor.p).normalize();
  return [mejor.p.clone().addScaledVector(u, mejor.g), c.clone().addScaledVector(u, -0.19)];
}
// Mueve a `ao` en horizontal hasta que la distancia sea `hueco` (patada: 0,05; mano: usa par.alinear('gyaku-zuki-jodan', { hueco: 0.02 })).
export function alinearCabeza(aka, ao, parte, hueco, aplicar = null) {
  for (let it = 0; it < 80; it++) {
    const c = ao.punto('cabeza'); let mejor = null;
    for (const [p, g] of muestras(aka, parte)) { const d = p.distanceTo(c) - 0.19 - g; if (!mejor || d < mejor.d) mejor = { d, p }; }
    const e = mejor.d - hueco; if (Math.abs(e) < 0.0005) break;
    const v = c.clone().sub(mejor.p); v.y = 0; if (v.lengthSq() < 1e-8) break; v.normalize();
    const b = ao.base; ao.colocar(b.x - v.x * e * 0.8, b.z - v.z * e * 0.8, b.rumbo); if (aplicar) aplicar(ao);
  }
  return distanciaCabeza(aka, ao, parte);
}

// ---------------------------------------------------------------------------
// 1. Marcador 2D de puntos. valor: '0' | '1' | … (cifra roja grande en panel) o null → barra sin cifra (plano 11) con `nivel` 0..1.
//    p = entrada (pop con rebote); golpe 0..1 = sacudida al cambiar (plano 10: baja a 0). Arriba: y ≥ 250.
export function marcador(ctx, { valor = '0', nivel = 0, x = 540, y = 330, p = 1, tam = 150, rotulo = 'PUNTOS', color = ROJO, golpe = 0 } = {}) {
  if (p <= 0) return;
  const s = 0.6 + 0.4 * eb(p), w = valor == null ? 480 : 330, h = tam + 60, sx = Math.sin(golpe * 40) * 8 * (1 - golpe);
  ctx.save(); ctx.translate(x + sx, y); ctx.scale(s, s); ctx.globalAlpha = cl(p * 3);
  ctx.fillStyle = 'rgba(244,239,230,0.96)'; ctx.strokeStyle = TINTA; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 22); ctx.fill(); ctx.stroke();
  if (valor == null) {   // barra de puntos sin cifra: 3 pastillas que se rellenan
    for (let i = 0; i < 3; i++) { const f = cl(nivel * 3 - i), bx = -150 + i * 105; ctx.fillStyle = 'rgba(26,26,26,0.12)'; ctx.beginPath(); ctx.roundRect(bx - 40, -34, 80, 68, 14); ctx.fill();
      if (f > 0) { ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(bx - 40, -34, 80 * f, 68, 14); ctx.fill(); } }
  } else { ctx.restore(); txt(ctx, String(valor), x + sx, y + 6, tam, color, { alfa: cl(p * 3) }); return; }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// 2. Regla roja: mide de verdad la distancia puño/pie → cara y la dibuja pegada al golpe.
//    a, b: Vector3 (p. ej. aka.punto('manoD'), ao.punto('cabeza')). Lupa: la cota se separa `cota` px del golpe y, si el hueco se ve corto (< minPx 300 px), se dibuja ensanchada con dos líneas que la unen a los puntos medidos. o: { texto: '2 cm', p: 0..1 (se traza), cota: -110 (px; <0 arriba), etiqueta: 'cabeza', tam: 72, cm: distancia real }
//    Devuelve { cm, px } (distancia real en cm entre a y b si no pasas o.cm; ojo: a y b son puntos, no superficies).
export function regla(ctx, esc, a, b, o = {}) {
  const A = esc.proyectar(a), B = esc.proyectar(b), p = o.p ?? 1, cota = o.cota ?? -110, tam = o.tam ?? 72;
  const px = Math.hypot(B.x - A.x, B.y - A.y);
  if (p <= 0) return { cm: a.distanceTo(b) * 100, px };
  let ux = (B.x - A.x) / (px || 1), uy = (B.y - A.y) / (px || 1); ux = Math.sign(B.x - A.x) || 1; uy = 0;   // la cota va siempre horizontal (se lee mejor)
  const nx = 0, ny = cota < 0 ? -1 : 1;
  // Lupa: si el hueco real se ve muy corto, la regla se dibuja ensanchada (minPx) y dos líneas la unen a los puntos medidos
  const half = Math.max(px, o.minPx ?? 300) / 2, M = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 }, off = Math.abs(cota);
  const A2 = { x: M.x - ux * half + nx * off, y: M.y - uy * half + ny * off }, B2 = { x: M.x + ux * half + nx * off, y: M.y + uy * half + ny * off };
  const ex = ease(p);
  ctx.save(); ctx.strokeStyle = ROJO; ctx.fillStyle = ROJO; ctx.lineWidth = 7; ctx.lineCap = 'round';
  // referencias punteadas del golpe a la cota
  ctx.setLineDash([10, 9]); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(A.x, A.y); ctx.lineTo(A2.x, A2.y); ctx.moveTo(B.x, B.y); ctx.lineTo(B2.x, B2.y); ctx.stroke(); ctx.setLineDash([]);
  // regla con marcas
  const Ex = A2.x + (B2.x - A2.x) * ex, Ey = A2.y + (B2.y - A2.y) * ex; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(A2.x, A2.y); ctx.lineTo(Ex, Ey); ctx.stroke();
  const marca = (P, l) => { ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(P.x - nx * l, P.y - ny * l); ctx.lineTo(P.x + nx * l, P.y + ny * l); ctx.stroke(); };
  marca(A2, 24); if (ex > 0.95) marca(B2, 24);
  const n = 8; for (let i = 1; i < n; i++) { const f = i / n; if (f <= ex) marca({ x: A2.x + (B2.x - A2.x) * f, y: A2.y + (B2.y - A2.y) * f }, i % 4 === 0 ? 17 : 9); }
  ctx.beginPath(); ctx.arc(A.x, A.y, 9, 0, 6.2832); ctx.arc(B.x, B.y, 9, 0, 6.2832); ctx.fill(); ctx.restore();
  const mx = (A2.x + B2.x) / 2, my = (cota < 0 ? Math.min(A2.y, B2.y) - 62 : Math.max(A2.y, B2.y) + 62);
  if (o.texto && ex > 0.85) txt(ctx, o.texto, mx, my, tam, ROJO, { alfa: cl((ex - 0.85) * 7) });
  if (o.etiqueta && ex > 0.9) txt(ctx, o.etiqueta, B.x + 40, B.y + (o.etiquetaDy ?? 150), 56, TINTA, { alfa: cl((ex - 0.9) * 10), peso: 800 });
  return { cm: a.distanceTo(b) * 100, px };
}

// ---------------------------------------------------------------------------
// 3. Ojo rojo de «conciencia del rival»: ojo almendrado con iris y pupila que mira a `mirada` (-1..1, -1..1); párpado se abre con p; rayos de atención.
//    (x, y) centro en píxeles (p. ej. esc.proyectar(k.punto('cabeza')) + desplazamiento). o: { tam: 150 (ancho), p, mirada: [1, 0], rayos: 0..1 }
export function ojo(ctx, x, y, { tam = 170, p = 1, mirada = [1, 0], rayos = 0, alfa = 1 } = {}) {
  if (p <= 0) return;
  const w = tam, h = tam * 0.5 * ease(p), pop = 0.7 + 0.3 * eb(p);
  ctx.save(); ctx.translate(x, y); ctx.scale(pop, pop); ctx.globalAlpha = alfa * cl(p * 4);
  if (rayos > 0) { ctx.strokeStyle = ROJO; ctx.lineWidth = 7; ctx.lineCap = 'round'; for (let i = -3; i <= 3; i++) { const a = -Math.PI / 2 + i * 0.32, r0 = w * 0.62, r1 = r0 + 34 * rayos; ctx.globalAlpha = alfa * rayos; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0 * 0.7 - 6); ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1 * 0.7 - 6); ctx.stroke(); } ctx.globalAlpha = alfa * cl(p * 4); }
  ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.quadraticCurveTo(0, -h * 1.9, w / 2, 0); ctx.quadraticCurveTo(0, h * 1.9, -w / 2, 0); ctx.closePath();
  ctx.fillStyle = PAPEL; ctx.fill(); ctx.save(); ctx.clip();
  const ir = w * 0.2, ix = mirada[0] * w * 0.18, iy = mirada[1] * h * 0.4;
  ctx.fillStyle = ROJO; ctx.beginPath(); ctx.arc(ix, iy, ir, 0, 6.2832); ctx.fill(); ctx.fillStyle = TINTA; ctx.beginPath(); ctx.arc(ix + mirada[0] * 4, iy, ir * 0.45, 0, 6.2832); ctx.fill();
  ctx.fillStyle = PAPEL; ctx.beginPath(); ctx.arc(ix - ir * 0.3, iy - ir * 0.3, ir * 0.14, 0, 6.2832); ctx.fill(); ctx.restore();
  ctx.lineWidth = 9; ctx.strokeStyle = ROJO; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.quadraticCurveTo(0, -h * 1.9, w / 2, 0); ctx.quadraticCurveTo(0, h * 1.9, -w / 2, 0); ctx.closePath(); ctx.stroke();
  ctx.restore();
}

// ---------------------------------------------------------------------------
// 4. Flecha de giro: arco rojo en 3D (circunferencia horizontal de radio `radio` a altura `y` alrededor de `centro`) proyectado a 2D, con punta.
//    o: { y: 1.0, radio: 0.75, desde: -60 (grados, 0 = +Z), barrido: 200, p: 0..1, grosor: 16 }
export function flechaGiro(ctx, esc, centro, { y = 1.0, radio = 0.75, desde = -60, barrido = 200, p = 1, grosor = 16, alfa = 1 } = {}) {
  if (p <= 0) return;
  const pts = [], N = 48, m = Math.max(2, Math.round(N * ease(p)));
  for (let i = 0; i <= m; i++) { const a = (desde + barrido * (i / N)) * Math.PI / 180, q = esc.proyectar(new THREE.Vector3(centro.x + Math.sin(a) * radio, y, centro.z + Math.cos(a) * radio)); pts.push(q); }
  ctx.save(); ctx.globalAlpha = alfa; ctx.strokeStyle = ROJO; ctx.fillStyle = ROJO; ctx.lineWidth = grosor; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); pts.forEach((q, i) => i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y)); ctx.stroke();
  if (m > 4) { const a = pts[pts.length - 1], b = pts[pts.length - 4], ang = Math.atan2(a.y - b.y, a.x - b.x), L = grosor * 2.6;
    ctx.beginPath(); ctx.moveTo(a.x + Math.cos(ang) * L * 0.6, a.y + Math.sin(ang) * L * 0.6); ctx.lineTo(a.x + Math.cos(ang + 2.5) * L, a.y + Math.sin(ang + 2.5) * L); ctx.lineTo(a.x + Math.cos(ang - 2.5) * L, a.y + Math.sin(ang - 2.5) * L); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// 5. Extras de la lista del storyboard
// Aspa roja sobre un punto (plano 2). p 0..1 se traza.
export function aspa(ctx, x, y, size = 150, p = 1) {
  if (p <= 0) return; ctx.save(); ctx.strokeStyle = ROJO; ctx.lineWidth = 22; ctx.lineCap = 'round'; const r = size / 2, a = ease(cl(p * 2)), b = ease(cl(p * 2 - 1));
  ctx.beginPath(); ctx.moveTo(x - r, y - r); ctx.lineTo(x - r + 2 * r * a, y - r + 2 * r * a); ctx.stroke();
  if (b > 0) { ctx.beginPath(); ctx.moveTo(x + r, y - r); ctx.lineTo(x + r - 2 * r * b, y - r + 2 * r * b); ctx.stroke(); } ctx.restore();
}
// Sello «ANULADO» (plano 10): cae con rebote y se queda ladeado. atenuado 0..1 = versión gris para el plano 11.
export function sello(ctx, { x = 540, y = 960, p = 1, texto = 'ANULADO', tam = 150, atenuado = 0, giro = -9 } = {}) {
  if (p <= 0) return; const s = 1 + 1.4 * (1 - ease(cl(p * 2.2))) + 0.06 * Math.sin(cl((p - 0.45) * 5) * 3.14), col = atenuado > 0 ? GRIS : ROJO;
  ctx.save(); ctx.translate(x, y); ctx.rotate(giro * Math.PI / 180); ctx.scale(s, s); ctx.globalAlpha = cl(p * 5) * (1 - 0.55 * atenuado);
  ctx.font = `900 ${tam}px ${FUENTE()}`; const w = ctx.measureText(texto).width + 70, h = tam + 50;
  ctx.strokeStyle = col; ctx.lineWidth = 14; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 18); ctx.stroke(); ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(-w / 2 + 14, -h / 2 + 14, w - 28, h - 28, 10); ctx.stroke();
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(texto, 0, 8); ctx.restore();
}
// Lista de seis casillas (plano 6): `marcadas` 0..6 (una a una), la casilla `ojoIdx` (0 = la primera) se destaca en rojo con un ojo. Sin números ni texto en las casillas.
export function casillas(ctx, { n = 6, marcadas = 0, ojoIdx = 3, y0 = 520, paso = 190, p = 1, pOjo = 0 } = {}) {
  for (let i = 0; i < n; i++) {
    const yy = y0 + i * paso, ap = ease(cl(p * 1.6 - i * 0.12)), m = ease(cl(marcadas - i)), esOjo = i === ojoIdx, col = esOjo && pOjo > 0 ? ROJO : TINTA;
    if (ap <= 0) continue; ctx.save(); ctx.globalAlpha = ap; ctx.translate((1 - ap) * -60, 0);
    ctx.fillStyle = 'rgba(244,239,230,0.96)'; ctx.strokeStyle = col; ctx.lineWidth = esOjo && pOjo > 0 ? 9 : 6; ctx.beginPath(); ctx.roundRect(150, yy - 62, 780, 124, 22); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(190, yy - 40, 80, 80, 12); ctx.stroke();
    if (m > 0) { ctx.strokeStyle = esOjo && pOjo > 0 ? ROJO : TINTA; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(206, yy + 2); ctx.lineTo(206 + 18 * m, yy + 2 + 20 * m); if (m > 0.5) ctx.lineTo(206 + 18 + 48 * (m - 0.5) * 2, yy + 22 - 62 * (m - 0.5) * 2); ctx.stroke(); }
    ctx.fillStyle = esOjo && pOjo > 0 ? 'rgba(200,16,46,0.14)' : 'rgba(26,26,26,0.10)'; ctx.beginPath(); ctx.roundRect(320, yy - 16, esOjo ? 360 : 520 - (i % 2) * 90, 32, 16); ctx.fill();   // barra gris = texto de apoyo sin leer
    ctx.restore();
    if (esOjo && pOjo > 0) ojo(ctx, 830, yy, { tam: 150, p: pOjo, rayos: 0 });
  }
}
// Flecha 2D de freno sobre el brazo (plano 3): flecha roja corta con tope perpendicular; de (x1,y1) hacia (x2,y2).
export function flechaFreno(ctx, x1, y1, x2, y2, p = 1, grosor = 18) {
  if (p <= 0) return; const e = ease(p), X = x1 + (x2 - x1) * e, Y = y1 + (y2 - y1) * e, ang = Math.atan2(y2 - y1, x2 - x1), L = grosor * 2.8;
  ctx.save(); ctx.strokeStyle = ROJO; ctx.fillStyle = ROJO; ctx.lineWidth = grosor; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(X - Math.cos(ang) * L * 0.5, Y - Math.sin(ang) * L * 0.5); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(X + Math.cos(ang + 2.6) * L, Y + Math.sin(ang + 2.6) * L); ctx.lineTo(X + Math.cos(ang - 2.6) * L, Y + Math.sin(ang - 2.6) * L); ctx.closePath(); ctx.fill();
  if (e > 0.9) { ctx.lineWidth = grosor * 0.7; ctx.beginPath(); ctx.moveTo(x2 - Math.sin(ang) * 60 + Math.cos(ang) * 40, y2 + Math.cos(ang) * 60 + Math.sin(ang) * 40); ctx.lineTo(x2 + Math.sin(ang) * 60 + Math.cos(ang) * 40, y2 - Math.cos(ang) * 60 + Math.sin(ang) * 40); ctx.stroke(); }
  ctx.restore();
}
export const tarjeta = (ctx, t, o) => overlay.tarjeta(ctx, t, o);   // atajo a overlay (texto de tarjeta ≥ 48 px, zona segura)

// Rótulo con trazo de pincel rojo (plano 8): el trazo se pinta de izquierda a derecha (p 0..1) y el texto de tinta entra encima (≥ 72 px).
// o: { lineas: ['Conciencia del rival', '(zanshin)'], y: 300 (borde superior), tam: 84, p, pTexto }
export function rotuloPincel(ctx, { lineas = [], y = 300, tam = 84, p = 1, pTexto = p, x = 540 } = {}) {
  tam = Math.max(72, tam); const h = lineas.length * tam * 1.2 + 60, w = 940, e = ease(p);
  if (e > 0) { ctx.save(); ctx.beginPath(); ctx.rect(x - w / 2 - 20, y - 20, (w + 40) * e, h + 80); ctx.clip();
    ctx.fillStyle = 'rgba(200,16,46,0.92)'; ctx.beginPath(); ctx.moveTo(x - w / 2, y + 14);
    for (let i = 0; i <= 10; i++) ctx.lineTo(x - w / 2 + w * i / 10, y + 6 + ((i * 37) % 9) - 4);
    for (let i = 10; i >= 0; i--) ctx.lineTo(x - w / 2 + w * i / 10, y + h - 6 - ((i * 53) % 11) + 4);
    ctx.closePath(); ctx.fill(); ctx.restore(); }
  const a = cl(pTexto * 2.5); lineas.forEach((l, i) => { ctx.save(); ctx.globalAlpha = a; ctx.font = `900 ${tam}px ${FUENTE()}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = PAPEL; ctx.fillText(l, x, y + 30 + tam * 0.6 + i * tam * 1.2); ctx.restore(); });
}
