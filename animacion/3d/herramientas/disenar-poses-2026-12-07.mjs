#!/usr/bin/env node
// KARATE EMAKI · poses 2026-12-07: mae-geri-jodan-freno, cierra-chaqueta, soto-uke-inicio/-final, uchi-uke-inicio/-final
// Uso: node animacion/3d/herramientas/disenar-poses-2026-12-07.mjs [nombre…]
// Los brazos salen de objetivos en el marco del cuerpo (x = su izquierda, y = altura real, z = delante), resueltos con Nelder-Mead.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Karateka3D, espejo, mezclar } from '../karateka3d.js';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const DIR = path.join(AQUI, '..', 'poses');
const k = new Karateka3D({ sombras: false });
const leer = (n) => JSON.parse(fs.readFileSync(path.join(DIR, n + '.json'), 'utf8'));
const limpiar = (p) => { const o = structuredClone(p); delete o.nombre; delete o.descripcion; delete o.medidas; return o; };
const r1 = (x) => Math.round(x * 10) / 10;
const redondear = (p) => JSON.parse(JSON.stringify(p, (key, v) => (typeof v === 'number' ? r1(v) : v)));
const NEUTRA = { brazoI: { abre: 6 }, brazoD: { abre: 6 }, codoI: 8, codoD: 8, manoI: 1, manoD: 1 };

function nm(f, x0, paso = 12, iter = 2500) {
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
const opt = (f, x0) => { let r = { x: x0, f: f(x0) }; for (let v = 0; v < 6; v++) { const q = nm(f, r.x, 12 / (v + 1)); if (q.f <= r.f) r = q; } return r; };

// resuelve un brazo (L = 'I'|'D') para que codo y mano caigan en los objetivos (marco del cuerpo, rumbo 0, tras aplicar la pose base)
function brazo(p, L, codo, mano, { gira0 = -40, pesoCodo = 0.5, extra = null } = {}) {
  const f = (v) => {
    p['brazo' + L] = { adelante: v[0], abre: v[1], gira: v[2] }; p['codo' + L] = v[3];
    k.colocar(0, 0, 0); k.aplicarPose(p, {});
    const e = k.punto('codo' + L), m = k.punto('mano' + L);
    let s = m.distanceToSquared(new k.raiz.position.constructor(...mano)) + (codo ? pesoCodo * e.distanceToSquared(new k.raiz.position.constructor(...codo)) : 0);
    if (extra) s += extra(e, m);
    return s + 1e-6 * (Math.abs(v[1]) > 90 ? 1 : 0);
  };
  const best = opt(f, [40, 10, gira0, 60]);
  const v = best.x; p['brazo' + L] = { adelante: v[0], abre: v[1], gira: v[2] }; p['codo' + L] = v[3];
  return best.f;
}


const emitir = (n, p, desc) => {
  const pose = Object.assign({ nombre: n, descripcion: desc }, redondear(p));
  k.colocar(0, 0, 0); k.aplicarPose(pose, {});
  const q = (s) => k.punto(s).toArray().map((x) => +x.toFixed(3));
  pose.medidas = { tobillo_I: q('tobilloI'), tobillo_D: q('tobilloD'), codo_I: q('codoI'), codo_D: q('codoD'), mano_I: q('manoI'), mano_D: q('manoD'), punta_D: q('puntaD'), cabeza: q('cabeza') };
  fs.writeFileSync(path.join(DIR, n + '.json'), JSON.stringify(pose, null, 1) + '\n');
  console.log(n, JSON.stringify(pose.medidas));
};
const pedidos = process.argv.slice(2), quiere = (n) => !pedidos.length || pedidos.includes(n);
const base0 = () => structuredClone({ cadera: {}, tronco: {}, cabeza: {}, ...NEUTRA });
const Z = leer('zenkutsu-dachi');
// zenkutsu hidari, hikite izquierdo (espejo del hikite derecho de zenkutsu-dachi), brazo derecho libre
const baseZ = () => { const p = limpiar(Z); const q = espejo(p); p.brazoI = q.brazoI; p.codoI = q.codoI; p.munecaI = q.munecaI; p.manoI = 0; p.manoD = 0; p.munecaD = {}; delete p.brazoD; delete p.codoD; return p; };
k.aplicarPose(baseZ(), {}); const R = { hD: k.punto('hombroD').toArray(), hI: k.punto('hombroI').toArray(), pecho: k.punto('pecho').toArray(), cad: k.punto('cadera').toArray(), cab: k.punto('cabeza').toArray() };
console.log('ref', JSON.stringify(R));
const hy = R.hD[1];
const uke = (n, codo, mano, gira0, desc, mun) => {
  const p = baseZ(); const e = brazo(p, 'D', codo, mano, { gira0, pesoCodo: 1 }); p.munecaD = mun || { gira: -20 };
  console.log(n, 'err', e); emitir(n, p, desc);
};
const SUF = ' Hidari zenkutsu-dachi (piernas de zenkutsu-dachi), hikite izquierdo (puño a la cadera). Vista frontal: k.colocar(0, 0, 0).';
if (quiere('soto-uke-inicio')) uke('soto-uke-inicio', [R.hD[0] - 0.06, hy - 0.2, 0.0], [R.hD[0] - 0.1, hy + 0.0, 0.05], -40, 'Soto-uke (bloqueo de fuera hacia dentro), inicio con el brazo derecho: codo doblado junto al costado y algo atrás, antebrazo casi vertical por fuera del hombro con el puño a la altura de la oreja.' + SUF);
if (quiere('soto-uke-final')) uke('soto-uke-final', [R.hI[0] - 0.02, hy - 0.2, 0.26], [R.hI[0] - 0.01, hy + 0.0, 0.3], -40, 'Soto-uke, final con el brazo derecho: puño delante a la altura del hombro contrario (izquierdo), antebrazo vertical y codo doblado delante del tronco a la altura del plexo.' + SUF);
if (quiere('uchi-uke-inicio')) uke('uchi-uke-inicio', [-0.2, R.cad[1] + 0.14, 0.2], [0.17, R.cad[1] + 0.05, 0.2], -30, 'Uchi-uke (bloqueo de dentro hacia fuera), inicio con el brazo derecho: brazo cruzado por delante del cuerpo, puño junto a la cadera/costado izquierdo y codo delante, a la derecha.' + SUF);
if (quiere('uchi-uke-final')) uke('uchi-uke-final', [R.hD[0] + 0.05, hy - 0.2, 0.26], [R.hD[0] - 0.01, hy + 0.0, 0.3], -40, 'Uchi-uke, final con el brazo derecho: puño a la altura del hombro derecho, antebrazo vertical y codo doblado delante del tronco.' + SUF);
if (quiere('cierra-chaqueta')) {
  const p = base0(); p.cabeza = { inclina: 14 }; p.tronco = { inclina: 3 }; k.aplicarPose(p, {}); const pc = k.punto('pecho').toArray();
  p.manoI = 0.5; p.manoD = 0.5;
  const e1 = brazo(p, 'I', [0.2, pc[1] - 0.2, 0.1], [-0.07, pc[1] - 0.02, 0.185], { gira0: -60, pesoCodo: 0.6 });
  const e2 = brazo(p, 'D', [-0.2, pc[1] - 0.22, 0.1], [-0.02, pc[1] - 0.14, 0.18], { gira0: -60, pesoCodo: 0.6 });
  console.log('chaqueta err', e1, e2);
  emitir('cierra-chaqueta', p, 'Cerrando el karategi, de pie con la mirada baja: la mano izquierda lleva la solapa izquierda por encima de la derecha (la mano izquierda está arriba, sobre el pecho derecho, la tapa cruza al lado contrario); la mano derecha sujeta la otra solapa un poco más abajo. Izquierda sobre derecha. Sin tela animada: el cruce de la chaqueta ya está modelado. Cabeza inclinada 14°.');
}
if (quiere('mae-geri-jodan-freno')) {
  const p = limpiar(leer('mae-geri-chudan')); const h = leer('hikite-medio');
  p.brazoI = h.brazoI; p.codoI = h.codoI; p.munecaI = h.munecaI;
  const alt = +process.env.ALT || 1.4; let mejor = null;
  for (let a = 90; a <= 150; a += 1) { p.piernaD = { adelante: a, abre: -2, gira: 0 }; k.aplicarPose(p, {}); const d = Math.abs(k.punto('tobilloD').y - alt); if (!mejor || d < mejor[0]) mejor = [d, a]; }
  p.piernaD = { adelante: mejor[1], abre: -2, gira: 0 }; p.tobilloD = { flex: +process.env.FLEX || 60, ladeo: 0 };
  p.tronco = { inclina: +process.env.INC || -8 }; p.cadera = {}; p.cabeza = { inclina: 4 }; p.tobilloI = { flex: 0, ladeo: 0 };
  console.log('pierna', mejor);
  emitir('mae-geri-jodan-freno', p, 'Mae-geri jōdan (patada frontal a la cara) detenida en el aire: pierna derecha extendida con el tobillo a la altura de la cara del rival, pie en koshi (dedos tirados atrás, golpea con la base de los dedos), pierna de apoyo recta, tronco algo hacia atrás, brazo derecho en guardia y puño izquierdo en hikite. Legible de perfil (rumbo 90).');
}
