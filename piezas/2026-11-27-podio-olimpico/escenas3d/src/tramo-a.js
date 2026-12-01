// Ayudas propias del tramo A (planos 2-5). No modifica podio.js.
import { U, THREE } from './podio.js';
export const PAPEL = '#F4EFE6', TINTA = '#1A1A1A';
// Fondo de papel con trama muy suave (determinista)
export function fondoPapel(c, t = 0) {
  c.save(); c.fillStyle = PAPEL; c.fillRect(0, 0, 1080, 1920);
  const g = c.createRadialGradient(540, 900, 200, 540, 960, 1300); g.addColorStop(0, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(160,130,90,0.18)');
  c.fillStyle = g; c.fillRect(0, 0, 1080, 1920);
  c.strokeStyle = 'rgba(26,26,26,0.035)'; c.lineWidth = 2;
  for (let y = 120; y < 1920; y += 96) { c.beginPath(); c.moveTo(0, y); c.lineTo(1080, y); c.stroke(); }
  c.restore();
}
// Suelo de plaza (para la fachada)
export function plaza() {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({ color: '#C9B28C', roughness: 0.95 }));
  m.rotation.x = -Math.PI / 2; m.position.y = 0.002; m.receiveShadow = true; return m;
}
// Cruce de papel (0 -> 1 -> 0) alrededor del instante tc, duración d
export function cruce(c, t, tc, d = 0.15) {
  const a = 1 - Math.min(1, Math.abs(t - tc) / (d / 2)); if (a <= 0) return;
  c.save(); c.globalAlpha = a * 0.9; c.fillStyle = PAPEL; c.fillRect(0, 0, 1080, 1920); c.restore();
}
// Marco oscuro con hueco cuadrado: deja ver el tatami del suelo como un área de combate cuadrada
export function marcoCuadrado(lado = 7, color = '#4A3C2E') {
  const s = new THREE.Shape(); s.moveTo(-30, -30); s.lineTo(30, -30); s.lineTo(30, 30); s.lineTo(-30, 30); s.closePath();
  const h = new THREE.Path(); const q = lado / 2; h.moveTo(-q, -q); h.lineTo(-q, q); h.lineTo(q, q); h.lineTo(q, -q); h.closePath(); s.holes.push(h);
  const m = new THREE.Mesh(new THREE.ShapeGeometry(s), new THREE.MeshStandardMaterial({ color, roughness: 0.9 }));
  m.rotation.x = -Math.PI / 2; m.position.y = 0.004; m.receiveShadow = true; return m;
}
// Marcador propio (corrige el de podio.js: la cifra de la barra más alta salía fuera del recuadro y chocaba con la tarjeta).
// cols=[{valor,color:'rojo'|'tinta',bandera}], p = contador 0..1. Recuadro y0-160 .. y0+alto+330.
import { bandera, ROJO } from './podio.js';
export function marcadorA(c, cols, p, { x0 = 130, y0 = 640, ancho = 820, alto = 520, tam = 130, alfa = 1 } = {}) {
  const max = Math.max(...cols.map((q) => q.valor)), cw = ancho * 0.4, gap = ancho - 2 * cw, base = y0 + alto;
  c.save(); c.globalAlpha = alfa;
  c.fillStyle = 'rgba(26,26,26,0.06)'; c.strokeStyle = TINTA; c.lineWidth = 6;
  c.beginPath(); c.roundRect(x0 - 40, y0 - 160, ancho + 80, alto + 490, 36); c.fill(); c.stroke();
  cols.forEach((q, i) => {
    const x = x0 + i * (cw + gap), h = alto * 0.78 * (q.valor / max) * p, col = q.color === 'rojo' ? ROJO : TINTA;
    c.fillStyle = col; c.beginPath(); c.roundRect(x, base - h, cw, Math.max(h, 1), 14); c.fill();
    c.textAlign = 'center'; c.font = `900 ${tam}px "Noto Sans CJK JP","DejaVu Sans",sans-serif`; c.fillStyle = col;
    c.fillText((q.valor * p).toFixed(2).replace('.', ','), x + cw / 2, base - h - 30);
    if (q.bandera) bandera(c, q.bandera, x + cw / 2 - 90, base + 110, 180, { t: 0, onda: 0.3, asta: false });
  });
  c.strokeStyle = TINTA; c.lineWidth = 8; c.beginPath(); c.moveTo(x0 - 20, base); c.lineTo(x0 + ancho + 20, base); c.stroke();
  c.restore();
}
