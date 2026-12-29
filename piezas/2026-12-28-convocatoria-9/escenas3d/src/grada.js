// Assets de «POV: te convocaron a las 9». Todo determinista (función de lo que se le pase).
import { THREE, U, mezclar, overlay, Karateka3D, tarjeta } from '../../../2026-12-21-fila-dojo/escenas3d/src/fila.js';
import { crearEscenario } from '../../../../animacion/3d/escenario.js';
import { cargarPoses } from '../../../../animacion/3d/karateka3d.js';
export { THREE, U, mezclar, overlay, tarjeta };
export const TINTA = '#1A1A1A', PAPEL = '#F4EFE6', ROJO = '#C8102E';
export const Y_TARJETA = 655;            // bajo el reloj; la acción 3D va por debajo de y≈850
export const RELOJ = { x: 540, y: 440, r: 170 };
const ALT = -0.38;                       // altura de cadera sentado
const APLICAR = { suelo: false, altura: ALT };

// ---------- poses (grados) ----------
const piernasSentado = { piernaI: { adelante: 86, abre: 9, gira: 6 }, piernaD: { adelante: 86, abre: 9, gira: 6 }, rodillaI: 88, rodillaD: 88, tobilloI: { flex: 0 }, tobilloD: { flex: 0 } };
const baseSentado = { ...piernasSentado, cadera: {}, tronco: { inclina: 8 }, cabeza: {}, brazoI: { adelante: 30, abre: 8 }, brazoD: { adelante: 30, abre: 8 }, codoI: 45, codoD: 45, manoI: 1, manoD: 1, munecaI: {}, munecaD: {} };

// Resuelve brazo + codo para que la mano llegue a un punto (búsqueda por coordenadas, determinista).
function alcanzar(k, pose, L, destino) {
  const p = structuredClone(pose);
  const v = [p['brazo' + L].adelante || 0, p['brazo' + L].abre || 0, p['brazo' + L].gira || 0, p['codo' + L] || 0];
  const lim = [[-30, 170], [-25, 100], [-80, 80], [0, 150]];
  const poner = (x) => { p['brazo' + L] = { adelante: x[0], abre: x[1], gira: x[2] }; p['codo' + L] = x[3]; };
  const coste = (x) => { poner(x); k.colocar(0, 0, 0); k.aplicarPose(p, APLICAR); k.raiz.updateMatrixWorld(true); return k.punto('mano' + L).distanceTo(destino) + 0.00008 * Math.abs(x[2]); };
  let mejor = coste(v);
  for (let paso = 24; paso > 0.6; paso *= 0.6) for (let n = 0; n < 4; n++) for (let i = 0; i < 4; i++) for (const s of [paso, -paso]) {
    const x = v.slice(); x[i] = U.clamp(x[i] + s, lim[i][0], lim[i][1]); const c = coste(x); if (c < mejor) { mejor = c; v[i] = x[i]; }
  }
  poner(v); return p;
}

function crearPoses(k, P) {
  const en = (p) => { k.colocar(0, 0, 0); k.aplicarPose(p, APLICAR); k.raiz.updateMatrixWorld(true); };
  const pt = (n, x = 0, y = 0, z = 0) => k.punto(n).clone().add(new THREE.Vector3(x, y, z));
  const conManos = (base, destinoI, destinoD) => {
    en(base); const a = destinoI(), b = destinoD();
    return alcanzar(k, alcanzar(k, base, 'I', a), 'D', b);
  };
  const S = {};
  const povB = { ...baseSentado, tronco: { inclina: 14 }, piernaI: { adelante: 80, abre: 14, gira: 14 }, piernaD: { adelante: 80, abre: 14, gira: 14 }, rodillaI: 44, rodillaD: 44 };
  S['pov'] = conManos(povB, () => pt('rodillaI', -0.04, 0.09, -0.17), () => pt('rodillaD', 0.04, 0.09, -0.17));
  S['sentado-grada'] = conManos(baseSentado, () => pt('rodillaI', 0, 0.09, -0.06), () => pt('rodillaD', 0, 0.09, -0.06));
  const abr = { ...baseSentado, tronco: { inclina: 16 }, cabeza: { inclina: 8 }, manoI: 1, manoD: 1 };
  S['sentado-abrazado'] = conManos(abr, () => pt('hombroD', 0.03, -0.17, 0.17), () => pt('hombroI', -0.03, -0.24, 0.2));
  S['cabeceo'] = { ...S['sentado-grada'], tronco: { inclina: 16 }, cabeza: { inclina: 38, ladeo: 9 } };
  const boc = { ...baseSentado, tronco: { inclina: 6 }, manoI: 0, manoD: 0 };
  S['bocadillo-regazo'] = conManos(boc, () => pt('cabeza', 0.17, -0.5, 0.36), () => pt('cabeza', -0.17, -0.5, 0.36));
  S['bocadillo-boca'] = conManos(boc, () => pt('cabeza', 0.17, -0.2, 0.34), () => pt('cabeza', -0.17, -0.2, 0.34));
  // de pie (chaqueta): plátano y agua con la mano derecha
  const pie = structuredClone(P.neutra);
  Object.assign(pie, { brazoI: { abre: 8, adelante: 0 }, brazoD: { abre: 8, adelante: 20 }, codoI: 12, codoD: 90, manoD: 0, manoI: 1 });
  const dePie = (dest) => {
    k.colocar(0, 0, 0); k.aplicarPose(pie); k.raiz.updateMatrixWorld(true); const d = dest();
    const p = structuredClone(pie); const v = [60, 10, 0, 110], lim = [[-30, 170], [-25, 100], [-80, 80], [0, 150]];
    const coste = (x) => { p.brazoD = { adelante: x[0], abre: x[1], gira: x[2] }; p.codoD = x[3]; k.aplicarPose(p); k.raiz.updateMatrixWorld(true); return k.punto('manoD').distanceTo(d) + 0.00008 * Math.abs(x[2]); };
    let m = coste(v);
    for (let paso = 24; paso > 0.6; paso *= 0.6) for (let n = 0; n < 4; n++) for (let i = 0; i < 4; i++) for (const s of [paso, -paso]) { const x = v.slice(); x[i] = U.clamp(x[i] + s, lim[i][0], lim[i][1]); const c = coste(x); if (c < m) { m = c; v[i] = x[i]; } }
    coste(v); return p;
  };
  S['platano-boca'] = dePie(() => pt('cabeza', -0.13, -0.2, 0.31));
  S['beber'] = { ...dePie(() => pt('cabeza', -0.12, -0.23, 0.33)), cabeza: { inclina: -20 } };
  // trote en el sitio (dos fases): una rodilla sube, brazos doblados alternos
  const tr = { ...structuredClone(P.neutra), codoI: 85, codoD: 85, manoI: 0, manoD: 0, tronco: { inclina: 4 } };
  S['trote-I'] = { ...tr, piernaI: { adelante: 38, abre: 3 }, rodillaI: 70, tobilloI: { flex: -10 }, piernaD: { abre: 3 }, rodillaD: 4, brazoI: { adelante: -15, abre: 8 }, brazoD: { adelante: 35, abre: 8 } };
  S['trote-D'] = { ...tr, piernaD: { adelante: 38, abre: 3 }, rodillaD: 70, tobilloD: { flex: -10 }, piernaI: { abre: 3 }, rodillaI: 4, brazoD: { adelante: -15, abre: 8 }, brazoI: { adelante: 35, abre: 8 } };
  return S;
}

// ---------- objetos ----------
const mat = (c, r = 0.75, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, ...o });
const caja = (g, w, h, d, m, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
const forma = (g, geo, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; g.add(o); return o; };

function crearGradas() {
  const g = new THREE.Group(), madera = mat('#C08B58', 0.6), canto = mat('#8A5E3B', 0.7), piedra = mat('#CDBFA9', 0.9);
  caja(g, 9, 1.5, 1.2, piedra, 0, -0.752, 0.17); caja(g, 9, 0.05, 0.08, canto, 0, -0.025, 0.76);   // escalón de los pies
  for (let i = 0; i < 3; i++) {                                                                      // bancos
    const y = 0.4 + i * 0.4, z = -0.24 - i * 0.62;
    caja(g, 9, y + 1.5, 0.62, piedra, 0, (y - 1.5) / 2 - 0.06, z - 0.2);
    caja(g, 9, 0.06, 0.46, madera, 0, y - 0.03, z - 0.12);
  }
  return g;
}
function crearBolsa() {
  const g = new THREE.Group(), azul = mat('#2F3E5C', 0.8), negro = mat('#1A1A1A', 0.6);
  const c = forma(g, new THREE.CapsuleGeometry(0.15, 0.3, 8, 24), azul, 0, 0.14, 0); c.rotation.z = Math.PI / 2; c.scale.set(0.95, 1, 1.05);
  const asa = forma(g, new THREE.TorusGeometry(0.11, 0.016, 8, 24, Math.PI), negro, 0, 0.27, 0);
  caja(g, 0.56, 0.012, 0.012, mat('#D9D2C3'), 0, 0.245, 0.11);
  return g;
}
function crearBocadillo() {
  const g = new THREE.Group(); // eje largo en X, ~0,5 m
  const pan = mat('#D99A4E', 0.7), miga = mat('#F1D9A6', 0.9);
  for (const s of [1, -1]) { const b = forma(g, new THREE.CapsuleGeometry(0.075, 0.34, 8, 24), pan, 0, s * 0.045, 0); b.rotation.z = Math.PI / 2; b.scale.set(0.62, 1, 1.05); }
  caja(g, 0.42, 0.035, 0.14, miga, 0, 0, 0);
  for (let i = 0; i < 9; i++) forma(g, new THREE.SphereGeometry(0.034, 12, 8), mat(i % 3 === 1 ? '#E2704A' : '#6E9B45'), -0.18 + i * 0.045, 0.002, 0.07).scale.set(1, 0.45, 0.8);
  return g;
}
function crearPlatano() {
  const g = new THREE.Group();
  const c = new THREE.CatmullRomCurve3([[0, -0.09, 0], [0.025, -0.02, 0], [0.02, 0.06, 0], [-0.015, 0.13, 0]].map((p) => new THREE.Vector3(...p)));
  forma(g, new THREE.TubeGeometry(c, 24, 0.032, 12), mat('#F2CB3C', 0.55));
  forma(g, new THREE.SphereGeometry(0.032, 12, 8), mat('#F6E7B8', 0.7), -0.015, 0.13, 0);
  forma(g, new THREE.SphereGeometry(0.03, 12, 8), mat('#5A4320'), 0, -0.09, 0);
  return g;
}
function crearBotella() { // eje en Y, boca arriba
  const g = new THREE.Group();
  forma(g, new THREE.CylinderGeometry(0.047, 0.047, 0.2, 24), mat('#8EC5E8', 0.15, { transparent: true, opacity: 0.85 }), 0, 0, 0);
  forma(g, new THREE.CylinderGeometry(0.022, 0.047, 0.04, 24), mat('#8EC5E8', 0.2), 0, 0.12, 0);
  forma(g, new THREE.CylinderGeometry(0.025, 0.025, 0.03, 16), mat('#FFFFFF', 0.4), 0, 0.152, 0);
  return g;
}
function crearAltavoz() { // cara hacia +Z
  const g = new THREE.Group(), negro = mat('#2A2A2C', 0.6);
  caja(g, 0.46, 0.6, 0.24, negro, 0, 0, 0);
  for (const [r, y] of [[0.155, -0.08], [0.07, 0.18]]) { forma(g, new THREE.TorusGeometry(r, 0.022, 10, 32), mat('#D9D2C3'), 0, y, 0.125); forma(g, new THREE.SphereGeometry(r * 0.85, 24, 12), mat('#55514C'), 0, y, 0.11).scale.z = 0.3; }
  return g;
}
// chaqueta de chándal por encima del gi (quitar y poner con .visible; el personaje no cambia)
function crearChaqueta(k) {
  const m = mat('#2F3E5C', 0.8), vivo = mat('#F4EFE6', 0.7), trozos = [];
  const add = (padre, geo, mm, y = 0, sx = 1, sz = 1) => { const o = new THREE.Mesh(geo, mm); o.position.y = y; o.scale.set(sx, 1, sz); o.castShadow = o.receiveShadow = true; padre.add(o); trozos.push(o); return o; };
  add(k.j.tronco, k.partes.torso.geometry, m, 0.002, 1.09, 1.12);
  add(k.j.tronco, new THREE.BoxGeometry(0.014, 0.34, 0.012), vivo, 0.16).position.z = 0.168;
  add(k.j.tronco, new THREE.TorusGeometry(0.078, 0.028, 10, 32), m, 0.385).rotation.x = Math.PI / 2;
  for (const L of ['I', 'D']) {
    add(k.j['hombro' + L], new THREE.CapsuleGeometry(0.078, 0.2, 8, 20), m, -0.13);
    add(k.j['codo' + L], new THREE.CapsuleGeometry(0.066, 0.15, 8, 20), m, -0.095);
  }
  return { visible(v) { for (const o of trozos) o.visible = v; } };
}

// ---------- escena ----------
export function iniciar() {
  const ctx = document.getElementById('c').getContext('2d');
  const esc = crearEscenario({ escala: 0.5, suelo: 'tatami' });
  const P = cargarPoses();
  esc.escena.fog.near = 14; esc.escena.fog.far = 40;
  Object.assign(esc.luces.clave.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3 }); esc.luces.clave.shadow.camera.updateProjectionMatrix();
  const yo = new Karateka3D({ cinturon: 'marron' }); esc.escena.add(yo.raiz);
  const S = crearPoses(yo, P);
  const O = { gradas: crearGradas(), bolsa: crearBolsa(), bocadillo: crearBocadillo(), platano: crearPlatano(), botella: crearBotella(), altavoz: crearAltavoz() };
  for (const o of Object.values(O)) esc.escena.add(o);
  const chaqueta = crearChaqueta(yo);
  const sc = { ctx, esc, P, S, O, yo, chaqueta };
  reset(sc);
  return sc;
}

// mallas del brazo (hombro→codo): se ocultan en el POV para que no tapen las manos
const brazos = (k) => ['I', 'D'].flatMap((L) => k.j['hombro' + L].children.filter((o) => o.isMesh || (o.isGroup && o !== k.j['codo' + L])));
// Estado limpio: llamar al principio de CADA render.
export function reset(sc, modo = 'grada') {
  const { esc, O, yo, chaqueta } = sc;
  const g = modo === 'grada';
  esc.suelo.position.y = g ? -1.5 : 0;
  if (esc.pared) esc.pared.position.y = g ? 1.5 : 3;
  O.gradas.position.set(0, 0, g ? 0 : -2.6); O.gradas.rotation.y = 0;
  O.bolsa.position.set(g ? 0.52 : 1.2, 0, g ? 0.12 : -1.2); O.bolsa.rotation.y = -0.35; O.bolsa.visible = true;
  for (const n of ['bocadillo', 'platano', 'botella', 'altavoz']) { O[n].visible = false; O[n].rotation.set(0, 0, 0); O[n].scale.set(1, 1, 1); }
  for (const o of brazos(yo)) o.visible = true;
  chaqueta.visible(false);
  for (const n of ['cabeza', 'cuello']) yo.j[n].visible = true;
  for (const n of ['torso', 'solapa', 'falda', 'dobladillo', 'bordeFalda', 'pantalonCadera', 'cinturon', 'nudo', 'lazo', 'colaI', 'colaD']) yo.partes[n].visible = true;
  yo.colocar(0, 0, 0); yo.cara({});
}

// Pone una pose (las sentadas llevan su altura). op extra para aplicarPose.
export function sentar(sc, pose, cara = {}) { sc.yo.colocar(0, 0, 0); sc.yo.aplicarPose(pose, APLICAR); sc.yo.cara(cara); }
export function dePie(sc, pose, cara = {}, { y = 0, x = 0, z = 0, rumbo = 0 } = {}) { sc.yo.colocar(x, z, rumbo); sc.yo.aplicarPose(pose); sc.yo.raiz.position.y += y; sc.yo.cara(cara); }
// trote: fase en ciclos (1 = dos apoyos). amp 0..1. Devuelve {pose, y}
export function trote(sc, fase, amp = 1) {
  const s = Math.sin(fase * Math.PI * 2);
  return { pose: mezclar(sc.P.neutra, sc.S[s >= 0 ? 'trote-I' : 'trote-D'], Math.min(1, Math.abs(s) * amp + 0.15 * amp)), y: Math.abs(s) * 0.05 * amp };
}
// coloca un objeto entre las dos manos (o en una) después de posar
export function enManos(sc, obj, { mano = null, dx = 0, dy = 0, dz = 0 } = {}) {
  const { yo } = sc; yo.raiz.updateMatrixWorld(true);
  const p = mano ? yo.punto('mano' + mano).clone() : yo.punto('manoI').clone().add(yo.punto('manoD')).multiplyScalar(0.5);
  obj.visible = true; obj.position.set(p.x + dx, p.y + dy, p.z + dz);
}

// ---------- cámaras ----------
export function camPOV(sc, { dy = 0, dz = 0, mira = 0 } = {}) { sc.esc.mirar([0, 1.62 + dy, 0.66 - dz], [0, 0.86 + mira, -0.82], 68); }
export function camFrontal(sc, { dist = 8.6, azimut = 0 } = {}) { sc.esc.orbita({ centro: [0, 1.56, 0], distancia: dist, azimut, elevacion: 4, fov: 30 }); }
export function camSentado(sc, { dist = 6.6, azimut = 0 } = {}) { sc.esc.orbita({ centro: [0, 1.3, 0], distancia: dist, azimut, elevacion: 8, fov: 30 }); }

// Plano POV completo (planos 1 y final del 8). hora decimal; tambor 0..1 = dedos/manos golpeando las rodillas (con tambor 0, idéntico al fotograma 0).
export function pov(sc, { hora = 9, tambor = 0, t = 0 } = {}) {
  reset(sc, 'grada');
  const p = structuredClone(sc.S['pov']);
  p.codoI += tambor * 7 * Math.max(0, Math.sin(t * Math.PI * 7));
  p.codoD += tambor * 7 * Math.max(0, -Math.sin(t * Math.PI * 7));
  sc.yo.colocar(0, 0, 180); sc.yo.aplicarPose(p, APLICAR); sc.yo.cara({});   // mira hacia la pared del fondo (-Z)
  sc.O.gradas.rotation.y = Math.PI; sc.O.bolsa.position.set(0.5, 0, -0.6);
  for (const n of ['falda', 'dobladillo', 'bordeFalda', 'pantalonCadera', 'cinturon', 'nudo', 'lazo', 'colaI', 'colaD']) sc.yo.partes[n].visible = false;
  for (const n of ['cabeza', 'cuello']) sc.yo.j[n].visible = false;
  sc.yo.partes.torso.visible = sc.yo.partes.solapa.visible = false;
  for (const o of brazos(sc.yo)) o.visible = false;
  camPOV(sc);
  sc.esc.dibujar(sc.ctx);
  reloj(sc.ctx, hora);
}

// ---------- reloj de pared (2D, siempre en el mismo sitio): hora decimal (13.5 = 13:30) ----------
export function reloj(ctx, hora, { x = RELOJ.x, y = RELOJ.y, r = RELOJ.r } = {}) {
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = 'rgba(40,24,10,0.22)'; ctx.beginPath(); ctx.arc(10, 16, r + 14, 0, 7); ctx.fill();
  ctx.fillStyle = TINTA; ctx.beginPath(); ctx.arc(0, 0, r + 14, 0, 7); ctx.fill();
  ctx.fillStyle = PAPEL; ctx.beginPath(); ctx.arc(0, 0, r - 6, 0, 7); ctx.fill();
  ctx.fillStyle = ctx.strokeStyle = TINTA; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) if (i % 3) { ctx.save(); ctx.rotate(i * Math.PI / 6); ctx.fillRect(-5, -r + 18, 10, 24); ctx.restore(); }
  ctx.font = `900 52px ${(window.MARCA && window.MARCA.fuente) || 'Inter, "DejaVu Sans", sans-serif'}`;
  for (const [n, a] of [['12', 0], ['3', 1], ['6', 2], ['9', 3]]) ctx.fillText(n, Math.sin(a * Math.PI / 2) * (r - 46), -Math.cos(a * Math.PI / 2) * (r - 46));
  const aguja = (ang, largo, ancho, color) => { ctx.strokeStyle = color; ctx.lineWidth = ancho; ctx.beginPath(); ctx.moveTo(-Math.sin(ang) * 22, Math.cos(ang) * 22); ctx.lineTo(Math.sin(ang) * largo, -Math.cos(ang) * largo); ctx.stroke(); };
  aguja((hora % 12) / 12 * Math.PI * 2, r * 0.48, 20, TINTA);
  aguja((hora % 1) * Math.PI * 2, r * 0.76, 12, ROJO);
  ctx.fillStyle = TINTA; ctx.beginPath(); ctx.arc(0, 0, 16, 0, 7); ctx.fill();
  ctx.restore();
}
// ondas rojas que salen de un punto de pantalla (llamada del altavoz), p 0..1
export function ondas(ctx, x, y, p, dir = Math.PI * 0.8) {
  if (p <= 0) return; ctx.save(); ctx.strokeStyle = ROJO; ctx.lineCap = 'round'; ctx.lineWidth = 18;
  for (let i = 0; i < 3; i++) { const q = (p * 2 + i / 3) % 1; ctx.globalAlpha = 1 - q * 0.7; ctx.beginPath(); ctx.arc(x, y, 50 + q * 230, dir - 0.55, dir + 0.55); ctx.stroke(); }
  ctx.restore();
}
