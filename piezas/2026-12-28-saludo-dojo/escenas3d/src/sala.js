// Sala del dōjō de «¿A quién saludas?»: pared de entrada con shōji 3D, frente liso, exterior frío, línea roja, «?», tarjeta y pantalla partida.
// Ejes: el frente (liso) está en -Z (z = -4), la puerta en +Z (z = 3,5); la calle es z > 3,5. Todo determinista.
import * as C from '../../../2026-12-21-fila-dojo/escenas3d/src/fila.js';
import { crearEscenario } from '../../../../animacion/3d/escenario.js';
import { cargarPoses } from '../../../../animacion/3d/karateka3d.js';
export { ponerPose } from '../../../../animacion/3d/seiza3d.js';
export { C };
const { THREE, U, TINTA, PAPEL, ROJO } = C;
export const ANCHO = 3.5, ZF = -4, ZP = 3.5, ALTO = 3.6, HUECO = 1.8, ALTOP = 2.3;
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export function iniciar() {
  const ctx = document.getElementById('c').getContext('2d');
  const esc = crearEscenario({ escala: 0.5, suelo: 'madera', fondo: 'degradado' });
  const P = cargarPoses();
  esc.escena.fog.near = 30; esc.escena.fog.far = 80;
  Object.assign(esc.luces.clave.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, far: 16 }); esc.luces.clave.shadow.camera.updateProjectionMatrix();
  return { ctx, esc, P };
}

const std = (color, r = 0.85) => new THREE.MeshStandardMaterial({ color, roughness: r });
function caja(g, w, h, d, m, x, y, z, sombra = false) { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.receiveShadow = true; o.castShadow = sombra; g.add(o); return o; }

// Devuelve { entrada, fuera, puerta(abre), mostrarEntrada(v), tono(color) }.
export function crearSala(esc) {
  const pared = std('#E6D6BC'), zocalo = std('#A67B54', 0.6), madera = std('#8A6142', 0.6), clara = std('#B88A5E', 0.6);
  const papel = new THREE.MeshStandardMaterial({ color: '#F4EADA', roughness: 0.9, emissive: '#FFE4B8', emissiveIntensity: 0.12 });
  const fija = new THREE.Group(), entrada = new THREE.Group(), fuera = new THREE.Group(); esc.escena.add(fija, entrada, fuera);
  const L = ZP - ZF, zm = (ZP + ZF) / 2;
  // frente: liso, solo zócalo y viga (sin retrato, altar, rótulo ni pergamino)
  caja(fija, 2 * ANCHO + 0.2, ALTO, 0.1, pared, 0, ALTO / 2, ZF - 0.05);
  caja(fija, 2 * ANCHO, 0.5, 0.04, zocalo, 0, 0.25, ZF + 0.02);
  caja(fija, 2 * ANCHO, 0.12, 0.06, madera, 0, 2.6, ZF + 0.03);
  // laterales: planos de una cara (la cámara puede salir por el lado sin taparse)
  for (const s of [-1, 1]) {
    const w = new THREE.Mesh(new THREE.PlaneGeometry(L, ALTO), pared); w.position.set(s * ANCHO, ALTO / 2, zm); w.rotation.y = -s * Math.PI / 2; w.receiveShadow = true; fija.add(w);
    const lado = new THREE.Group(); fija.add(lado);
    const plano = (wd, h, m, y, z, sep) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(wd, h), m); o.position.set(s * (ANCHO - sep), y, z); o.rotation.y = -s * Math.PI / 2; lado.add(o); };
    plano(L, 0.5, zocalo, 0.25, zm, 0.01); plano(L, 0.12, madera, 2.6, zm, 0.015);
    for (let i = 0; i < 4; i++) { const z = ZF + L * (i + 0.5) / 4; plano(1.3, 1.5, papel, 1.45, z, 0.012);
      for (let k = -1; k <= 1; k++) plano(0.025, 1.5, clara, 1.45, z + k * 0.325, 0.018);
      for (let k = 0; k < 4; k++) plano(1.3, 0.025, clara, 0.7 + k * 0.5, z, 0.018); }
    for (let i = 0; i <= 4; i++) plano(0.12, ALTO, madera, ALTO / 2, U.clamp(ZF + L * i / 4, ZF + 0.06, ZP - 0.06), 0.02);
  }
  // pared de entrada con hueco
  const lw = ANCHO - HUECO / 2;
  for (const s of [-1, 1]) {
    const x = s * (HUECO / 2 + lw / 2);
    caja(entrada, lw, ALTO, 0.1, pared, x, ALTO / 2, ZP + 0.05);
    for (const z of [ZP - 0.01, ZP + 0.11]) caja(entrada, lw, 0.5, 0.02, zocalo, x, 0.25, z);
    caja(entrada, 0.14, ALTOP + 0.1, 0.22, madera, s * (HUECO / 2 + 0.07), (ALTOP + 0.1) / 2, ZP + 0.05);
  }
  caja(entrada, HUECO, ALTO - ALTOP, 0.1, pared, 0, (ALTO + ALTOP) / 2, ZP + 0.05);
  caja(entrada, HUECO + 0.3, 0.14, 0.22, madera, 0, ALTOP + 0.07, ZP + 0.05);
  caja(entrada, HUECO, 0.02, 0.24, madera, 0, 0.005, ZP + 0.05);
  // hojas shōji (mismos colores que la puerta 2D de la fila); corren hacia los lados por fuera de la pared
  const hojas = [-1, 1].map((s) => {
    const h = new THREE.Group(), w = HUECO / 2;
    caja(h, w, ALTOP, 0.025, papel, 0, ALTOP / 2, 0, true);
    for (const z of [-0.02, 0.02]) {
      for (let i = 1; i < 3; i++) caja(h, 0.02, ALTOP, 0.012, clara, -w / 2 + i * w / 3, ALTOP / 2, z);
      for (let j = 1; j < 8; j++) caja(h, w, 0.02, 0.012, clara, 0, j * ALTOP / 8, z);
      for (const x of [-w / 2 + 0.03, w / 2 - 0.03]) caja(h, 0.06, ALTOP, 0.02, madera, x, ALTOP / 2, z);
      for (const y of [0.05, ALTOP - 0.04]) caja(h, w, 0.08, 0.02, madera, 0, y, z);
    }
    h.position.set(s * w / 2, 0, ZP + 0.15); entrada.add(h); return h;
  });
  // exterior: calle fría (material sin luz), cielo y casas lisas
  const basico = (c) => new THREE.MeshBasicMaterial({ color: c, fog: false });
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(14, 9), std('#8C9AA8', 0.9)); suelo.rotation.x = -Math.PI / 2; suelo.position.set(0, 0.006, ZP + 0.17 + 4.5); suelo.receiveShadow = true; fuera.add(suelo);
  const fondoCalle = new THREE.Group(); fuera.add(fondoCalle);
  const cielo = new THREE.Mesh(new THREE.PlaneGeometry(20, 12), basico('#BBD3E8')); cielo.position.set(0, 4, ZP + 8); cielo.rotation.y = Math.PI; fondoCalle.add(cielo);
  [[-3.2, 2.2, '#7F93AA'], [-1.1, 1.5, '#91A5BA'], [0.9, 2.6, '#6F849D'], [3.0, 1.8, '#8799B0']].forEach(([x, h, c]) => {
    caja(fondoCalle, 1.9, h, 0.1, basico(c), x, h / 2, ZP + 6.5);
    for (let i = 0; i < 2; i++) caja(fondoCalle, 0.35, 0.4, 0.02, basico('#D6E6F5'), x - 0.4 + i * 0.8, h - 0.5, ZP + 6.43);
  });
  fuera.visible = false;
  const sala = {
    entrada, fuera, fija, fondoCalle,
    // calle: visible = suelo frío; fondo = cielo y casas (solo con la cámara DENTRO de la sala)
    calle(visible, fondo = false) { fuera.visible = visible; fondoCalle.visible = fondo; return sala; },
    // abre 0 = cerrada, 1 = abierta del todo
    puerta(abre) { const a = U.easeInOut(U.clamp(abre)); hojas.forEach((h, i) => { h.position.x = (i ? 1 : -1) * (HUECO / 4 + a * (HUECO / 2 - 0.04)); }); return sala; },
    mostrarEntrada(v) { entrada.visible = v; return sala; },
    tono(color) { pared.color.set(color); return sala; }
  };
  return sala.puerta(0);
}

// Mochila de juguete (plano 5, fuera).
export function crearMochila(esc, { x = 0.45, z = 4.25, giro = -20 } = {}) {
  const g = new THREE.Group(), a = std('#2F4A6B', 0.7), b = std('#223651', 0.7);
  const bola = (rx, ry, rz, m, px, py, pz) => { const o = new THREE.Mesh(new THREE.CapsuleGeometry(0.5, 0.35, 10, 24), m); o.scale.set(rx, ry, rz); o.position.set(px, py, pz); o.castShadow = o.receiveShadow = true; g.add(o); };
  bola(0.34, 0.34, 0.24, a, 0, 0.23, 0); bola(0.25, 0.18, 0.12, b, 0, 0.15, -0.12);
  const asa = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.018, 10, 24, Math.PI), b); asa.position.set(0, 0.44, 0); g.add(asa);
  g.position.set(x, 0, z); g.rotation.y = giro * Math.PI / 180; esc.escena.add(g); return g;
}

// Línea roja 3D por tramos. ramas = arrays de puntos [x,y,z]; todas crecen a la vez. .trazar(p) con p 0..1.
export function crearLinea(esc, ramas, grosor = 0.07) {
  const m = new THREE.MeshBasicMaterial({ color: ROJO, toneMapped: false, fog: false }), g = new THREE.Group(); esc.escena.add(g);
  const datos = ramas.map((pts) => { let tot = 0; const segs = pts.slice(1).map((q, i) => { const a = V(...pts[i]), b = V(...q), L = a.distanceTo(b), o = new THREE.Mesh(new THREE.BoxGeometry(grosor, grosor, 1), m); g.add(o); const s = { a, b, L, ini: tot, o }; tot += L; return s; }); return { segs, tot }; });
  const linea = { grupo: g, trazar(p) { for (const { segs, tot } of datos) for (const s of segs) { const f = U.clamp((tot * U.clamp(p) - s.ini) / s.L); s.o.visible = f > 0; if (f > 0) { const fin = s.a.clone().lerp(s.b, f); s.o.position.copy(s.a).add(fin).multiplyScalar(0.5); s.o.scale.z = s.a.distanceTo(fin) + grosor; s.o.lookAt(fin); } } return linea; } };
  return linea.trazar(0);
}
// Contorno de la sala desde el karateka en (x, z): suelo, esquinas y vigas (dos ramas que se cierran).
export function lineaSala(esc, x = 0, z = 1) {
  const e = ANCHO - 0.06, f = ZF + 0.08, p = ZP - 0.06, y = 0.04, h = 2.6;
  return crearLinea(esc, [-1, 1].map((s) => [[x, y, z], [x, y, p], [s * e, y, p], [s * e, y, f], [s * e, h, f], [0, h, f]]).concat([-1, 1].map((s) => [[x, y, z], [x, y, p], [s * e, y, p], [s * e, h, p], [s * e, h, f]])), 0.08);
}

// ---------- 2D ----------
// «?» rojo que late, centrado en (x, y) px. p 0..1 = aparición, t = segundos.
export function interrogante(ctx, x, y, t, p = 1, size = 260) {
  if (p <= 0) return;
  const s = size * U.easeBack(U.clamp(p)) * (1 + 0.09 * Math.sin(t * Math.PI * 2.4));
  ctx.save(); ctx.font = `900 ${s}px ${window.EMAKI.marca.fuente.titulo}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.strokeStyle = PAPEL; ctx.lineWidth = 22; ctx.strokeText('?', x, y); ctx.fillStyle = ROJO; ctx.fillText('?', x, y); ctx.restore();
}
// Tarjeta de papel con 1-2 líneas grandes ([r]…[/r] = rojo) y 0-2 líneas pequeñas de 48 px (peq: texto o array).
export function tarjeta(ctx, lineas, { y = 270, size = 72, peq = [], p = 1 } = {}) {
  if (p <= 0) return;
  const F = window.EMAKI.marca.fuente.titulo, peqs = [].concat(peq || []), limpio = (l) => l.replace(/\[\/?r\]/g, '');
  const ancho = (l, n, w = 900) => { ctx.font = `${w} ${n}px ${F}`; return ctx.measureText(limpio(l)).width; };
  ctx.save(); let s = size; while (s > 48 && Math.max(...lineas.map((l) => ancho(l, s))) > 860) s -= 2;
  const w = Math.min(960, Math.max(...lineas.map((l) => ancho(l, s)), ...peqs.map((l) => ancho(l, 48, 600))) + 80);
  const h = 56 + lineas.length * s * 1.18 + (peqs.length ? 14 + peqs.length * 60 : 0);
  const e = U.easeBack(U.clamp(p)); ctx.globalAlpha = U.clamp(p * 2.5);
  ctx.translate(540, y + h / 2); ctx.scale(0.9 + 0.1 * e, 0.9 + 0.1 * e); ctx.translate(-540, -(y + h / 2));
  ctx.fillStyle = PAPEL; ctx.strokeStyle = TINTA; ctx.lineWidth = 7; ctx.beginPath(); ctx.roundRect(540 - w / 2, y, w, h, 32); ctx.fill(); ctx.stroke();
  ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  lineas.forEach((l, i) => { ctx.font = `900 ${s}px ${F}`; let x = 540 - ancho(l, s) / 2;
    l.split(/(\[r\].*?\[\/r\])/).filter(Boolean).forEach((seg) => { const tx = limpio(seg); ctx.fillStyle = seg.startsWith('[r]') ? ROJO : TINTA; ctx.fillText(tx, x, y + 28 + s * 1.18 * (i + 0.5)); x += ctx.measureText(tx).width; }); });
  ctx.textAlign = 'center'; ctx.fillStyle = '#3A3631'; ctx.font = `600 48px ${F}`;
  peqs.forEach((l, i) => ctx.fillText(l, 540, y + 28 + lineas.length * s * 1.18 + 44 + i * 60));
  ctx.restore();
}
// Pantalla partida vertical. cada función coloca escena y cámara (centrada); se recorta la franja central de cada render.
let _buf = null;
export function partida(ctx, esc, izq, der) {
  _buf = _buf || Object.assign(document.createElement('canvas'), { width: 1080, height: 1920 });
  const b = _buf.getContext('2d');
  [izq, der].forEach((f, i) => { f(); esc.dibujar(b); ctx.drawImage(_buf, 270, 0, 540, 1920, i * 540, 0, 540, 1920); });
  ctx.fillStyle = PAPEL; ctx.fillRect(530, 0, 20, 1920); ctx.fillStyle = TINTA; ctx.fillRect(528, 0, 4, 1920); ctx.fillRect(548, 0, 4, 1920);
}
