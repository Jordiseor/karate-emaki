// KARATE EMAKI · pieza 2026-11-30-examen-minuto · burbujas de pensamiento 2D (se dibujan DESPUÉS de esc.dibujar(ctx)).
// Rojo #C8102E con contorno de tinta y texto en papel (≥ 48 px). Deterministas (solo dependen de t). Necesita marca.js cargado antes.
//
// burbuja(ctx, t, o) → { escala, alfa, x, y, w, h, vivo }
//   o.lineas   'texto' | ['línea 1','línea 2']      (omitir con vacia:true)
//   o.x, o.y   centro de la burbuja (px). Se mantiene dentro de la zona segura (250 arriba / 350 abajo / 70 lados) salvo fijo:true
//   o.size     tamaño del texto (56 por defecto; mínimo 48)
//   o.cola     [x, y] punto de la cabeza hacia el que apuntan los 3 circulitos de la cola
//   o.t0       instante de aparición; aparece con rebote en o.dur (0,45 s). o.escala0 > 0: ya está visible en t0 con esa escala (bucle 7→1)
//   o.tiembla  0..1 amplitud del temblor (≈ 5 px a 1); o.flota 0..1 balanceo lento (por defecto 0,25)
//   o.encoger  0..1 burbuja «encogida» y quieta (plano 3): escala 1 → 0,8 y tiembla/flota → 0. Admite animación: pásalo calculado
//   o.apagar   { t0, dur: 0.8 }  se infla un poco, se desinfla (squash), pasa a ceniza y se desvanece, sin explosión
//   o.vacia    true → sin texto, con cursor que parpadea (o.cursor: false lo quita); o.dim: { w, h } fija su tamaño (usa medir())
//   o.semilla  número que desfasa temblor y balanceo para que no vayan a la vez
// medir(ctx, { lineas, size }) → { w, h } tamaño de la burbuja con ese texto.
const M = () => window.EMAKI.marca;
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const prog = (t, a, b) => cl((t - a) / (b - a));
const fr = (x) => x - Math.floor(x);
const TINTA = '#1A1A1A', PAPEL = '#F4EFE6', ROJO = '#C8102E', CENIZA = '#8A847A';
const mix = (a, b, f) => { const pa = [1, 3, 5].map((i) => parseInt(a.substr(i, 2), 16)), pb = [1, 3, 5].map((i) => parseInt(b.substr(i, 2), 16)); return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * f)).join(',')})`; };
const back = (p) => { if (p <= 0) return 0; if (p >= 1) return 1; const c1 = 2.2, c3 = c1 + 1; return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2); }; // rebote (easeOutBack)

const lin = (l) => (Array.isArray(l) ? l : [l ?? '']).map(String);
export function medir(ctx, { lineas, size = 56, peso = 900 } = {}) {
  const L = lin(lineas), s = Math.max(48, size);
  ctx.save(); ctx.font = `${peso} ${s}px ${M().fuente.titulo}`;
  const w = Math.max(...L.map((l) => ctx.measureText(l).width), s * 2.2); ctx.restore();
  return { w: w + s * 1.1, h: L.length * s * 1.12 + s * 0.8 };
}

// Silueta de nube: elipse + lóbulos alrededor. «grow» engorda para el contorno de tinta.
function nube(ctx, rx, ry, grow) {
  const per = Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry))), r = Math.max(24, ry * 0.36);
  const n = Math.max(8, Math.round(per / (r * 1.25)));
  ctx.beginPath(); ctx.ellipse(0, 0, Math.max(1, rx - r * 0.35 + grow), Math.max(1, ry - r * 0.35 + grow), 0, 0, Math.PI * 2);
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, cx = Math.cos(a) * (rx - r * 0.55), cy = Math.sin(a) * (ry - r * 0.55); ctx.moveTo(cx + r + grow, cy); ctx.arc(cx, cy, r + grow, 0, Math.PI * 2); }
}

export function burbuja(ctx, t, o = {}) {
  const s = Math.max(48, o.size ?? 56), L = lin(o.lineas), dim = o.dim || medir(ctx, { lineas: L, size: s });
  const t0 = o.t0 ?? 0, dur = o.dur ?? 0.45, e0 = o.escala0 ?? 0, sem = o.semilla ?? 0;
  const pa = prog(t, t0, t0 + dur);
  let esc = e0 + (1 - e0) * back(pa), alfa = e0 > 0 ? 1 : cl(pa * 4);
  const enc = cl(o.encoger ?? 0);
  esc *= 1 - 0.2 * enc;
  let sx = 1, sy = 1, color = ROJO, vivo = true;
  if (o.apagar) {
    const q = prog(t, o.apagar.t0, o.apagar.t0 + (o.apagar.dur ?? 0.8));
    if (q >= 1) vivo = false;
    const inf = 1 + 0.1 * Math.sin(Math.PI * cl(q / 0.25)) * (q < 0.25 ? 1 : 0);
    const des = q < 0.25 ? 0 : (q - 0.25) / 0.75;
    esc *= inf * (1 - 0.65 * des * des * (3 - 2 * des) * 1.0);
    sx = 1 + 0.12 * des; sy = 1 - 0.28 * des;
    color = mix(ROJO, CENIZA, cl(q * 1.6)); alfa *= 1 - cl((q - 0.5) / 0.5);
  }
  if (alfa <= 0.01 || esc <= 0.02 || !vivo) return { escala: esc, alfa: 0, x: o.x, y: o.y, w: dim.w, h: dim.h, vivo: false };
  const tie = (o.tiembla ?? 0) * (1 - enc), flo = (o.flota ?? 0.25) * (1 - enc);
  const ph = sem * 1.7, dx = tie * 5 * Math.sin(2 * Math.PI * 17 * t + ph) + flo * 6 * Math.sin(2 * Math.PI * 0.5 * t + ph);
  const dy = tie * 4 * Math.sin(2 * Math.PI * 13 * t + ph * 2.3) + flo * 8 * Math.sin(2 * Math.PI * 0.7 * t + ph * 1.3);
  const rot = tie * 0.02 * Math.sin(2 * Math.PI * 11 * t + ph) + flo * 0.012 * Math.sin(2 * Math.PI * 0.4 * t + ph);
  const rx = dim.w / 2, ry = dim.h / 2, Z = M().zona;
  let x = o.x ?? 540, y = o.y ?? 700;
  if (!o.fijo) { x = cl(x, Z.izq + rx * esc, Z.der - rx * esc); y = cl(y, Z.arriba + ry * esc, Z.abajo - ry * esc); }
  ctx.save(); ctx.globalAlpha *= alfa; ctx.translate(x + dx, y + dy); ctx.rotate(rot);
  // cola: tres circulitos hacia la cabeza (no escalan con el squash para no deformarse)
  if (o.cola) {
    const vx = o.cola[0] - x, vy = o.cola[1] - y, d = Math.hypot(vx, vy) || 1, ux = vx / d, uy = vy / d;
    const borde = 1 / Math.hypot(ux / rx, uy / ry); // distancia del centro al borde de la elipse en esa dirección
    const a = borde * esc * 0.92, b = Math.max(a + 30, d - 20);
    [[0.12, 22], [0.5, 15], [0.9, 9]].forEach(([u, r]) => {
      const px = ux * (a + (b - a) * u), py = uy * (a + (b - a) * u), rr = r * Math.min(1, esc + 0.15);
      ctx.beginPath(); ctx.arc(px, py, rr + 6, 0, Math.PI * 2); ctx.fillStyle = TINTA; ctx.fill();
      ctx.beginPath(); ctx.arc(px, py, rr, 0, Math.PI * 2); ctx.fillStyle = color; ctx.fill();
    });
  }
  ctx.scale(esc * sx, esc * sy);
  nube(ctx, rx, ry, 7); ctx.fillStyle = TINTA; ctx.fill();
  nube(ctx, rx, ry, 0); ctx.fillStyle = color; ctx.fill();
  ctx.fillStyle = PAPEL; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  if (o.vacia) {
    if (o.cursor !== false && fr(t * 1.5) < 0.6) ctx.fillRect(-5, -s * 0.5, 10, s);
  } else {
    ctx.font = `900 ${s}px ${M().fuente.titulo}`;
    L.forEach((l, i) => ctx.fillText(l, 0, (i - (L.length - 1) / 2) * s * 1.12 + s * 0.04));
  }
  ctx.restore();
  return { escala: esc, alfa, x, y, w: dim.w, h: dim.h, vivo: true };
}
export default { burbuja, medir };
