// Ayudas de la pieza «¿Dónde me pongo?» (fila del dōjō). Determinista: todo depende de t.
import * as THREE from '../../../../animacion/3d/lib/three.module.min.js';
import { crearEscenario, util as U } from '../../../../animacion/3d/escenario.js';
import { Karateka3D, cargarPoses, mezclar } from '../../../../animacion/3d/karateka3d.js';
import { crearAlumno } from '../../../../animacion/3d/historia3d.js';
import { overlay } from '../../../../animacion/3d/overlay2d.js';
export { THREE, U, mezclar, overlay, Karateka3D };
export const TINTA = '#1A1A1A', PAPEL = '#F4EFE6', ROJO = '#C8102E';

// Orden por grado (negro → blanco). COMPAÑEROS = los 7 de la fila; «tú» (blanco) completa el orden.
export const ORDEN = ['negro', 'marron', 'azul', 'verde', 'naranja', 'amarillo', 'blanco'];
export const COMPANEROS = ['negro', 'negro', 'marron', 'azul', 'verde', 'naranja', 'amarillo'];
export const SEP = 0.6;
export const xSlot = (i, n = 7) => (i - (n - 1) / 2) * SEP;

export function iniciar() {
  const ctx = document.getElementById('c').getContext('2d');
  const esc = crearEscenario({ escala: 0.5, suelo: 'madera' });
  const P = cargarPoses();
  esc.escena.fog.near = 22; esc.escena.fog.far = 70;
  Object.assign(esc.luces.clave.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 }); esc.luces.clave.shadow.camera.updateProjectionMatrix();
  esc.escena.add(esc.camara); // para las manos POV
  return { ctx, esc, P };
}

export function crearJugador(esc) { const k = new Karateka3D({ cinturon: 'blanco' }); esc.escena.add(k.raiz); return k; }
export function crearSensei(esc) { const k = new Karateka3D({ cinturon: 'negro', peinado: 'rapado', pelo: '#6B6560' }); esc.escena.add(k.raiz); return k; }
// Fila de compañeros. Devuelve array de Karateka3D (figura estándar con variación de pelo y piel).
export function crearFila(esc, cinturones = COMPANEROS, semilla = 7) {
  return cinturones.map((c, i) => { const k = crearAlumno(i + semilla, { cinturon: c }); esc.escena.add(k.raiz); k.colocar(xSlot(i, cinturones.length), 0, 0).aplicarPose(cargarPoses(['neutra']).neutra); return k; });
}
export const visible = (k, v) => { k.raiz.visible = v; };

// Pose + cabeza girada. giro en grados (+ = hacia su izquierda = derecha de pantalla si mira a cámara).
export function posar(k, pose, { giro = 0, inclina = 0, cara } = {}) {
  const c = pose.cabeza || {};
  k.aplicarPose({ ...pose, cabeza: { ...c, giro: (c.giro || 0) + giro, inclina: (c.inclina || 0) + inclina } });
  if (cara) k.cara(cara);
  return k;
}
// Giro de cabeza (grados, limitado a ±60) para que k mire al punto (x, z).
export function giroHacia(k, x, z) {
  let a = Math.atan2(x - k.base.x, z - k.base.z) * 180 / Math.PI - k.base.rumbo;
  a = ((a + 540) % 360) - 180; return Math.max(-60, Math.min(60, a));
}

// ---------- caminar simulado (no hay pose de paso) ----------
export const LARGO_PASO = 0.5;
// Pose de marcha: pasos = nº de pasos recorridos (continuo); amp = 0..1 (intensidad; 0 = de pie).
export function poseAndar(P, pasos, amp = 1) {
  const s = Math.sin(pasos * Math.PI), c = Math.cos(pasos * Math.PI);
  const q = structuredClone(P.neutra);
  for (const [L, sg] of [['I', 1], ['D', -1]]) {
    const f = s * sg, lev = Math.max(0, c * sg); // lev: pierna que avanza por el aire
    q['pierna' + L] = { adelante: 18 * f * amp, abre: 3, gira: 6 };
    q['rodilla' + L] = (4 + 38 * lev) * amp + 2;
    q['tobillo' + L] = { flex: -10 * Math.max(0, -f) * amp };
    q['brazo' + L] = { adelante: -20 * f * amp, abre: 8 };
    q['codo' + L] = 14;
  }
  q.tronco = { inclina: 4 * amp };
  return q;
}
// Camina en línea recta de «desde» [x,z] a «hasta» entre t0 y t1 (sin patinar: la zancada sale de la distancia). Devuelve {x,z,andando}.
export function caminar(k, P, t, { desde, hasta, t0, t1, rumboFinal, pose, cara, giro = 0 }) {
  const u = U.prog(t, t0, t1), dx = hasta[0] - desde[0], dz = hasta[1] - desde[1], d = Math.hypot(dx, dz);
  const n = Math.max(1, Math.round(d / LARGO_PASO)), andando = u > 0 && u < 1;
  const x = desde[0] + dx * u, z = desde[1] + dz * u;
  const rumbo = andando || rumboFinal === undefined ? Math.atan2(dx, dz) * 180 / Math.PI : rumboFinal;
  k.colocar(x, z, u <= 0 ? (rumboFinal ?? rumbo) : rumbo);
  const amp = Math.min(1, Math.min(u, 1 - u) * n * 2);
  posar(k, andando ? poseAndar(P, u * n, amp) : (pose || P.neutra), { giro, cara });
  return { x, z, andando };
}
// Balanceo de cámara POV al andar: {dx, dy} en metros. pasos continuo, amp 0..1.
export const balanceo = (pasos, amp = 1) => ({ dx: Math.sin(pasos * Math.PI) * 0.035 * amp, dy: -Math.abs(Math.cos(pasos * Math.PI)) * 0.06 * amp + 0.03 * amp });
// Cámara POV: ojos del recién llegado en (x, z); avanza = 0..1 entre dist0 y dist1.
export function camaraPOV(esc, { z = 11, x = 0, ojos = 1.62, mira = [0, 1.0, 0], fov = 34, bal = { dx: 0, dy: 0 } } = {}) {
  esc.mirar([x + bal.dx, ojos + bal.dy, z], [mira[0] + bal.dx * 0.4, mira[1] + bal.dy * 0.5, mira[2]], fov);
}

// Señalar de lado con la mano abierta (no hay pulgar en el rig). lado 'I' = hacia +x si mira a cámara; 'D' = hacia -x.
export function poseSenalar(P, lado = 'I', f = 1) {
  const q = structuredClone(P.neutra);
  q['brazo' + lado] = { adelante: 15, abre: 72, gira: 0 }; q['codo' + lado] = 25; q['mano' + lado] = 1;
  return mezclar(P.neutra, q, f);
}

// ---------- manos POV con el cinturón blanco (pegadas a la cámara) ----------
export function crearManos(esc) {
  const mat = (c, r = 0.75) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
  const piel = mat('#EDB48C'), gi = mat('#F7F4EE'), cint = mat('#FBF8F0'), tinta = new THREE.MeshBasicMaterial({ color: '#4A443C', side: THREE.BackSide });
  const g = new THREE.Group(); // unidades = píxeles del vídeo
  const malla = (geo, m, borde = 5) => { const o = new THREE.Mesh(geo, m); if (borde) { geo.computeBoundingSphere(); const b = new THREE.Mesh(geo, tinta); const p = geo.parameters || {}; const r = p.radius || p.radiusTop || 40; b.scale.setScalar(1 + borde / Math.max(30, r)); o.add(b); } g.add(o); return o; };
  const tubo = (pts, r) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), 48, r, 14);
  const cinta = (pts, r = 26) => { const geo = tubo(pts, r); const o = new THREE.Mesh(geo, cint); o.add(new THREE.Mesh(tubo(pts, r + 4), tinta)); g.add(o); return o; };
  cinta([[-250, 0, 0], [-100, -45, 30], [0, -55, 40], [100, -45, 30], [250, 0, 0]]);
  cinta([[-250, 0, 0], [-285, -110, 10], [-265, -330, 0]]);
  cinta([[250, 0, 0], [290, -120, 10], [262, -330, 0]]);
  for (const s of [-1, 1]) {
    const palma = malla(new THREE.SphereGeometry(70, 32, 24), piel); palma.position.set(s * 240, -5, 40); palma.scale.set(1, 0.9, 0.8);
    for (let i = 0; i < 3; i++) { const d = malla(new THREE.SphereGeometry(27, 20, 16), piel); d.position.set(s * (190 + i * 40), 38 - i * 8, 85); }
    const pul = malla(new THREE.CapsuleGeometry(24, 45, 8, 16), piel, 0); pul.position.set(s * 185, -15, 90); pul.rotation.z = s * 1.2;
    const geo = new THREE.CylinderGeometry(72, 105, 420, 32); const m = malla(geo, gi, 6);
    m.position.set(s * 390, -200, -10); m.rotation.z = s * 0.66;
  }
  g.traverse((o) => { o.castShadow = o.receiveShadow = false; o.frustumCulled = false; });
  esc.camara.add(g);
  return {
    raiz: g,
    // y = altura en pantalla (px) del centro de las manos; debe quedar ≤ 1500
    poner({ x = 540, y = 1440, d = 1.2, escala = 0.9, visible = true } = {}) {
      const u = d * Math.tan(esc.camara.fov * Math.PI / 360) / 960; // metros por píxel a esa profundidad
      g.visible = visible; g.scale.setScalar(u * escala); g.position.set((x - 540) * u, (960 - y) * u, -d);
    }
  };
}

// ---------- tarimas de juguete (plano 6) ----------
export function crearTarima(esc, { x = 0, z = 0, w = 5.2, d = 2.2 } = {}) {
  const g = new THREE.Group();
  const borde = new THREE.Mesh(new THREE.BoxGeometry(w + 0.16, 0.02, d + 0.16), new THREE.MeshStandardMaterial({ color: '#3B342C', roughness: 0.8 }));
  const tat = new THREE.Mesh(new THREE.BoxGeometry(w, 0.02, d), new THREE.MeshStandardMaterial({ color: '#CDBE8C', roughness: 0.9 }));
  borde.position.y = -0.008; tat.position.y = -0.004; borde.receiveShadow = tat.receiveShadow = true;
  g.add(borde, tat); g.position.set(x, 0.0, z); esc.escena.add(g); return g;
}

// ---------- 2D ----------
const F = () => window.EMAKI.marca.fuente.titulo;
function caja(ctx, x, y, w, h, r = 32) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fill(); ctx.stroke(); }
// Puerta corredera shōji en primer plano. abre 0 = cerrada, 1 = abierta del todo (quedan marco y jambas).
export function puerta(ctx, abre) {
  const a = U.easeInOut(U.clamp(abre));
  ctx.save(); ctx.lineJoin = 'round';
  for (const s of [-1, 1]) {
    const x0 = (s < 0 ? 0 : 540) + s * a * 500;
    ctx.fillStyle = '#EFE4D0'; ctx.fillRect(x0, 0, 540, 1920);
    ctx.strokeStyle = 'rgba(140,100,66,0.7)'; ctx.lineWidth = 8;
    for (let i = 1; i < 3; i++) { ctx.beginPath(); ctx.moveTo(x0 + i * 180, 0); ctx.lineTo(x0 + i * 180, 1920); ctx.stroke(); }
    for (let j = 1; j < 9; j++) { ctx.beginPath(); ctx.moveTo(x0, j * 213); ctx.lineTo(x0 + 540, j * 213); ctx.stroke(); }
    ctx.strokeStyle = '#6E4A30'; ctx.lineWidth = 28; ctx.strokeRect(x0 + 14, 14, 512, 1892);
  }
  ctx.fillStyle = '#6E4A30'; ctx.fillRect(0, 0, 26, 1920); ctx.fillRect(1054, 0, 26, 1920); ctx.fillRect(0, 0, 1080, 40);
  ctx.restore();
}
// Tarjeta de texto sobre papel. lineas admite [r]…[/r]. peq = línea pequeña (48 px). y = borde superior (≥ 250). p 0..1 = entrada.
export function tarjeta(ctx, lineas, { y = 270, size = 72, peq = null, p = 1 } = {}) {
  if (p <= 0) return;
  ctx.save();
  let s = size; const limpio = (l) => l.replace(/\[\/?r\]/g, '');
  const ancho = (l, n) => { ctx.font = `900 ${n}px ${F()}`; return ctx.measureText(limpio(l)).width; };
  while (s > 48 && Math.max(...lineas.map((l) => ancho(l, s))) > 860) s -= 2;
  const wp = peq ? (ctx.font = `600 48px ${F()}`, ctx.measureText(peq).width) : 0;
  const w = Math.min(940, Math.max(wp, ...lineas.map((l) => ancho(l, s))) + 80);
  const h = 56 + lineas.length * s * 1.18 + (peq ? 72 : 0);
  const e = U.easeBack(U.clamp(p)); ctx.globalAlpha = U.clamp(p * 2.5);
  ctx.translate(540, y + h / 2); ctx.scale(0.9 + 0.1 * e, 0.9 + 0.1 * e); ctx.translate(-540, -(y + h / 2));
  ctx.fillStyle = PAPEL; ctx.strokeStyle = TINTA; ctx.lineWidth = 7; caja(ctx, 540 - w / 2, y, w, h);
  ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  lineas.forEach((l, i) => {
    ctx.font = `900 ${s}px ${F()}`; let x = 540 - ancho(l, s) / 2;
    l.split(/(\[r\].*?\[\/r\])/).filter(Boolean).forEach((seg) => { const r = seg.startsWith('[r]'), tx = limpio(seg); ctx.fillStyle = r ? ROJO : TINTA; ctx.fillText(tx, x, y + 28 + s * 1.18 * (i + 0.5)); x += ctx.measureText(tx).width; });
  });
  if (peq) { ctx.font = `600 48px ${F()}`; ctx.textAlign = 'center'; ctx.fillStyle = '#3A3631'; ctx.fillText(peq, 540, y + h - 58); }
  ctx.restore();
}
// Bocadillo con pico hacia (x, yPico). p 0..1 = aparición.
export function bocadillo(ctx, x, yPico, texto, { size = 56, p = 1 } = {}) {
  if (p <= 0) return;
  ctx.save(); ctx.font = `900 ${size}px ${F()}`;
  const w = ctx.measureText(texto).width + 60, h = size + 46;
  const cx = U.clamp(x, 70 + w / 2, 1010 - w / 2), y = U.clamp(yPico - 36 - h, 250, 1570 - h - 36);
  const e = U.easeBack(U.clamp(p)); ctx.translate(x, yPico); ctx.scale(e, e); ctx.translate(-x, -yPico);
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = TINTA; ctx.lineWidth = 7; ctx.lineJoin = 'round';
  caja(ctx, cx - w / 2, y, w, h, 40);
  const px = U.clamp(x, cx - w / 2 + 50, cx + w / 2 - 50);
  ctx.beginPath(); ctx.moveTo(px - 22, y + h - 3); ctx.lineTo(x, yPico); ctx.lineTo(px + 22, y + h - 3); ctx.fill(); ctx.stroke(); ctx.fillRect(px - 19, y + h - 9, 38, 10);
  ctx.fillStyle = TINTA; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(texto, cx, y + h / 2 + 2);
  ctx.restore();
}
// Flecha roja por puntos de pantalla [{x,y}], trazada 0..p. doble = punta en los dos extremos.
export function flecha(ctx, pts, p = 1, { ancho = 18, doble = false } = {}) {
  if (p <= 0 || pts.length < 2) return;
  const L = pts.slice(1).map((q, i) => Math.hypot(q.x - pts[i].x, q.y - pts[i].y)), tot = L.reduce((a, b) => a + b, 0);
  let r = tot * U.clamp(p); const tr = [pts[0]];
  for (let i = 0; i < L.length && r > 0; i++) { const f = Math.min(1, r / L[i]); tr.push({ x: U.lerp(pts[i].x, pts[i + 1].x, f), y: U.lerp(pts[i].y, pts[i + 1].y, f) }); r -= L[i]; }
  ctx.save(); ctx.strokeStyle = ctx.fillStyle = ROJO; ctx.lineWidth = ancho; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); tr.forEach((q, i) => (i ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y))); ctx.stroke();
  const punta = (a, b) => { const g = Math.atan2(b.y - a.y, b.x - a.x); ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(g); ctx.beginPath(); ctx.moveTo(ancho * 1.8, 0); ctx.lineTo(-ancho, -ancho * 1.6); ctx.lineTo(-ancho, ancho * 1.6); ctx.closePath(); ctx.fill(); ctx.restore(); };
  punta(tr[tr.length - 2], tr[tr.length - 1]); if (doble) punta(tr[1], tr[0]);
  ctx.restore();
}
// Punto del mundo [x,y,z] → píxel.
export const px = (esc, x, y, z) => esc.proyectar(new THREE.Vector3(x, y, z));
