// KARATE EMAKI · assets propios de la pieza 2026-12-04-primer-dia-obi (no tocan animacion/).
// 1 povCamara · 2 crearLazoGag · 3 crearSempai · 4 solapaInvertida · 5 diagrama2D (nudo plano)
import { Karateka3D } from '../../../../animacion/3d/karateka3d.js';
import { crearObi, THREE } from '../../../../animacion/3d/obi3d.js';
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const COL = { tinta: '#1A1A1A', papel: '#F4EFE6', rojo: '#C8102E', gris: '#8A8478', cinto: '#FFFFFF' };

// 1 · cámara subjetiva: ojos del alumno mirando abajo. Oculta la cabeza (no se ve la cara). t: temblor de manos/cámara (s)
export function povCamara(esc, k, { t = 0, temblor = 1, baja = 0, fov = 66 } = {}) {
  k.j.cabezaMalla.visible = false;
  const c = k.punto('cabeza'), tr = Math.sin(t * 23) * 0.004 * temblor, ty = Math.sin(t * 17 + 1) * 0.004 * temblor;
  // la cámara va un poco por delante del pecho (si no, el pecho tapa el cinturón) y gira 180° (up = +Z) para que «arriba» sea delante, como en un POV real
  const cam = esc.camara; cam.up.set(0, 0, 1);
  cam.position.set(0.0 + tr, 1.7 + ty, 0.62); cam.fov = fov; cam.updateProjectionMatrix(); cam.lookAt(0, 1.0 - baja, 0.2); cam.updateMatrixWorld(); cam.up.set(0, 1, 0);
}
export const verCabeza = (k, v = true) => { k.j.cabezaMalla.visible = v; };

// 2 · variante gag del obi: `flojo` + lazo de zapatilla torcido y enredado. g (0..1): cuánto se enreda
export function crearLazoGag(k, o = {}) {
  const obi = crearObi(k, { color: o.color || 'blanco' });
  const grupo = new THREE.Group(), mat = obi.mat;
  const lazoGeo = (rx, ry) => { const pts = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2; pts.push(V3(Math.cos(a) * rx + rx, Math.sin(a) * ry, Math.sin(a * 2) * 0.006)); } return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), 60, 0.0105, 8, true); };
  const l1 = new THREE.Mesh(lazoGeo(0.05, 0.034), mat), l2 = new THREE.Mesh(lazoGeo(0.045, 0.03), mat);
  const cola = (L) => new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0, 0, 0), V3(0.01 * L, -0.07, 0.01), V3(0.03 * L, -0.15, 0.02), V3(0.02 * L, -0.23, 0.01)]), 24, 0.013, 6), mat);
  const c1 = cola(1), c2 = cola(-1), nu = new THREE.Mesh(new THREE.SphereGeometry(0.024, 12, 10), mat);
  grupo.add(l1, l2, c1, c2, nu); for (const m of grupo.children) m.castShadow = true;
  // rayita de seguimiento en la punta de un extremo (marca.md: un extremo con punta marcada)
  const ray = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.012, 0.004), new THREE.MeshStandardMaterial({ color: '#1A1A1A', roughness: 0.9 }));
  grupo.add(ray);
  const q = new THREE.Quaternion(), pw = V3(0, 0, 0), s = V3(1, 1, 1);
  obi.raiz.parent || null;
  obi.gag = grupo; obi.agregarA = (esc) => { esc.escena.add(obi.raiz); esc.escena.add(grupo); return obi; };
  obi.poner2 = obi.poner;
  obi.poner = (g, { t = 0 } = {}) => {            // g 0..1 enredo; usa estado flojo (p = 0,33) con ligera deriva a 0,45
    obi.poner2(0.33 + 0.1 * g, { t });
    k.raiz.updateMatrixWorld(true); k.j.cadera.matrixWorld.decompose(pw, q, s);
    grupo.position.copy(pw); grupo.quaternion.copy(q);
    const w = Math.sin(t * 9) * g;
    grupo.visible = true; grupo.scale.setScalar(o.escala || 1.5); grupo.translateZ(0.02); grupo.translateY(0.01);
    const B = 0.052;
    nu.position.set(0.0, B, 0.176); l1.position.set(-0.012 - 0.0 + 0.0, B + 0.004, 0.176); l2.position.set(-0.092 + 0.0, B - 0.004, 0.176);
    l1.rotation.set(0.1, 0.1, -0.5 + 0.12 * w);  l1.position.set(0.005, B + 0.004, 0.181);   // torcido hacia arriba
    l2.rotation.set(0.0, 0.2, 0.35 - 0.1 * w);   l2.position.set(-0.012, B - 0.002, 0.18); l2.scale.x = -1; // el otro, al revés y más bajo
    c1.position.set(0.012, B - 0.012, 0.18); c1.rotation.set(0, 0, 0.35 + 0.25 * g + 0.08 * w);
    c2.position.set(-0.01, B - 0.012, 0.182); c2.rotation.set(0.1, 0, -0.55 - 0.2 * g - 0.06 * w);
    ray.position.set(-0.01 + 0.0, B - 0.2, 0.2); ray.rotation.set(0, 0, -0.55 - 0.2 * g - 0.06 * w);
    const pe = V3(-0.03, -0.205, 0.0).applyEuler(c2.rotation); ray.position.copy(c2.position).add(pe); ray.position.z = 0.205;
    return obi;
  };
  obi.ocultar2 = obi.ocultar; obi.ocultar = () => { grupo.visible = false; return obi.ocultar2(); };
  return obi;
}

// 3 · sempai: mismo Karateka3D, cinturón negro, ~1,08 de escala (más alto)
export function crearSempai(esc, { x = 0, z = 0, rumbo = 0, escala = 1.08 } = {}) {
  const s = new Karateka3D({ cinturon: 'negro' });
  s.raiz.scale.setScalar(escala); esc.escena.add(s.raiz); s.colocar(x, z, rumbo);
  s.escala = escala; return s;
}

// 4 · solapa derecha-sobre-izquierda (error): el torso y el ribete se reflejan en X dentro de la figura;
// la biblioteca no se toca (el original lleva izquierda sobre derecha). Brazos, cabeza y cinturón no cambian.
export function solapaInvertida(k, on = true) { const f = on ? -1 : 1; k.partes.torso.scale.x = f; k.partes.solapa.scale.x = f; }

// 5 · diagrama 2D del nudo plano. Torso desde arriba (frente = abajo en pantalla), tinta sobre papel, rojo solo en flechas/tachados/pasos.
const trazo = (ctx, col = COL.tinta, w = 8) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; };
function flecha(ctx, x0, y0, x1, y1, p = 1, w = 12) {
  if (p <= 0) return; const x = x0 + (x1 - x0) * p, y = y0 + (y1 - y0) * p, a = Math.atan2(y1 - y0, x1 - x0);
  trazo(ctx, COL.rojo, w); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x, y); ctx.stroke();
  if (p > 0.9) { ctx.fillStyle = COL.rojo; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - 34 * Math.cos(a - 0.45), y1 - 34 * Math.sin(a - 0.45)); ctx.lineTo(x1 - 34 * Math.cos(a + 0.45), y1 - 34 * Math.sin(a + 0.45)); ctx.fill(); }
}
function curva(ctx, pts, p = 1, col = COL.rojo, w = 12) {   // flecha siguiendo una poligonal suavizada
  const n = Math.max(1, Math.floor((pts.length - 1) * cl(p) * 8)); trazo(ctx, col, w); ctx.beginPath();
  const at = (u) => { const f = u * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(f)), r = f - i; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * r, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * r]; };
  for (let i = 0; i <= n; i++) { const [x, y] = at(i / n * cl(p)); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke();
  if (p > 0.98) { const [x, y] = at(1), [xa, ya] = at(0.96), a = Math.atan2(y - ya, x - xa); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x + 14 * Math.cos(a), y + 14 * Math.sin(a)); ctx.lineTo(x - 26 * Math.cos(a - 0.7), y - 26 * Math.sin(a - 0.7)); ctx.lineTo(x - 26 * Math.cos(a + 0.7), y - 26 * Math.sin(a + 0.7)); ctx.fill(); }
}
function tira(ctx, pts, ancho = 46, rayita = false) {        // cinturón plano: borde de tinta + relleno blanco
  const dib = (w, c) => { trazo(ctx, c, w); ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  dib(ancho + 10, COL.tinta); dib(ancho - 4, COL.cinto);
  if (rayita) { const [x, y] = pts[pts.length - 1], [xa, ya] = pts[pts.length - 2], a = Math.atan2(y - ya, x - xa); trazo(ctx, COL.tinta, 7); ctx.beginPath(); ctx.moveTo(x - 30 * Math.cos(a) - 18 * Math.sin(a), y - 30 * Math.sin(a) + 18 * Math.cos(a)); ctx.lineTo(x - 30 * Math.cos(a) + 18 * Math.sin(a), y - 30 * Math.sin(a) - 18 * Math.cos(a)); ctx.stroke(); }
}
function torso(ctx, cx, cy, e = 1, { espalda = false, solapa = true } = {}) {   // vista cenital: hombros (elipse ancha), chaqueta cruzada, cinturón anillo
  ctx.save(); ctx.translate(cx, cy); ctx.scale(e, e);
  ctx.fillStyle = '#EAE3D6'; trazo(ctx, COL.tinta, 8); ctx.beginPath(); ctx.ellipse(0, 0, 330, 200, 0, 0, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = COL.papel; ctx.beginPath(); ctx.ellipse(0, -10, 74, 62, 0, 0, 7); ctx.fill(); ctx.stroke();      // cabeza vista desde arriba
  if (solapa && !espalda) { trazo(ctx, COL.tinta, 6); ctx.beginPath(); ctx.moveTo(-70, 40); ctx.lineTo(60, 170); ctx.moveTo(70, 40); ctx.lineTo(-30, 175); ctx.stroke(); }
  trazo(ctx, COL.tinta, 10); ctx.fillStyle = 'rgba(0,0,0,0)';
  const dib = (w, c) => { trazo(ctx, c, w); ctx.beginPath(); ctx.ellipse(0, 40, 250, 150, 0, 0, 7); ctx.stroke(); };
  dib(56, COL.tinta); dib(44, COL.cinto);
  ctx.restore();
}
export const diagrama2D = {
  fondo(ctx) { ctx.fillStyle = COL.papel; ctx.fillRect(0, 0, 1080, 1920); },
  // paso 1 (plano 6): centro del cinturón bajo el ombligo, dos extremos iguales
  paso1(ctx, p) {
    torso(ctx, 540, 820, 0.95);
    const a = cl(p * 1.6);
    tira(ctx, [[525, 1000], [490, 1150], [480, 1330]], 46); tira(ctx, [[555, 1000], [590, 1150], [600, 1330]], 46, true);
    ctx.fillStyle = COL.rojo; ctx.beginPath(); ctx.arc(540, 1000, 24 * (0.6 + 0.4 * Math.sin(p * 6) ** 2) + 6, 0, 7); ctx.fill();
    flecha(ctx, 790, 1260 - 120 * 0, 585, 1030, a);                                   // el dedo marca el centro
    ctx.fillStyle = COL.tinta; ctx.beginPath(); ctx.arc(805, 1275, 30, 0, 7); ctx.fill();
  },
  // paso 2 (plano 7): dos viñetas, espalda arriba (cruce) y frente abajo (extremos iguales)
  paso2(ctx, p) {
    ctx.font = '900 56px sans-serif'; ctx.fillStyle = COL.tinta; ctx.textAlign = 'center';
    ctx.fillText('ESPALDA', 540, 520);
    torso(ctx, 540, 740, 0.62, { espalda: true });
    const c = cl(p * 2);
    tira(ctx, [[400, 810], [440, 790], [540, 760]], 40); tira(ctx, [[680, 810], [640, 790], [540, 760]], 40);
    trazo(ctx, COL.tinta, 8); ctx.beginPath(); ctx.moveTo(450, 740); ctx.lineTo(630, 800); ctx.moveTo(630, 740); ctx.lineTo(450, 800); ctx.stroke();
    curva(ctx, [[420, 900], [470, 820], [620, 780]], c, COL.rojo, 12);
    ctx.fillStyle = COL.tinta; ctx.fillText('FRENTE', 540, 1180);
    torso(ctx, 540, 1400, 0.62);
    tira(ctx, [[525, 1500], [500, 1600], [495, 1700]], 40); tira(ctx, [[555, 1500], [580, 1600], [585, 1700]], 40, true);
    const g = cl((p - 0.5) * 2); trazo(ctx, COL.rojo, 8); ctx.setLineDash([14, 12]); ctx.beginPath(); ctx.moveTo(330, 1700 * g + 1480 * (1 - g) + 0); ctx.lineTo(750, 1700 * g + 1480 * (1 - g)); ctx.stroke(); ctx.setLineDash([]);
  },
  // paso 3 (plano 8): primera media lazada, derecha sobre izquierda, extremo por debajo y arriba
  paso3(ctx, p) {
    tira(ctx, [[120, 960], [540, 960], [960, 960]], 90);                                        // cinturón al frente (plano)
    tira(ctx, [[540, 960], [400, 1130], [300, 1380]], 70);                                      // extremo izquierdo (debajo)
    tira(ctx, [[540, 960], [680, 1130], [790, 1380]], 70, true);                                // derecho sobre izquierdo
    tira(ctx, [[540, 960], [680, 1130]], 70);
    const c = cl(p * 1.2); curva(ctx, [[790, 1380], [690, 1150], [600, 1040], [560, 930], [530, 800]], c, COL.rojo, 14);
    ctx.font = '900 100px sans-serif'; ctx.fillStyle = COL.rojo; ctx.textAlign = 'center'; ctx.fillText('1', 150, 800);
  },
  // paso 4 (plano 9): al revés (izquierda sobre derecha), por debajo y por el hueco; tirar en horizontal
  paso4(ctx, p) {
    tira(ctx, [[120, 960], [540, 960], [960, 960]], 90);
    tira(ctx, [[540, 960], [680, 1130], [790, 1380]], 70, true);
    tira(ctx, [[540, 960], [400, 1130], [300, 1380]], 70);
    tira(ctx, [[540, 1000], [560, 880], [540, 800]], 56);
    ctx.fillStyle = COL.cinto; trazo(ctx, COL.tinta, 8); ctx.beginPath(); ctx.roundRect(490, 940, 100, 70, 16); ctx.fill(); ctx.stroke();
    const c = cl(p * 1.4); curva(ctx, [[300, 1380], [400, 1230], [500, 1090], [545, 1000]], cl(c), COL.rojo, 14);
    const t = cl((p - 0.55) * 2.2); flecha(ctx, 330, 700, 130, 700, t); flecha(ctx, 750, 700, 950, 700, t);   // tirar en horizontal
    ctx.font = '900 100px sans-serif'; ctx.fillStyle = COL.rojo; ctx.textAlign = 'center'; ctx.fillText('2', 150, 1230);
  },
  // plano 10: nudo plano simétrico, extremos cortos, frente al lazo de zapatilla tachado
  comparativa(ctx, p) {
    const k = (cx, plano) => {
      tira(ctx, [[cx - 230, 900], [cx, 900], [cx + 230, 900]], 70);
      if (plano) { tira(ctx, [[cx - 20, 905], [cx - 90, 1010], [cx - 100, 1100]], 52); tira(ctx, [[cx + 20, 905], [cx + 90, 1010], [cx + 100, 1100]], 52, true); ctx.fillStyle = COL.cinto; trazo(ctx, COL.tinta, 8); ctx.beginPath(); ctx.roundRect(cx - 42, 868, 84, 64, 14); ctx.fill(); ctx.stroke(); }
      else { trazo(ctx, COL.tinta, 8); ctx.fillStyle = COL.cinto; for (const s of [-1, 1]) { ctx.beginPath(); ctx.ellipse(cx + s * 70, 960 + s * 10, 66, 38, s * 0.6, 0, 7); ctx.fill(); ctx.stroke(); } tira(ctx, [[cx, 905], [cx - 40, 1050], [cx - 70, 1220]], 40); tira(ctx, [[cx, 905], [cx + 30, 1100], [cx + 90, 1280]], 40); }
    };
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 540, 1920); ctx.clip(); ctx.translate(-130, 0); k(400, false); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(540, 0, 540, 1920); ctx.clip(); ctx.translate(130, 0); k(680, true); ctx.restore();
    trazo(ctx, COL.tinta, 5); ctx.beginPath(); ctx.moveTo(540, 700); ctx.lineTo(540, 1400); ctx.stroke();
    const x = cl(p * 3); trazo(ctx, COL.rojo, 22); ctx.beginPath(); ctx.moveTo(130, 760 + 0); ctx.lineTo(130 + 260 * x, 760 + 400 * x); ctx.stroke();      // tachado del lazo
    ctx.beginPath(); ctx.moveTo(390, 760); ctx.lineTo(390 - 260 * x, 760 + 400 * x); ctx.stroke();
  }
};
