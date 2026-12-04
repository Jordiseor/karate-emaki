#!/usr/bin/env node
// KARATE EMAKI · poses 2026-12-04: kiba-dachi y kiba-dachi-cerrado con giro de tobillo (tobillo.gira) → animacion/3d/poses/*.json
// Uso: node animacion/3d/herramientas/disenar-poses-2026-12-04.mjs [nombre…]
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Karateka3D, THREE, espejo } from '../karateka3d.js';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const DIR = path.join(AQUI, '..', 'poses');
const k = new Karateka3D({ sombras: false });
const leer = (n) => JSON.parse(fs.readFileSync(path.join(DIR, n + '.json'), 'utf8'));
const limpiar = (p) => { const o = structuredClone(p); delete o.nombre; delete o.descripcion; delete o.medidas; return o; };
const r1 = (x) => Math.round(x * 10) / 10;
const redondear = (p) => JSON.parse(JSON.stringify(p, (key, v) => (typeof v === 'number' ? r1(v) : v)));

function nelderMead(f, x0, paso = 8, iter = 3000) {
  const n = x0.length; let S = [x0.slice()];
  for (let i = 0; i < n; i++) { const x = x0.slice(); x[i] += paso; S.push(x); }
  let F = S.map(f);
  for (let it = 0; it < iter; it++) {
    const ord = F.map((v, i) => i).sort((a, b) => F[a] - F[b]); S = ord.map((i) => S[i]); F = ord.map((i) => F[i]);
    if (F[n] - F[0] < 1e-12) break;
    const c = Array(n).fill(0); for (let i = 0; i < n; i++) for (let d = 0; d < n; d++) c[d] += S[i][d] / n;
    const mv = (a, t) => c.map((v, d) => v + t * (a[d] - v));
    const xr = mv(S[n], -1), fr = f(xr);
    if (fr < F[0]) { const xe = mv(S[n], -2), fe = f(xe); if (fe < fr) { S[n] = xe; F[n] = fe; } else { S[n] = xr; F[n] = fr; } }
    else if (fr < F[n - 1]) { S[n] = xr; F[n] = fr; }
    else { const xc = mv(S[n], 0.5), fc = f(xc); if (fc < F[n]) { S[n] = xc; F[n] = fc; } else { for (let i = 1; i <= n; i++) { S[i] = S[i].map((v, d) => S[0][d] + 0.5 * (v - S[0][d])); F[i] = f(S[i]); } } }
  }
  const ib = F.indexOf(Math.min(...F)); return { x: S[ib], f: F[ib] };
}
const optimizar = (f, x0, vueltas = 6, iter = 3000) => { let r = { x: x0, f: f(x0) }; for (let v = 0; v < vueltas; v++) { const p = nelderMead(f, r.x, 10 / (v + 1), iter); if (p.f <= r.f) r = p; } return r; };


const emitir = (n, p, desc) => {
  const pose = Object.assign({ nombre: n, descripcion: desc }, redondear(p));
  k.aplicarPose(pose, {});
  const q = (s) => k.punto(s).toArray().map((x) => +x.toFixed(3));
  pose.medidas = { tobillo_I: q('tobilloI'), tobillo_D: q('tobilloD'), punta_I: q('puntaI'), talon_I: q('talonI'), rodilla_I: q('rodillaI'), rodilla_D: q('rodillaD'), altura_cadera_m: +k.punto('cadera').y.toFixed(3) };
  fs.writeFileSync(path.join(DIR, n + '.json'), JSON.stringify(pose, null, 1) + '\n');
  console.log(n, JSON.stringify(pose.medidas));
};
const pedidos = process.argv.slice(2), quiere = (n) => !pedidos.length || pedidos.includes(n);
const base = () => {
  const p = limpiar(leer('gyaku-zuki-kiai')); const q = espejo(p);
  for (const c of ['brazoD', 'codoD', 'munecaD']) p[c] = q[c];   // hikite en las dos caderas
  p.manoI = 0; p.manoD = 0; p.cabeza = {}; p.tronco = {}; p.cadera = {};
  return p;
};
// v = [adelante, abre, gira, rodilla, tobillo.flex, tobillo.ladeo, tobillo.gira] de la pierna izquierda; la derecha es simétrica
const dec = (v) => ({ pierna: { adelante: v[0], abre: v[1], gira: v[2] }, rodilla: v[3], tobillo: { flex: v[4], ladeo: v[5], gira: v[6] } });
const pose = (v) => { const d = dec(v), p = base(); for (const L of ['I', 'D']) { p['pierna' + L] = { ...d.pierna }; p['rodilla' + L] = d.rodilla; p['tobillo' + L] = { ...d.tobillo }; } return p; };
const planta = (x, y, z) => new THREE.Vector3(x, y, z).applyMatrix4(k.j.tobilloI.matrixWorld);
const X = 0.36;          // tobillos a ±0,36 m → 0,72 m entre tobillos, ≈ 0,80 m de borde exterior a borde exterior (≈ 2 anchos de hombros con deltoides)
let ALTURA = 0.75;       // cadera: con las proporciones de juguete (piernas cortas) y la rodilla sobre el dedo gordo no baja más sin abrir de más
function coste(v, kx, ref) {
  k.aplicarPose(pose(v), {});
  const ta = k.punto('talonI'), pu = k.punto('puntaI'), t = k.punto('tobilloI'), ro = k.punto('rodillaI'), ca = k.punto('cadera');
  const bi = planta(0.035, -0.075, 0.11), be = planta(-0.035, -0.075, 0.11);
  const d = pu.clone().sub(ta).normalize();
  let c = d.x ** 2 * 400 + (pu.y - ta.y) ** 2 * 4000 + (bi.y - be.y) ** 2 * 4000 + (ta.y ** 2 + pu.y ** 2) * 4000;   // pie paralelo al frente, plano y apoyado
  c += (ca.y - ALTURA) ** 2 * (ref ? 5000 : 3000);
  const gordo = pu.x - 0.03;                               // base del dedo gordo (lado interior del pie)
  c += (ro.x - gordo - kx) ** 2 * 3000;                    // vertical de la rodilla respecto al dedo gordo
  c += (ro.z - (t.z + 0.15)) ** 2 * (ref ? 50 : 800);      // rodilla sobre la base del dedo gordo (de perfil)
  if (ref) c += ref.reduce((a, [n, p]) => a + k.punto(n).distanceToSquared(p) * 6000, 0);   // mismos pies que kiba-dachi
  else c += (t.x - X) ** 2 * 3000 + (t.z - ca.z) ** 2 * 1000;
  c += (v[5] ** 2 + v[6] ** 2 * 0.3) * 1e-4;               // tobillo: el menor giro posible
  return c;
}
function resolver(kx, ref) {
  const f = (v) => coste(v, kx, ref); let mejor = null;
  const lista = [];
  for (let ad = 40; ad <= 100; ad += 15) for (let ab = 10; ab <= 50; ab += 10) for (let gi = -30; gi <= 60; gi += 15) for (let ro = 60; ro <= 120; ro += 15)
    for (const tg of [-40, -20, 0, 20, 40]) lista.push({ x: [ad, ab, gi, ro, 0, 0, tg] });
  for (const c of lista) c.f = f(c.x);
  lista.sort((a, b) => a.f - b.f);
  for (const c of lista.slice(0, 8)) { const q = optimizar(f, c.x, 6, 800); if (!mejor || q.f < mejor.f) mejor = q; }
  coste(mejor.x, kx, ref);
  const ro = k.punto('rodillaI'), pu = k.punto('puntaI'), ta = k.punto('talonI');
  console.log('residuo', mejor.f.toExponential(2), mejor.x.map(r1).join(' '), '| rodilla-dedo gordo', (ro.x - pu.x + 0.03).toFixed(3), '| pie dx', (pu.x - ta.x).toFixed(3), '| cadera', k.punto('cadera').y.toFixed(3));
  return mejor.x;
}
const vK = resolver(0.0, null);
k.aplicarPose(pose(vK), {});
ALTURA = k.punto('cadera').y;
const REF = ['tobilloI', 'puntaI', 'talonI'].map((n) => [n, k.punto(n).clone()]);
if (quiere('kiba-dachi')) emitir('kiba-dachi', pose(vK), 'Kiba-dachi (postura del jinete): pies paralelos mirando al frente y planos, tobillos a 0,72 m (≈ 0,82 m de borde exterior a borde exterior, unos dos anchos de hombros), rodillas empujadas hacia fuera justo hasta que su vertical cae sobre la base del dedo gordo (sin exagerar), cadera ≈ 0,75 m (no baja más con estas piernas sin abrir de más), tronco vertical y puños en hikite en las caderas. Usa tobillo.gira (2026-12-04). Se ve de frente: k.colocar(0, 0, 0).');
if (quiere('kiba-dachi-cerrado')) {
  const vC = resolver(-0.12, REF);
  const p = pose(vC);
  emitir('kiba-dachi-cerrado', p, 'Kiba-dachi con las rodillas hacia dentro (error): mismos pies (posición y orientación) que kiba-dachi, misma altura de cadera y tronco, pero la vertical de la rodilla cae ≈ 12 cm por dentro del dedo gordo. mezclar(P[\'kiba-dachi\'], P[\'kiba-dachi-cerrado\'], f) mueve las rodillas sin mover apenas los pies. Se ve de frente: k.colocar(0, 0, 0).');
}
