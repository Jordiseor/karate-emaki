#!/usr/bin/env node
// KARATE EMAKI · poses 2026-11-30 (notas del móvil: frío, cinturón, gallo, tropiezo) → animacion/3d/poses/*.json
// Uso: node animacion/3d/herramientas/disenar-poses-2026-11-30.mjs [nombre…]
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { Karateka3D, THREE, espejo } from '../karateka3d.js';

const AQUI = path.dirname(fileURLToPath(import.meta.url));
const DIR = path.join(AQUI, '..', 'poses');
const k = new Karateka3D({ sombras: false });
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const leer = (n) => JSON.parse(fs.readFileSync(path.join(DIR, n + '.json'), 'utf8'));
const limpiar = (p) => { const o = structuredClone(p); delete o.nombre; delete o.descripcion; delete o.medidas; return o; };
const r1 = (x) => Math.round(x * 10) / 10;
const redondear = (p) => JSON.parse(JSON.stringify(p, (key, v) => (typeof v === 'number' ? r1(v) : v)));
const W = (g, x = 0, y = 0, z = 0) => V(x, y, z).applyMatrix4(g.matrixWorld);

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
const optimizar = (f, x0, vueltas = 5) => { let r = { x: x0, f: f(x0) }; for (let v = 0; v < vueltas; v++) { const p = nelderMead(f, r.x, 10 / (v + 1)); if (p.f <= r.f) r = p; } return r; };

// gira la muñeca para que la palma del puño mire hacia `normal` (en el marco de la muñeca la palma mira a -s·X)
function orientarPalma(pose, L, normal) {
  const s = L === 'I' ? 1 : -1; let mejor = null;
  for (let g = -180; g <= 180; g += 2) {
    const p = structuredClone(pose); p['muneca' + L] = { ...(p['muneca' + L] || {}), gira: g };
    k.aplicarPose(p, {});
    const q = k.j['muneca' + L].getWorldQuaternion(new THREE.Quaternion()), c = V(-s, 0, 0).applyQuaternion(q).dot(normal);
    if (!mejor || c > mejor.c) mejor = { g, c };
  }
  pose['muneca' + L] = { ...(pose['muneca' + L] || {}), gira: mejor.g };
  return +mejor.c.toFixed(2);
}
const piernasDe = (p) => Object.fromEntries(Object.entries(p).filter(([q]) => /^(pierna|rodilla|tobillo|cadera)/.test(q)));
// Brazo con IK: la muñeca va a `mano` y el codo (opcional) hacia `codoObj` (mundo). Optimiza brazo{adelante,abre,gira} y codo.
function llegar(pose, L, { mano, codoObj = null, codo0 = 90, pesoCodo = 0.15 }) {
  const coste = (v) => {
    const p = structuredClone(pose); p['brazo' + L] = { adelante: v[0], abre: v[1], gira: v[2] }; p['codo' + L] = Math.max(0, Math.min(150, v[3]));
    k.aplicarPose(p, {});
    let c = W(k.j['muneca' + L], 0, -0.05, 0).distanceToSquared(mano) * 400 + v[2] * v[2] * 1e-5;
    if (codoObj) c += k.punto('codo' + L).distanceToSquared(codoObj) * 400 * pesoCodo;
    return c;
  };
  const r = optimizar(coste, [30, 20, 0, codo0]);
  pose['brazo' + L] = { adelante: r.x[0], abre: r.x[1], gira: r.x[2] }; pose['codo' + L] = Math.max(0, Math.min(150, r.x[3]));
  k.aplicarPose(pose, {});
  return +Math.sqrt(W(k.j['muneca' + L], 0, -0.05, 0).distanceToSquared(mano)).toFixed(3);
}


const YOI = limpiar(leer('yoi'));
const piernasYoi = piernasDe(YOI);
const emitir = (n, r) => {
  const pose = Object.assign({ nombre: n, descripcion: r.desc }, redondear(r.p), r.aplicar ? { aplicar: r.aplicar } : {});
  k.aplicarPose(pose, r.aplicar || {});
  pose.medidas = { mano_D: k.punto('manoD').toArray().map((x) => +x.toFixed(3)), mano_I: k.punto('manoI').toArray().map((x) => +x.toFixed(3)), tobillo_I: k.punto('tobilloI').toArray().map((x) => +x.toFixed(3)), tobillo_D: k.punto('tobilloD').toArray().map((x) => +x.toFixed(3)), altura_cadera_m: +k.medidas().alturaCadera.toFixed(3) };
  fs.writeFileSync(path.join(DIR, n + '.json'), JSON.stringify(pose, null, 1) + '\n');
  console.log(n, JSON.stringify(pose.medidas));
};
const G = {};
const base = () => structuredClone({ ...piernasYoi, cadera: {}, tronco: {}, cabeza: {}, manoI: 0, manoD: 0 });

// 1 · pie-tatami-frio: peso en el pie izquierdo; el derecho apoya solo la punta delante y se retira; codos pegados, manos al pecho, tronco encogido
G['pie-tatami-frio'] = () => {
  const p = base();
  p.piernaD = { adelante: 22, abre: 4, gira: 8 }; p.rodillaD = 14; p.tobilloD = { flex: -32, ladeo: 0 };
  p.piernaI = { adelante: 2, abre: 3, gira: 12 }; p.rodillaI = 6;
  p.tronco = { inclina: 7 }; p.cabeza = { inclina: -4, ladeo: 6 };
  p.brazoI = { adelante: 15, abre: 6, gira: 20 }; p.codoI = 120; p.brazoD = { adelante: 15, abre: 6, gira: 20 }; p.codoD = 120;
  p.manoI = 0.4; p.manoD = 0.4;
  return { p, desc: 'Pie en el tatami frío (plano 1): peso en el pie izquierdo, el derecho apoya solo la punta delante (talón en el aire, tobillo extendido) y se retira; tronco encogido 7°, cabeza ladeada, codos doblados y manos al pecho (los hombros del rig no suben: se lee por los brazos). Animar el apoyo-retirada: mezclar(P.yoi, esta, f) y de vuelta; o mezclar(esta, { ...esta, piernaD: P.yoi.piernaD, rodillaD: P.yoi.rodillaD, tobilloD: P.yoi.tobilloD }, f). Cara: k.cara({ cejas: -0.6, sonrisa: 0.2, ojos: 0.6 }).' };
};

// 2 · agarrar-pie: a la pata coja, pie derecho atrás agarrado con la mano derecha
G['agarrar-pie'] = () => {
  const p = base();
  p.piernaI = { adelante: 2, abre: 4, gira: 8 }; p.rodillaI = 8;
  p.piernaD = { adelante: -12, abre: 6, gira: 0 }; p.rodillaD = 118; p.tobilloD = { flex: -15, ladeo: 0 };
  p.tronco = { inclina: 8 }; p.cabeza = { inclina: 6 };
  p.brazoI = { adelante: 40, abre: 62, gira: 0 }; p.codoI = 25; p.manoI = 1;
  const pie = () => W(k.j.tobilloD, 0, -0.04, -0.02);
  k.aplicarPose(p, {});
  const mano = pie();
  const e = llegar(p, 'D', { mano, codo0: 80 }); p.manoD = 0;
  return { p, e, desc: 'A la pata coja agarrándose un pie (plano 1): apoyado en el pie izquierdo (rodilla algo doblada), pierna derecha atrás con la rodilla a 118° y el pie cogido con la mano derecha; tronco inclinado 8° hacia delante y brazo izquierdo abierto para el equilibrio. Para saltitos: sube/baja la cadera con k.aplicarPose(p, { altura: 0..0.03 }) o mezcla con mano-hara. Cara: k.cara({ cejas: -0.5, ojos: 0.5 }).' };
};

// 3 · lio-cinturon: cinturón en las manos (se pone con crearCinturonSuelto), antebrazos cruzados y enredados delante del pecho
G['lio-cinturon'] = () => {
  const p = base();
  p.tronco = { inclina: 4 }; p.cabeza = { inclina: 6, ladeo: 12 };
  p.manoI = 0; p.manoD = 0;
  const eI = llegar(p, 'I', { mano: V(-0.16, 1.12, 0.3), codoObj: V(0.2, 1.0, 0.22), codo0: 100 });
  const eD = llegar(p, 'D', { mano: V(0.14, 1.04, 0.28), codoObj: V(-0.2, 1.05, 0.2), codo0: 100 });
  return { p, e: [eI, eD], desc: 'Cinturón enredado (plano 2): de pie, brazos cruzados delante del pecho (mano izquierda a la derecha de la línea media y viceversa, la derecha por debajo), puños cerrados que sujetan el cinturón, cabeza ladeada 12° mirando a cámara. El cinturón NO va en la pose: ponlo con crearCinturonSuelto() y mueve sus puntas hacia k.punto(\'manoI\') / k.punto(\'manoD\'). Con k.cinturon(\'blanco\') quita el cinturón puesto si quieres que no haya doble.' };
};

// 4 · tapar-boca: las dos manos abiertas sobre la boca
G['tapar-boca'] = () => {
  const p = base();
  p.tronco = { inclina: -2 }; p.cabeza = { inclina: 2 };
  k.aplicarPose(p, {});
  const c = k.punto('cabeza'); const boca = V(c.x, c.y - 0.1, c.z + 0.19);
  p.manoI = 1; p.manoD = 1;
  const eI = llegar(p, 'I', { mano: boca.clone().add(V(0.035, 0, 0)), codo0: 120 });
  const eD = llegar(p, 'D', { mano: boca.clone().add(V(-0.035, -0.012, 0.012)), codo0: 120 });
  return { p, e: [eI, eD], desc: 'Taparse la boca con las dos manos (plano 3, tras el gallo): yoi, manos abiertas cruzadas ante la boca, codos hacia delante. Pensada para primer plano de cara (empuje 1,0–1,15) con k.cara({ ojos: 1, cejas: 0.8, mirada: [0.5, 0.1] }). Entrada: mezclar(P[\'choku-zuki-kiai\'] o yoi, esta, f).' };
};

// 5 · tropiezo-atras: pie derecho pisado/arrastrado, paso atrás con el izquierdo, cuerpo echado hacia atrás, brazos al aire
G['tropiezo-atras'] = () => {
  const p = base();
  p.piernaI = { adelante: -24, abre: 6, gira: 5 }; p.rodillaI = 14; p.tobilloI = { flex: -28, ladeo: 0 };
  p.piernaD = { adelante: 38, abre: 6, gira: 5 }; p.rodillaD = 58; p.tobilloD = { flex: 6, ladeo: 0 };
  p.tronco = { inclina: -14 }; p.cabeza = { inclina: -8 };
  p.brazoI = { adelante: 70, abre: 70, gira: 0 }; p.codoI = 20; p.brazoD = { adelante: 95, abre: 55, gira: 0 }; p.codoD = 30;
  p.manoI = 1; p.manoD = 1;
  return { p, desc: 'Tropiezo hacia atrás (plano 4): pie derecho levantado y enredado delante (cadera 38°, rodilla 58°), el izquierdo da el paso atrás sobre la punta, tronco echado 14° hacia atrás y brazos en aspa en el aire. Va antes de la caída: mezclar(P.yoi, esta, f) y luego tumbar/sentar con sentado-pulgar (k.inclinar(-f·30) para el desequilibrio). Cara: k.cara({ ojos: 1, cejas: 0.9, sonrisa: 0.7 }).', aplicar: { ancla: undefined } };
};

// 6 · sentado-pulgar: sentado en el tatami, piernas estiradas delante, mano izquierda apoyada atrás, pulgar arriba con la derecha
G['sentado-pulgar'] = () => {
  const p = base();
  p.piernaI = { adelante: 86, abre: 8, gira: 8 }; p.rodillaI = 8; p.tobilloI = { flex: 0, ladeo: 0 };
  p.piernaD = { adelante: 84, abre: 8, gira: 8 }; p.rodillaD = 14; p.tobilloD = { flex: 0, ladeo: 0 };
  p.tronco = { inclina: -3 }; p.cabeza = { inclina: -2, ladeo: 6 };
  p.brazoI = { adelante: -35, abre: 25, gira: 0 }; p.codoI = 10; p.manoI = 1;
  p.brazoD = { adelante: 78, abre: 22, gira: 0 }; p.codoD = 85; p.manoD = 0;
  p.munecaD = { gira: 0 };
  return { p, desc: 'Sentado en el tatami (plano 4 y 5): piernas estiradas delante, algo abiertas, tronco erguido, mano izquierda apoyada atrás en el suelo y puño derecho con el pulgar hacia arriba a la altura del pecho. Aplicar SIEMPRE con ponerPose(k, P[\'sentado-pulgar\']) (o k.aplicarPose(p, { suelo: false, altura })): lleva `aplicar` en el JSON. Cara: k.cara({ sonrisa: 0.8, parpadeo: 0 }).' };
};

// 7 · pie-en-el-aire: de pie sobre el izquierdo, rodilla derecha subida ~40°, pie colgando; hombros encogidos, brazos al pecho (el espejo cubre el otro pie)
G['pie-en-el-aire'] = () => {
  const p = base();
  p.piernaI = { adelante: 2, abre: 3, gira: 10 }; p.rodillaI = 6;
  p.piernaD = { adelante: 40, abre: 5, gira: 8 }; p.rodillaD = 70; p.tobilloD = { flex: -22, ladeo: 0 };
  p.tronco = { inclina: 6 }; p.cabeza = { inclina: -4, ladeo: 6 };
  p.brazoI = { adelante: 14, abre: 6, gira: 20 }; p.codoI = 125; p.brazoD = { adelante: 14, abre: 6, gira: 20 }; p.codoD = 125;
  p.manoI = 0.4; p.manoD = 0.4;
  return { p, desc: 'Pie en el aire sobre el tatami (plano 1 y saltitos de 3, tatami-helado): peso en el pie izquierdo, rodilla derecha subida 40° con el pie colgando y los dedos hacia abajo, tronco encogido 6°, codos pegados y manos al pecho (los hombros no suben). Para el pie de apoyo opuesto: espejo(P[\'pie-en-el-aire\']). Bajar el pie: mezclar(esta, P.neutra, f). Saltitos: alternar con su espejo cada 0,25 s y subir la cadera con aplicarPose(p, { altura: 0..0.03 }). Cara: k.cara({ cejas: -0.6, sonrisa: 0.2, ojos: 0.6 }).' };
};

// 8 · puntillas: ambos talones levantados, piernas casi rectas, brazos algo abiertos para el equilibrio
G['puntillas'] = () => {
  const p = base();
  p.piernaI = { adelante: 2, abre: 4, gira: 6 }; p.rodillaI = 4; p.tobilloI = { flex: -40, ladeo: 0 };
  p.piernaD = { adelante: 2, abre: 4, gira: 6 }; p.rodillaD = 4; p.tobilloD = { flex: -40, ladeo: 0 };
  p.tronco = { inclina: 3 }; p.cabeza = { inclina: 2 };
  p.brazoI = { adelante: 15, abre: 32, gira: 0 }; p.codoI = 45; p.brazoD = { adelante: 15, abre: 32, gira: 0 }; p.codoD = 45;
  p.manoI = 0.6; p.manoD = 0.6;
  return { p, desc: 'De puntillas (plano 4, tatami-helado): ambos talones levantados (tobillos extendidos 40°), piernas casi rectas, brazos abiertos 32° y codos a 45° para el equilibrio, tronco 3° adelante. La altura de cadera sube con el talón: usa aplicarPose(p, { suelo: true }) o ponerPose. Para caminar: alternar piernaI/piernaD adelante ±12° con rodilla 12° en la que avanza. Cara: k.cara({ cejas: 0.3, ojos: 0.6, sonrisa: 0.2 }).' };
};

const pedidos = process.argv.slice(2);
for (const n of Object.keys(G)) {
  if (pedidos.length && !pedidos.includes(n)) continue;
  const r = G[n]();
  if (n === 'sentado-pulgar') {
    k.aplicarPose(r.p, { suelo: false, altura: 0 });
    r.aplicar = { suelo: false, altura: +(0.06 - k.punto('cadera').y).toFixed(3) };
  }
  if (r.aplicar && r.aplicar.ancla === undefined) delete r.aplicar;
  emitir(n, r);
}
