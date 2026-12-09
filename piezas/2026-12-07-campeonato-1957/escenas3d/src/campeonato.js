// Assets propios de «campeonato-1957». Sobre animacion/3d/*, sin modificarlos. Determinista (sin Math.random/Date).
import { crearEscenario, util as U } from '../../../../animacion/3d/escenario.js';
import { cargarPoses, mezclar, Karateka3D } from '../../../../animacion/3d/karateka3d.js';
import { THREE, crearMaestro, anadirMaestro, ambiente } from '../../../../animacion/3d/historia3d.js';
export { U, mezclar, THREE, Karateka3D, cargarPoses, ambiente };
export const TINTA = '#1A1A1A', ROJO = '#C8102E', PAPEL = '#F4EFE6', CENIZA = '#8A847A';
const cl = (x) => Math.max(0, Math.min(1, x)), ease = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
export { cl, ease };
const SANS = '"Helvetica Neue", Arial, sans-serif';

// iniciar({ modo: 'tatami'|'papel', escala: 0.5 }) -> { esc, P, ctx }. 'tatami' = dojo con atardecer; 'papel' = fondo papel de marca (sin madera)
export function iniciar(o = {}) {
  const ctx = document.getElementById('c').getContext('2d');
  const tatami = (o.modo || 'tatami') === 'tatami';
  const esc = crearEscenario({ escala: o.escala ?? 0.5, fondo: tatami ? 'dojo' : 'degradado', suelo: tatami ? 'tatami' : 'madera' });
  if (tatami) ambiente(esc, 'atardecer'); else fondoPapel(esc);
  return { esc, P: cargarPoses(), ctx };
}
export function fondoPapel(esc, o = {}) {
  const c = new THREE.Color(o.color || PAPEL); esc.escena.background = c; esc.escena.fog = new THREE.Fog(c, 30, 70);
  esc.escena.traverse((m) => { if (m.isMesh && m.geometry?.type === 'PlaneGeometry' && m.geometry.parameters.width === 24) { m.material.map = null; m.material.color.set('#FFF9EE'); m.material.roughness = 1; m.material.needsUpdate = true; } });
  return esc;
}
// Maestro (Funakoshi/Nakayama): SIEMPRE silueta plana sin rostro. Pose 'maestro-manos-atras'.
export function crearSilueta(esc) { return anadirMaestro(esc, crearMaestro({ silueta: TINTA })); }
// Karateka protagonista (cinturón negro, con rostro, es figura de marca, no persona real)
export function crearKarateka(esc) { const k = new Karateka3D({ cinturon: 'negro' }); esc.escena.add(k.raiz); return k; }
// Público/siluetas: karateka en silueta con cinturón visible
export function crearPublico(esc, n = 12, o = {}) {
  o = Object.assign({ columnas: 6, sep: [0.9, 1.1], origen: [0, -3], rumbo: 0 }, o);
  const m = [];
  for (let i = 0; i < n; i++) { const k = new Karateka3D({ cinturon: i % 3 ? 'blanco' : 'negro' }); k.silueta(TINTA); k.verRostro?.(false);
    const fila = Math.floor(i / o.columnas), col = i % o.columnas;
    k.colocar(o.origen[0] + (col - (o.columnas - 1) / 2) * o.sep[0], o.origen[1] - fila * o.sep[1], o.rumbo); esc.escena.add(k.raiz); m.push(k); }
  return { miembros: m, pose(P, nombre, desfase = 0, g = 0) { // ola: pies-juntos -> rei con desfase por columna
    m.forEach((k, i) => k.aplicarPose(mezclar(P['pies-juntos'], P.rei, ease(g - (i % 6) * desfase)))); return this; } };
}
// Gimnasio genérico (sin nombre real): bloque + tejado a dos aguas. g.alzar(p 0..1) lo levanta; g.colocar(x,z)
export function crearGimnasio(o = {}) {
  o = Object.assign({ w: 5, h: 2.2, d: 3.4 }, o);
  const raiz = new THREE.Group(), muro = new THREE.Mesh(new THREE.BoxGeometry(o.w, o.h, o.d), new THREE.MeshBasicMaterial({ color: '#FFF9EE' }));
  const tej = new THREE.Mesh(new THREE.ConeGeometry(o.d * 0.72, 1.1, 4), new THREE.MeshBasicMaterial({ color: '#4A4540' }));
  tej.rotation.y = Math.PI / 4; tej.scale.set(o.w / o.d, 1, 1); tej.position.y = o.h / 2 + 0.55; muro.position.y = o.h / 2;
  const puerta = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.4, 0.05), new THREE.MeshBasicMaterial({ color: TINTA })); puerta.position.set(0, 0.7, o.d / 2 + 0.03);
  const ven = [-1.7, -0.9, 0.9, 1.7].map((x) => { const v = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.05), new THREE.MeshBasicMaterial({ color: TINTA })); v.position.set(x, o.h * 0.65, o.d / 2 + 0.03); return v; });
  const cont = new THREE.Group(); cont.add(muro, tej, puerta, ...ven); raiz.add(cont);
  const g = { raiz, alzar(p) { const e = ease(p); cont.scale.y = Math.max(0.001, e); raiz.visible = p > 0; return g; },
    colocar(x, z, rumbo = 0) { raiz.position.set(x, 0, z); raiz.rotation.y = rumbo * Math.PI / 180; return g; } };
  return g.alzar(1);
}

// ---- 2D ----
export function texto(ctx, t, x, y, size, o = {}) {
  ctx.save(); ctx.globalAlpha = o.alpha ?? 1; ctx.font = `${o.peso || 800} ${size}px ${SANS}`; ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.16; ctx.strokeStyle = o.halo || PAPEL; ctx.strokeText(t, x, y); ctx.fillStyle = o.color || TINTA; ctx.fillText(t, x, y); ctx.restore();
}
// Tarjeta con pop (7 f) desde f0; lineas: string | string[]; y entre 250 y 1570. size >= 48 (72 titulares)
export function tarjeta(ctx, f, f0, o) {
  const a = (f - f0) / 7; if (a < 0) return; const p = Math.min(1, a);
  const s = o.fijo ? 1 : (p < 0.65 ? 0.55 + 0.55 * p / 0.65 : 1.1 - 0.1 * (p - 0.65) / 0.35), L = [].concat(o.lineas), sz = o.size || 84, y = o.y ?? 330;
  const yc = y + sz * (L.length - 1) / 2;
  ctx.save(); ctx.translate(540, yc); ctx.scale(s, s); ctx.translate(-540, -yc);
  const w = Math.max(...L.map((l) => l.length)) * sz * 0.52 + 80; ctx.globalAlpha = o.fijo ? 1 : Math.min(1, p * 1.6);
  ctx.fillStyle = 'rgba(244,239,230,0.88)'; ctx.fillRect(540 - w / 2, yc - sz * L.length * 0.62, w, sz * L.length * 1.24);
  L.forEach((l, i) => texto(ctx, l, 540, y + i * sz * 1.1, sz, { color: o.color, halo: 'rgba(244,239,230,0)' })); ctx.restore();
}
// Fecha roja que cae (6 f) y rebota: texto 'p' 0..1
export function fechaRoja(ctx, f, f0, t, x, y, size = 200) {
  const a = (f - f0) / 8; if (a < 0) return; const q = Math.min(1, a), dy = -(1 - q) * (1 - q) * 360 + (q > 0.8 ? -Math.sin((q - 0.8) / 0.2 * Math.PI) * 14 : 0);
  texto(ctx, t, x, y + dy, size, { color: ROJO, alpha: Math.min(1, q * 3), peso: 900 });
}
// Rollo/línea de tiempo horizontal propia. p 0..1 recorrido; hitos [{ x (0..1), label, sub, rojo, q (aparece cuando p>=q) }]
export function lineaTiempo(ctx, p, hitos, o = {}) {
  o = Object.assign({ y: 1000, x0: 80, x1: 1000, size: 110 }, o);
  const xc = o.x0 + (o.x1 - o.x0) * ease(p);
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = CENIZA; ctx.lineWidth = 8; ctx.setLineDash([2, 22]); ctx.beginPath(); ctx.moveTo(o.x0, o.y); ctx.lineTo(o.x1, o.y); ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle = TINTA; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(o.x0, o.y); ctx.lineTo(xc, o.y); ctx.stroke(); ctx.restore();
  hitos.forEach((h) => { const q = ease((p - h.q) / 0.15); if (q <= 0) return; const hx = o.x0 + (o.x1 - o.x0) * h.x;
    ctx.save(); ctx.translate(hx, o.y); ctx.scale(0.4 + 0.6 * q, 0.4 + 0.6 * q); ctx.fillStyle = h.rojo ? ROJO : TINTA; ctx.beginPath(); ctx.arc(0, 0, 26, 0, 6.283); ctx.fill(); ctx.strokeStyle = PAPEL; ctx.lineWidth = 6; ctx.stroke(); ctx.restore();
    texto(ctx, h.label, hx, o.y + 110, o.size, { color: h.rojo ? ROJO : TINTA, alpha: Math.min(1, q * 2), peso: 900 });
    if (h.sub) texto(ctx, h.sub, hx, o.y + 110 + o.size * 0.85, 56, { alpha: Math.min(1, q * 2) }); });
  return { xc, y: o.y };
}
// Rótulo «¿?» -> «JKA» (plano 2): p 0 vacío, 1 lleno. Caja en tinta, texto >= 72
export function rotuloJKA(ctx, p, x = 540, y = 620) {
  ctx.save(); ctx.fillStyle = 'rgba(244,239,230,0.92)'; ctx.strokeStyle = TINTA; ctx.lineWidth = 10; ctx.fillRect(x - 230, y - 100, 460, 200); ctx.strokeRect(x - 230, y - 100, 460, 200); ctx.restore();
  texto(ctx, '¿?', x, y, 140, { alpha: 1 - ease(p * 2), peso: 900 }); texto(ctx, 'JKA', x, y, 150, { alpha: ease(p * 2 - 1), peso: 900 });
}
// 4 iconos (kata/kumite x individual/equipos). p 0..4 los enciende uno a uno. Rejilla 2x2 centrada en (cx,cy). Etiquetas 48 px.
export function iconosPruebas(ctx, p, cx = 540, cy = 1250) {
  const L = [['Kata', 'individual', 0, 0], ['Kata', 'equipos', 1, 0], ['Kumite', 'individual', 0, 1], ['Kumite', 'equipos', 1, 1]];
  L.forEach(([n, s, c, r], i) => { const q = ease(p - i), x = cx + (c ? 230 : -230), y = cy + (r ? 150 : -150), a = 0.25 + 0.75 * q;
    ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(244,239,230,0.9)'; ctx.strokeStyle = TINTA; ctx.lineWidth = 6; ctx.fillRect(x - 210, y - 66, 420, 132); ctx.strokeRect(x - 210, y - 66, 420, 132); ctx.restore();
    const fig = (fx, fy, esc) => { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = TINTA; ctx.beginPath(); ctx.arc(fx, fy - 26 * esc, 9 * esc, 0, 6.283); ctx.fill(); ctx.fillRect(fx - 7 * esc, fy - 14 * esc, 14 * esc, 36 * esc); ctx.restore(); };
    if (s === 'equipos') { fig(x - 150, y, 1); fig(x - 120, y, 1); fig(x - 90, y, 1); } else fig(x - 120, y, 1.3);
    texto(ctx, n, x + 50, y - 22, 56, { alpha: a, color: q > 0.5 ? TINTA : CENIZA }); texto(ctx, s, x + 50, y + 28, 48, { alpha: a }); });
}
// Silueta plana 2D genérica de Nakayama (perfil, sin rasgos): x,y = pies; h = altura en px
export function siluetaNakayama2D(ctx, x, y, h = 560, alfa = 1) {
  const u = h / 100; ctx.save(); ctx.globalAlpha = alfa; ctx.translate(x, y); ctx.scale(u, -u); ctx.fillStyle = TINTA;
  ctx.beginPath(); ctx.arc(0, 90, 7, 0, 6.283); ctx.fill(); // cabeza
  ctx.beginPath(); ctx.moveTo(-9, 80); ctx.lineTo(9, 80); ctx.lineTo(11, 45); ctx.lineTo(8, 0); ctx.lineTo(-8, 0); ctx.lineTo(-11, 45); ctx.closePath(); ctx.fill();
  ctx.fillRect(-14, 40, 5, 36); ctx.fillRect(9, 40, 5, 36); ctx.restore();
}
// Dos caminos en el suelo (plano 11): p 0..1. Flechas en tinta (no rojas); etiquetas 56 px
export function caminos(ctx, p, y0 = 1400) {
  const flecha = (x1, x2, lab, q) => { if (q <= 0) return; const yb = y0, yt = y0 - 360 * q, xt = 540 + (x2 - 540) * q;
    ctx.save(); ctx.strokeStyle = TINTA; ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(540, yb); ctx.lineTo(xt, yt); ctx.stroke();
    const ang = Math.atan2(yt - yb, xt - 540); ctx.fillStyle = TINTA; ctx.translate(xt, yt); ctx.rotate(ang); ctx.beginPath(); ctx.moveTo(30, 0); ctx.lineTo(-22, -26); ctx.lineTo(-22, 26); ctx.fill(); ctx.restore();
    texto(ctx, lab, xt, yt - 60, 60, { alpha: q }); };
  flecha(540, 230, 'Gimnasio', ease(p * 2)); flecha(540, 850, 'Dōjō', ease(p * 2 - 0.5));
}

// ---- Añadidos tramo B (9 dic) ----
// Pabellón sencillo (fachada en tonos madera/papel, ventanas claras, tejado de madera con alero). Sin nombre real. Misma API que crearGimnasio: alzar(p), colocar(x,z,rumbo), raiz.
export function crearPabellon(o = {}) {
  o = Object.assign({ w: 7, h: 3.2, d: 4 }, o);
  const B = (c) => new THREE.MeshBasicMaterial({ color: c }), caja = (w, h, d, c, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), B(c)); m.position.set(x, y, z); return m; };
  const cont = new THREE.Group(), raiz = new THREE.Group(); raiz.add(cont);
  cont.add(caja(o.w, o.h, o.d, '#E9D5B0', 0, o.h / 2, 0));                      // muro papel/yeso cálido
  cont.add(caja(o.w + 0.04, 0.5, o.d + 0.04, '#B98A5E', 0, 0.25, 0));            // zócalo madera
  cont.add(caja(o.w + 0.04, 0.16, o.d + 0.04, '#B98A5E', 0, o.h - 0.08, 0));     // friso superior
  const zf = o.d / 2 + 0.03;
  [-2.5, -1.5, 1.5, 2.5].forEach((x) => { cont.add(caja(0.82, 1.1, 0.05, '#8A5A3A', x, o.h * 0.58, zf)); cont.add(caja(0.7, 0.98, 0.06, '#FFF0C8', x, o.h * 0.58, zf + 0.01)); cont.add(caja(0.05, 0.98, 0.07, '#8A5A3A', x, o.h * 0.58, zf + 0.02)); });
  cont.add(caja(1.5, 2.0, 0.06, '#8A5A3A', 0, 1.0, zf)); cont.add(caja(0.66, 1.8, 0.07, '#C9A06C', -0.36, 0.95, zf + 0.01)); cont.add(caja(0.66, 1.8, 0.07, '#C9A06C', 0.36, 0.95, zf + 0.01));
  cont.add(caja(1.9, 0.12, 0.7, '#A99A86', 0, 0.06, zf + 0.3));                  // escalón de piedra
  const rr = o.d / 2 + 0.7, sh = new THREE.Shape(); sh.moveTo(-rr, 0); sh.lineTo(rr, 0); sh.lineTo(0, 1.3); sh.closePath();
  const tej = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: o.w + 1.4, bevelEnabled: false }), B('#7A4E32')); // tejado a dos aguas
  tej.rotation.y = Math.PI / 2; tej.position.set(-(o.w + 1.4) / 2, o.h, 0); cont.add(tej); cont.add(caja(o.w + 1.4, 0.14, o.d + 1.4, '#5E3B26', 0, o.h + 0.03, 0));
  const g = { raiz, alzar(p) { const e = ease(p); cont.scale.y = Math.max(0.001, e); raiz.visible = p > 0; return g; },
    colocar(x, z, rumbo = 0) { raiz.position.set(x, 0, z); raiz.rotation.y = rumbo * Math.PI / 180; return g; } };
  return g.alzar(1);
}
// Colorea una figura 3D (silueta) con un color cálido/ceniza y opacidad
export function tenir(raiz, color, alfa = 1) { raiz.traverse((m) => { if (m.isMesh && m.material) { const ms = [].concat(m.material); ms.forEach((q) => { if (q.color) q.color.set(color); if (alfa < 1) { q.transparent = true; q.opacity = alfa; } q.needsUpdate = true; }); } }); }
