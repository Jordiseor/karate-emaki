#!/usr/bin/env node
// KARATE EMAKI · poses 2026-12-01: mae-geri-rodilla-baja, kiba-dachi, kiba-dachi-cerrado → animacion/3d/poses/*.json
// Uso: node animacion/3d/herramientas/disenar-poses-2026-12-01.mjs [nombre…]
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
  pose.medidas = { tobillo_I: q('tobilloI'), tobillo_D: q('tobilloD'), rodilla_I: q('rodillaI'), rodilla_D: q('rodillaD'), altura_cadera_m: +k.punto('cadera').y.toFixed(3) };
  fs.writeFileSync(path.join(DIR, n + '.json'), JSON.stringify(pose, null, 1) + '\n');
  console.log(n, JSON.stringify(pose.medidas));
};

const pedidos = process.argv.slice(2), quiere = (n) => !pedidos.length || pedidos.includes(n);

// 1 · mae-geri-rodilla-baja: arriba y apoyo = mae-geri-chudan; pierna derecha con el muslo por debajo de la horizontal
if (quiere('mae-geri-rodilla-baja')) {
  const p = limpiar(leer('mae-geri-chudan'));
  p.piernaD = { adelante: 38, abre: -2, gira: -0.4 }; p.rodillaD = 14; p.tobilloD = { flex: -14, ladeo: 0 };
  p.tronco = { ...p.tronco, inclina: -9 }; p.cabeza = { ...p.cabeza, inclina: -2 };
  emitir('mae-geri-rodilla-baja', p, 'Mae-geri con la rodilla baja (error, plano 1-3 y 9): muslo derecho a 38° (muy por debajo de la horizontal, la rodilla apenas sube), pierna casi estirada que lanza el pie hacia delante a unos 0,3 m del suelo sin subir, tronco echado 9° hacia atrás y cadera sin empujar. Pie de apoyo (izquierdo) igual que mae-geri-prep y mae-geri-chudan, con el talón en el suelo, y mismos brazos y tronco: se mezcla con ellas y con neutra (mezclar). Verla de perfil con rumbo 90.');
}

// 2 y 3 · kiba-dachi / kiba-dachi-cerrado: pierna izquierda por optimización (pies paralelos al frente, planos), derecha = espejo
function pierna(cfg) {
  const { x, kx } = cfg;     // x: x del tobillo (m), kx: x de la rodilla respecto a la punta del pie (m, + = hacia fuera)
  const dec = (v) => ({ piernaI: { adelante: v[0], abre: v[1], gira: v[2] }, rodillaI: v[3], tobilloI: { flex: v[4], ladeo: v[5] } });
  const poner = (v) => { const p = base(); Object.assign(p, dec(v)); p.piernaD = { ...p.piernaI }; p.rodillaD = p.rodillaI; p.tobilloD = { ...p.tobilloI }; k.aplicarPose(p, {}); };
  // pie: paralelo al frente (+Z), plano (punta y talón a la misma altura, apoyados)
  const pie = (v) => {
    poner(v);
    const pu = k.punto('puntaI'), ta = k.punto('talonI'), d = pu.clone().sub(ta), L = d.length();
    return (d.x / L) ** 2 * 40 + (d.y / L) ** 2 * 100 + (pu.y - ta.y) ** 2 * 400 + ta.y ** 2 * 400 + Math.max(0, Math.abs(v[5]) - 15) ** 2 * 0.03;
  };
  const total = (v) => {
    const f0 = pie(v);   // deja la pose puesta
    const t = k.punto('tobilloI'), pu = k.punto('puntaI'), ro = k.punto('rodillaI'), ca = k.punto('cadera');
    return f0 + ((t.x - x) ** 2) * 500 + ((ro.x - pu.x - kx) ** 2) * 1500 + (cfg.ref ? cfg.ref.reduce((a, [n, p]) => a + k.punto(n).distanceToSquared(p) * 3000, 0) : 0) + ((ca.y - 0.64) ** 2) * 150 + ((ro.x - t.x) ** 2 + (ro.z - t.z) ** 2) * 300;
  };
  const lista = [];
  for (let ad = 10; ad <= 80; ad += 10) for (let ab = 10; ab <= 60; ab += 10) for (let gi = -60; gi <= 60; gi += 15) for (let ro = 50; ro <= 140; ro += 10)
    for (let fl = -20; fl <= 70; fl += 15) for (let la = -20; la <= 20; la += 10) lista.push({ x: [ad, ab, gi, ro, fl, la], f: total([ad, ab, gi, ro, fl, la]) });
  lista.sort((a, b) => a.f - b.f);
  let mejor = null;
  for (const c of lista.slice(0, 6)) { const q = optimizar(total, c.x, 6, 400); if (!mejor || q.f < mejor.f) mejor = q; }
  if (process.env.DBG) { const v = mejor.x, f0 = pie(v), t = k.punto('tobilloI'), pu = k.punto('puntaI'), ta = k.punto('talonI'), ro = k.punto('rodillaI'), ca = k.punto('cadera'); console.log('pie', f0.toFixed(3), 'dTx', (t.x - x).toFixed(3), 'knee-toe', (ro.x - pu.x).toFixed(3), 'cadera', ca.y.toFixed(3), 'shin', (ro.x - t.x).toFixed(3), (ro.z - t.z).toFixed(3), 'pie dx dz', (pu.x - ta.x).toFixed(3), (pu.z - ta.z).toFixed(3), 'dy', (pu.y - ta.y).toFixed(3), 'talon y', ta.y.toFixed(3)); }
  return { v: mejor.x, e: mejor.f, dec };
}
const base = () => {
  const p = limpiar(leer('gyaku-zuki-kiai')); const q = espejo(p);
  // hikite en las dos caderas: brazo izquierdo de gyaku-zuki-kiai y su espejo
  for (const c of ['brazoD', 'codoD', 'munecaD']) p[c] = q[c];
  p.manoI = 0; p.manoD = 0; p.cabeza = {}; p.tronco = {}; p.cadera = {};
  return p;
};
k.aplicarPose(base(), {}); const ANCHO = Math.abs(k.punto('hombroI').x - k.punto('hombroD').x); console.log('ancho hombros', ANCHO.toFixed(3));
const KIBA = { x: 0.32 }; // ≈ 2 anchos de hombros (0,316 entre articulaciones; ≈ 0,40 con deltoides) entre tobillos = 0,80 m
let REF = null;
function kiba(nombre, kx, desc) {
  const { v, e, dec } = pierna({ ...KIBA, kx, ref: REF });
  if (!REF) { k.aplicarPose({ ...base(), ...dec(v), piernaD: { ...dec(v).piernaI }, rodillaD: v[3], tobilloD: { ...dec(v).tobilloI } }, {}); REF = ['tobilloI', 'puntaI', 'talonI'].map((n) => [n, k.punto(n).clone()]); }
  console.log(nombre, 'residuo', e.toFixed(5), v.map(r1).join(' '));
  const p = base(); Object.assign(p, dec(v));
  p.piernaD = { adelante: v[0], abre: v[1], gira: v[2] }; p.rodillaD = v[3]; p.tobilloD = { flex: v[4], ladeo: v[5] };
  emitir(nombre, p, desc);
}
if (quiere('kiba-dachi')) kiba('kiba-dachi', 0.0, 'Kiba-dachi (postura del jinete): pies paralelos mirando al frente y planos, tobillos a 0,80 m (≈ dos anchos de hombros), rodillas empujadas hacia fuera de modo que su vertical cae sobre el dedo gordo, cadera a ≈ 0,66 m con el muslo casi horizontal, tronco vertical y puños cerrados en hikite en las caderas. Se ve de frente (rumbo 0); de perfil las dos piernas se solapan. Rumbo 0 + k.colocar(0, 0, 0).');
if (quiere('kiba-dachi-cerrado')) kiba('kiba-dachi-cerrado', -0.12, 'Kiba-dachi con las rodillas hacia dentro (valgo, error): mismos pies (posición y orientación), misma cadera y tronco que kiba-dachi, pero la vertical de la rodilla cae ≈ 9 cm por dentro del dedo gordo. mezclar(P[\'kiba-dachi\'], P[\'kiba-dachi-cerrado\'], f) mueve las rodillas sin mover los pies. Se ve de frente (rumbo 0).');
