// Assets propios de la pieza 2026-11-27-podio-olimpico (genéricos: sin aros, logos, escudos ni emblemas).
// 3D: crearPodio, crearFachada, sobre(). 2D (ctx, píxeles de 1080×1920): medalla, bandera, marcador, fichas, tacha, confeti.
// Todo determinista (depende solo de t / parámetros).
import { crearEscenario, util as U } from '../../../../animacion/3d/escenario.js';
import { Karateka3D, cargarPoses, mezclar, espejo } from '../../../../animacion/3d/karateka3d.js';
import { ponerPose } from '../../../../animacion/3d/seiza3d.js';
import { overlay } from '../../../../animacion/3d/overlay2d.js';
import { THREE } from '../../../../animacion/3d/historia3d.js';
export { U, mezclar, espejo, ponerPose, overlay, THREE, crearEscenario, cargarPoses, Karateka3D };
export const TINTA = '#1A1A1A', PAPEL = '#F4EFE6', ROJO = '#C8102E', PLATA = '#8A847A', AMARILLO = '#E3B23C';
const RNG = (s) => () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);

// ---------- 3D ----------
// Alturas de los escalones (m). Centro = 1.º; a la izquierda de pantalla (x −1.1) = 2.º; derecha (x +1.1) = 3.º.
export const ALT = { 1: 0.6, 2: 0.42, 3: 0.26 };
export const POS = { 1: [0, 0], 2: [-1.1, 0], 3: [1.1, 0] };
export function crearPodio({ ancho = 1.05, fondo = 0.95 } = {}) {
  const g = new THREE.Group();
  const mat = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.75, envMapIntensity: 0.5 });
  const cuerpo = {};
  for (const n of [1, 2, 3]) {
    const h = ALT[n], [x, z] = POS[n];
    const caja = new THREE.Mesh(new THREE.BoxGeometry(ancho, h, fondo), mat('#E9DEC9'));
    caja.position.set(x, h / 2, z); caja.castShadow = caja.receiveShadow = true; g.add(caja);
    const tapa = new THREE.Mesh(new THREE.BoxGeometry(ancho + 0.04, 0.04, fondo + 0.04), mat('#CDB78F'));
    tapa.position.set(x, h + 0.02, z); tapa.castShadow = tapa.receiveShadow = true; g.add(tapa);
    // número en la cara frontal (textura de lienzo, tinta; el 1 en rojo)
    const c = document.createElement('canvas'); c.width = c.height = 256; const q = c.getContext('2d');
    q.fillStyle = n === 1 ? ROJO : TINTA; q.font = '900 190px "Noto Sans CJK JP","DejaVu Sans",sans-serif'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(String(n), 128, 140);
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
    const num = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(0.5, h * 0.8), Math.min(0.5, h * 0.8)), new THREE.MeshBasicMaterial({ map: tx, transparent: true }));
    num.position.set(x, h * 0.48, z + fondo / 2 + 0.005); g.add(num);
    cuerpo[n] = caja;
  }
  return { raiz: g, cuerpo, alt: (n) => ALT[n], pos: (n) => POS[n] };
}
// Coloca un karateka en lo alto del escalón n (o a altura y) con una pose.
export function sobre(k, pose, n, { rumbo = 0, dz = 0, y = ALT[n] } = {}) {
  const [x, z] = POS[n];
  k.colocar(x, z + dz, rumbo); ponerPose(k, pose); k.raiz.position.y += y; k.raiz.updateMatrixWorld(true); return k;
}
// Silueta de persona real: mismo molde, sin rostro, tinta.
export function silueta(opts = {}) { const k = new Karateka3D({ cinturon: 'negro', ...opts }); k.silueta(TINTA); k.verRostro(false); return k; }

// Fachada genérica de pagoda (silueta de tinta con ligero relieve): zócalo, 2 cuerpos, 3 tejados curvos, remate. ≈ 9 m de ancho.
export function crearFachada({ color = '#2B2622' } = {}) {
  const g = new THREE.Group();
  const m = new THREE.MeshStandardMaterial({ color, roughness: 0.9, flatShading: true });
  const add = (geo, x, y, z, s = [1, 1, 1], ry = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.scale.set(...s); o.rotation.y = ry; g.add(o); return o; };
  add(new THREE.BoxGeometry(9, 0.8, 3), 0, 0.4, 0);
  add(new THREE.BoxGeometry(6, 1.6, 2.4), 0, 1.6, 0);
  // tejado: pirámide cuadrada achatada (4 lados girados 45°) con aleros
  const tejado = (ancho, y, alto) => { const o = add(new THREE.ConeGeometry(1, 1, 4), 0, y, 0, [ancho * 0.72, alto, ancho * 0.72 * 0.55], Math.PI / 4); return o; };
  tejado(10, 2.75, 1.0); add(new THREE.BoxGeometry(5, 1.2, 1.9), 0, 3.6, 0); tejado(7.4, 4.65, 0.95);
  add(new THREE.BoxGeometry(2.6, 1.0, 1.4), 0, 5.2, 0); tejado(4.6, 6.1, 0.9);
  add(new THREE.CylinderGeometry(0.05, 0.08, 1.3, 8), 0, 7.0, 0);
  add(new THREE.SphereGeometry(0.13, 10, 8), 0, 7.7, 0);
  return { raiz: g, colocar(x, y, z) { g.position.set(x, y, z); return this; } };
}

// ---------- 2D ----------
const dw = (c, f) => { c.save(); f(); c.restore(); };
// Bandera estilizada. pais: 'esp' (bandas rojo-amarillo-rojo 1:2:1, SIN escudo) | 'jpn' (disco rojo sobre blanco). Ondea con t.
export function bandera(c, pais, x, y, w, { t = 0, onda = 1, alfa = 1, asta = true } = {}) {
  const h = w * 2 / 3, N = 24;
  dw(c, () => {
    c.globalAlpha = alfa;
    if (asta) { c.fillStyle = TINTA; c.fillRect(x - 10, y - 16, 14, h + 16 + w * 0.6); c.beginPath(); c.arc(x - 3, y - 16, 14, 0, 7); c.fill(); }
    const off = (u) => Math.sin(u * 5 - t * 4) * h * 0.035 * onda * u;
    const franja = (v0, v1, color) => {
      c.beginPath();
      for (let i = 0; i <= N; i++) { const u = i / N; c.lineTo(x + u * w, y + v0 * h + off(u)); }
      for (let i = N; i >= 0; i--) { const u = i / N; c.lineTo(x + u * w, y + v1 * h + off(u)); }
      c.closePath(); c.fillStyle = color; c.fill();
    };
    if (pais === 'esp') { franja(0, 0.25, ROJO); franja(0.25, 0.75, AMARILLO); franja(0.75, 1, ROJO); }
    else {
      franja(0, 1, '#FBF8F1');
      const u = 0.5; c.beginPath(); for (let a = 0; a < 40; a++) { const th = a / 40 * Math.PI * 2; c.lineTo(x + u * w + Math.cos(th) * h * 0.3, y + h / 2 + off(u) + Math.sin(th) * h * 0.3); } c.closePath(); c.fillStyle = ROJO; c.fill();
    }
    c.lineWidth = 6; c.strokeStyle = TINTA; c.beginPath();
    for (let i = 0; i <= N; i++) { const u = i / N; c.lineTo(x + u * w, y + off(u)); }
    for (let i = N; i >= 0; i--) { const u = i / N; c.lineTo(x + u * w, y + h + off(u)); }
    c.closePath(); c.stroke();
  });
  return { w, h };
}
// Medalla 2D (disco con cinta). tipo 'oro' = rojo de marca (dato clave) con brillo; 'plata' = #8A847A. giro: vueltas (gira sobre su eje vertical).
export function medalla(c, tipo, x, y, r, { giro = 0, alfa = 1, cinta = true } = {}) {
  const col = tipo === 'oro' ? ROJO : PLATA, claro = tipo === 'oro' ? '#E5474F' : '#B9B3A8';
  const s = Math.cos(giro * Math.PI * 2), a = Math.abs(s) < 0.06 ? 0.06 : Math.abs(s);
  dw(c, () => {
    c.globalAlpha = alfa;
    if (cinta) { c.fillStyle = col; c.strokeStyle = TINTA; c.lineWidth = 6; c.beginPath(); c.moveTo(x - r * 0.9, y - r * 2.1); c.lineTo(x - r * 0.3, y - r * 2.1); c.lineTo(x + r * 0.3, y - r * 0.6); c.lineTo(x - r * 0.3, y - r * 0.6); c.closePath(); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x + r * 0.9, y - r * 2.1); c.lineTo(x + r * 0.3, y - r * 2.1); c.lineTo(x - r * 0.3, y - r * 0.6); c.lineTo(x + r * 0.3, y - r * 0.6); c.closePath(); c.fill(); c.stroke(); }
    c.translate(x, y); c.scale(a, 1);
    c.fillStyle = col; c.strokeStyle = TINTA; c.lineWidth = 8 / Math.max(a, 0.5);
    c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.stroke();
    c.lineWidth = 5; c.strokeStyle = claro; c.beginPath(); c.arc(0, 0, r * 0.74, 0, 7); c.stroke();
    // brillo y mano abierta genérica en el centro (sin emblema): una estrella de 4 puntas
    c.fillStyle = claro; c.beginPath();
    for (let i = 0; i < 8; i++) { const th = i * Math.PI / 4 - Math.PI / 2, rr = i % 2 ? r * 0.14 : r * 0.42; c.lineTo(Math.cos(th) * rr, Math.sin(th) * rr); }
    c.closePath(); c.fill();
    c.globalAlpha = alfa * 0.5; c.fillStyle = '#FFFFFF'; c.beginPath(); c.ellipse(-r * 0.45, -r * 0.5, r * 0.12, r * 0.28, 0.6, 0, 7); c.fill();
  });
}
// Destello: rayos suaves tras un punto
export function destello(c, x, y, r, t, { alfa = 1, color = '255,210,120' } = {}) {
  dw(c, () => {
    c.translate(x, y); c.rotate(t * 0.25);
    for (let i = 0; i < 12; i++) { c.rotate(Math.PI / 6); const g = c.createLinearGradient(r * 0.3, 0, r, 0); g.addColorStop(0, `rgba(${color},${0.55 * alfa})`); g.addColorStop(1, `rgba(${color},0)`); c.fillStyle = g; c.beginPath(); c.moveTo(r * 0.3, -r * 0.03); c.lineTo(r, -r * (i % 2 ? 0.07 : 0.13)); c.lineTo(r, r * (i % 2 ? 0.07 : 0.13)); c.lineTo(r * 0.3, r * 0.03); c.fill(); }
  });
}
// Marcador de diseño propio: dos columnas con barra que crece y cifra (contador 0 → valor). cols: [{valor, texto, color, bandera}]
// p = 0..1 progreso del contador (úsalo con U.easeOut). Zona segura: x 100–980, y 400–1300 por defecto.
export function marcador(c, cols, p, { x0 = 130, y0 = 460, ancho = 820, alto = 640, tam = 130, alfa = 1, ganadora = 0 } = {}) {
  const max = Math.max(...cols.map((q) => q.valor)), cw = ancho * 0.4, gap = ancho - 2 * cw;
  dw(c, () => {
    c.globalAlpha = alfa;
    c.fillStyle = 'rgba(26,26,26,0.06)'; c.strokeStyle = TINTA; c.lineWidth = 6;
    c.beginPath(); c.roundRect(x0 - 40, y0 - 40, ancho + 80, alto + 400, 36); c.fill(); c.stroke();
    cols.forEach((q, i) => {
      const x = x0 + i * (cw + gap), base = y0 + alto, h = alto * 0.92 * (q.valor / max) * p;
      c.fillStyle = q.color === 'rojo' ? ROJO : TINTA; c.beginPath(); c.roundRect(x, base - h, cw, h, 14); c.fill();
      c.textAlign = 'center'; c.font = `900 ${tam}px "Noto Sans CJK JP","DejaVu Sans",sans-serif`; c.fillStyle = q.color === 'rojo' ? ROJO : TINTA;
      const v = (q.valor * p).toFixed(2).replace('.', ',');
      c.strokeStyle = PAPEL; c.lineWidth = 12; c.lineJoin = 'round'; c.strokeText(v, x + cw / 2, base - h - 30); c.fillText(v, x + cw / 2, base - h - 30);
      if (q.bandera) bandera(c, q.bandera, x + cw / 2 - 90, base + 110, 180, { t: 0, onda: 0.3, asta: false });
    });
    c.strokeStyle = TINTA; c.lineWidth = 8; c.beginPath(); c.moveTo(x0 - 20, y0 + alto); c.lineTo(x0 + ancho + 20, y0 + alto); c.stroke();
  });
}
// Fichas de las 8 pruebas: 2 de kata (arriba) + 6 de kumite (4 + 2 abajo... en dos filas de 4). enc: nº de fichas encendidas (0..8, decimal), t0 entrada.
export function fichas(c, t, { t0 = 0, enc = 0, y0 = 560, ancho = 230, gap = 24 } = {}) {
  for (let i = 0; i < 8; i++) {
    const kata = i < 2, col = i % 4, fila = Math.floor(i / 4), e = U.prog(t, t0 + i * 0.08, t0 + i * 0.08 + 0.5), s = U.easeBack(e);
    if (e <= 0) continue;
    const cx = 540 + (col - 1.5) * (ancho + gap), cy = y0 + fila * (ancho * 1.4 + gap) + ancho * 0.7, on = U.clamp(enc - i, 0, 1);
    dw(c, () => {
      c.translate(cx, cy); c.scale(s, s); c.globalAlpha = Math.min(1, e * 2);
      c.fillStyle = on > 0 ? '#FBF8F1' : 'rgba(26,26,26,0.07)'; c.strokeStyle = TINTA; c.lineWidth = 6;
      c.beginPath(); c.roundRect(-ancho / 2, -ancho * 0.7, ancho, ancho * 1.4, 24); c.fill(); c.stroke();
      if (on > 0) { c.strokeStyle = kata ? ROJO : TINTA; c.lineWidth = 6 + 6 * on; c.beginPath(); c.roundRect(-ancho / 2 + 8, -ancho * 0.7 + 8, ancho - 16, ancho * 1.4 - 16, 18); c.stroke(); }
      c.fillStyle = on > 0 ? TINTA : 'rgba(26,26,26,0.35)';
      const u = ancho / 230; c.scale(u, u); // mini silueta: kata = zenkutsu (piernas abiertas) · kumite = kamae (guardia, puños arriba)
      c.beginPath(); c.arc(0, -105, 24, 0, 7); c.fill();
      c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = c.fillStyle; c.lineWidth = 17;
      c.beginPath(); c.moveTo(0, -78); c.lineTo(0, -5); c.stroke();
      c.beginPath(); if (kata) { c.moveTo(0, -5); c.lineTo(-52, 40); c.lineTo(-62, 100); c.moveTo(0, -5); c.lineTo(58, 30); c.lineTo(64, 100); } else { c.moveTo(0, -5); c.lineTo(-30, 50); c.lineTo(-40, 100); c.moveTo(0, -5); c.lineTo(34, 50); c.lineTo(48, 100); } c.stroke();
      c.beginPath(); if (kata) { c.moveTo(0, -65); c.lineTo(-48, -35); c.moveTo(0, -65); c.lineTo(46, -50); c.lineTo(80, -40); } else { c.moveTo(0, -65); c.lineTo(34, -52); c.lineTo(30, -92); c.moveTo(0, -65); c.lineTo(50, -40); c.lineTo(52, -78); } c.stroke();
    });
  }
}
// Tarjeta-calendario con tachón rojo. p = 0..1 del tachón (cruz que se traza). Sin logos ni cifras de ciudad: solo texto.
export function calendario(c, { x = 540, y = 800, w = 760, h = 360, lineas = ['París', '2024'], tacha = 0, alfa = 1 } = {}) {
  dw(c, () => {
    c.globalAlpha = alfa; c.translate(x, y);
    c.fillStyle = '#FBF8F1'; c.strokeStyle = TINTA; c.lineWidth = 7; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, 26); c.fill(); c.stroke();
    c.fillStyle = TINTA; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, 80, [26, 26, 0, 0]); c.fill();
    c.fillStyle = PAPEL; for (const s of [-1, 1]) { c.beginPath(); c.arc(s * w * 0.28, -h / 2, 16, 0, 7); c.fill(); }
    c.fillStyle = TINTA; c.textAlign = 'center'; c.textBaseline = 'middle';
    lineas.forEach((l, i) => { c.font = `900 ${i ? 120 : 84}px "Noto Sans CJK JP","DejaVu Sans",sans-serif`; c.fillText(l, 0, i ? 130 : 20); });
    c.strokeStyle = ROJO; c.lineWidth = 26; c.lineCap = 'round';
    const a = U.clamp(tacha * 2), b = U.clamp(tacha * 2 - 1);
    if (a > 0) { c.beginPath(); c.moveTo(-w * 0.42, -h * 0.4); c.lineTo(-w * 0.42 + w * 0.84 * a, -h * 0.4 + h * 0.8 * a); c.stroke(); }
    if (b > 0) { c.beginPath(); c.moveTo(w * 0.42, -h * 0.4); c.lineTo(w * 0.42 - w * 0.84 * b, -h * 0.4 + h * 0.8 * b); c.stroke(); }
  });
}
// Confeti de papel (tinta, rojo y papel claro). cae desde y=-100; determinista por semilla.
export function confeti(c, t, { t0 = 0, n = 70, semilla = 7, alfa = 1 } = {}) {
  const r = RNG(semilla), tt = t - t0; if (tt < 0) return;
  dw(c, () => {
    for (let i = 0; i < n; i++) {
      const x0 = r() * 1080, v = 260 + r() * 260, ph = r() * 6.28, w = 14 + r() * 12, ret = r() * 1.2, col = r() < 0.45 ? ROJO : (r() < 0.6 ? TINTA : '#FBF8F1');
      const q = tt - ret; if (q < 0) continue;
      const y = -60 + v * q, x = x0 + Math.sin(q * 2 + ph) * 60; if (y > 2000) continue;
      c.globalAlpha = alfa; c.save(); c.translate(x, y); c.rotate(q * 3 + ph); c.scale(1, Math.cos(q * 5 + ph)); c.fillStyle = col; c.strokeStyle = TINTA; c.lineWidth = 3; c.fillRect(-w / 2, -w / 4, w, w / 2); c.strokeRect(-w / 2, -w / 4, w, w / 2); c.restore();
    }
  });
}
// Signo de interrogación grande de tinta con trazo rojo debajo (plano 9). p = 0..1
export function interrogacion(c, x, y, tam, p = 1) {
  dw(c, () => {
    c.globalAlpha = U.clamp(p * 3); c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    c.font = `900 ${tam}px "Noto Sans CJK JP","DejaVu Sans",sans-serif`; c.fillStyle = TINTA; c.strokeStyle = PAPEL; c.lineWidth = 14; c.lineJoin = 'round';
    c.strokeText('?', x, y); c.fillText('?', x, y);
    c.strokeStyle = ROJO; c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - tam * 0.25, y + 60); c.lineTo(x - tam * 0.25 + tam * 0.5 * U.easeOut(p), y + 60); c.stroke();
  });
}
