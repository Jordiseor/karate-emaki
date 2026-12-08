#!/usr/bin/env node
// KARATE EMAKI · poses 2026-12-08: kokutsu-dachi, kokutsu-dachi-rodilla-cerrada (hidari: pie izquierdo delante)
// Uso: node animacion/3d/herramientas/disenar-poses-2026-12-08.mjs [nombre…]
// Las piernas salen de objetivos en el mundo (tobillos, pies planos, orientación del pie, rodilla trasera) con Nelder-Mead.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Karateka3D, espejo } from '../karateka3d.js';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const DIR = path.join(AQUI, '..', 'poses');
const k = new Karateka3D({ sombras: false });
const leer = (n) => JSON.parse(fs.readFileSync(path.join(DIR, n + '.json'), 'utf8'));
const limpiar = (p) => { const o = structuredClone(p); delete o.nombre; delete o.descripcion; delete o.medidas; return o; };
const r1 = (x) => Math.round(x * 10) / 10;
const redondear = (p) => JSON.parse(JSON.stringify(p, (key, v) => (typeof v === 'number' ? r1(v) : v)));

function nm(f, x0, paso = 12, iter = 3000) {
  const n = x0.length; let S = [x0.slice()];
  for (let i = 0; i < n; i++) { const x = x0.slice(); x[i] += paso; S.push(x); }
  let F = S.map(f);
  for (let it = 0; it < iter; it++) {
    const ord = F.map((v, i) => i).sort((a, b) => F[a] - F[b]); S = ord.map((i) => S[i]); F = ord.map((i) => F[i]);
    if (F[n] - F[0] < 1e-13) break;
    const c = Array(n).fill(0); for (let i = 0; i < n; i++) for (let d = 0; d < n; d++) c[d] += S[i][d] / n;
    const mv = (a, t) => c.map((v, d) => v + t * (a[d] - v));
    const xr = mv(S[n], -1), fr = f(xr);
    if (fr < F[0]) { const xe = mv(S[n], -2), fe = f(xe); if (fe < fr) { S[n] = xe; F[n] = fe; } else { S[n] = xr; F[n] = fr; } }
    else if (fr < F[n - 1]) { S[n] = xr; F[n] = fr; }
    else { const xc = mv(S[n], 0.5), fc = f(xc); if (fc < F[n]) { S[n] = xc; F[n] = fc; } else { for (let i = 1; i <= n; i++) { S[i] = S[i].map((v, d) => S[0][d] + 0.5 * (v - S[0][d])); F[i] = f(S[i]); } } }
  }
  const ib = F.indexOf(Math.min(...F)); return { x: S[ib], f: F[ib] };
}
const opt = (f, x0) => { let r = { x: x0, f: f(x0) }; for (let v = 0; v < 8; v++) { const q = nm(f, r.x, 14 / (v + 1)); if (q.f <= r.f) r = q; } return r; };

// altura del tobillo con el pie plano (de la pose neutra)
k.colocar(0, 0, 0); k.aplicarPose({ cadera: {}, tronco: {}, cabeza: {} }, {});
const AT = k.punto('tobilloI').y, TY = Math.min(k.punto('talonI').y, k.punto('puntaI').y);

const H = 0.80;                         // altura de la pelvis
const CAD = { giro: -45 };              // cadera a ~45° hacia el lado del pie trasero (su derecha)
const TRONCO = { giro: 20 };            // hombros más abiertos que la cadera (tronco vertical)
const Z = leer('zenkutsu-dachi');
function base() {
  const p = limpiar(Z); const q = espejo(p);
  p.brazoI = q.brazoI; p.codoI = q.codoI; p.munecaI = q.munecaI; p.manoI = 0; p.manoD = 0;   // hikite en ambas caderas
  p.cadera = { ...CAD }; p.tronco = { ...TRONCO }; p.cabeza = { giro: -10 };
  return p;
}
// resuelve una pierna: tobillo en (ax, az), pie plano, punta hacia (dx, dz), rodilla hacia (kx, kz) (peso kn)
function pierna(p, L, ankle, dir, knee, kn = 1) {
  const f = (v) => {
    p['pierna' + L] = { adelante: v[0], abre: v[1], gira: v[2] }; p['rodilla' + L] = v[3]; p['tobillo' + L] = { flex: v[4], ladeo: v[5], gira: v[6] };
    k.colocar(0, 0, 0); k.aplicarPose(p, { suelo: false, altura: H - 0.955 });
    const a = k.punto('tobillo' + L), t = k.punto('talon' + L), u = k.punto('punta' + L), r = k.punto('rodilla' + L);
    let s = 20 * ((a.x - ankle[0]) ** 2 + (a.z - ankle[1]) ** 2 + (a.y - AT) ** 2);
    s += 20 * ((t.y - TY) ** 2 + (u.y - TY) ** 2);
    const dx = u.x - t.x, dz = u.z - t.z, n = Math.hypot(dx, dz) || 1;
    s += 2 * ((dx / n - dir[0]) ** 2 + (dz / n - dir[1]) ** 2);
    s += kn * ((r.x - knee[0]) ** 2 + (r.z - knee[1]) ** 2) * 0.5;
    if (v[3] < 0) s += 1;
    return s;
  };
  const best = opt(f, [40, 10, 0, 50, 10, 0, 0]);
  const v = best.x; p['pierna' + L] = { adelante: v[0], abre: v[1], gira: v[2] }; p['rodilla' + L] = v[3]; p['tobillo' + L] = { flex: v[4], ladeo: v[5], gira: v[6] };
  return best.f;
}
const DELANTE = [0.09, 0.57], ATRAS = [-0.09, -0.25];   // CdM ≈ 70 % sobre el pie trasero
function kokutsu(cerrada) {
  const p = base();
  const eF = pierna(p, 'I', DELANTE, [0, 1], [DELANTE[0] + 0.05, DELANTE[1] + 0.06], 0.4);
  // rodilla trasera: sobre los dedos (hacia -X), algo abierta; cerrada = hacia dentro (hacia el pie delantero, +Z)
  const kn = cerrada ? [ATRAS[0] - 0.08, ATRAS[1] + 0.17] : [ATRAS[0] - 0.19, ATRAS[1] - 0.03];
  const eB = pierna(p, 'D', ATRAS, [-1, 0], kn, 2);
  console.log(cerrada ? 'cerrada' : 'abierta', 'err', eF.toFixed(5), eB.toFixed(5));
  return p;
}
const emitir = (n, p, desc) => {
  const pose = Object.assign({ nombre: n, descripcion: desc }, redondear(p));
  k.colocar(0, 0, 0); k.aplicarPose(pose, {});
  const q = (s) => k.punto(s).toArray().map((x) => +x.toFixed(3));
  pose.medidas = { tobillo_I: q('tobilloI'), tobillo_D: q('tobilloD'), rodilla_I: q('rodillaI'), rodilla_D: q('rodillaD'), punta_I: q('puntaI'), talon_I: q('talonI'), punta_D: q('puntaD'), talon_D: q('talonD'), cadera: q('cadera'), cdm: q('cdm'), cabeza: q('cabeza'), ...k.medidas() };
  fs.writeFileSync(path.join(DIR, n + '.json'), JSON.stringify(pose, null, 1) + '\n');
  console.log(n, JSON.stringify(pose.medidas));
};
const pedidos = process.argv.slice(2), quiere = (n) => !pedidos.length || pedidos.includes(n);
const DESC = 'Hidari kokutsu-dachi (pie izquierdo delante): pie delantero al frente, pie trasero (derecho) a 90° y plano, en línea, separación ≈ 0,8 m entre tobillos; peso sobre todo atrás (pierna trasera muy flexionada con la rodilla sobre los dedos del pie, ';
if (quiere('kokutsu-dachi')) emitir('kokutsu-dachi', kokutsu(false), DESC + 'algo abierta; pierna delantera ligeramente flexionada, rodilla algo rodada hacia fuera); cadera a 45°, tronco vertical (giro +20° respecto a la cadera), puños en hikite. Vista de perfil: k.colocar(0,0,90). Mezclable con kokutsu-dachi-rodilla-cerrada.');
if (quiere('kokutsu-dachi-rodilla-cerrada')) emitir('kokutsu-dachi-rodilla-cerrada', kokutsu(true), 'ERROR: mismas piernas, pies, cadera, tronco y brazos que kokutsu-dachi, pero la rodilla trasera colapsa hacia dentro (hacia el pie delantero) y deja de seguir la dirección del pie. ' + 'Mezclable con kokutsu-dachi con mezclar(). Perfil: k.colocar(0,0,90).');
