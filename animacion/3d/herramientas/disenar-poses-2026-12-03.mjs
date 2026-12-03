#!/usr/bin/env node
// KARATE EMAKI · poses 2026-12-03: osu-puno-pecho, asentir, sensei-indica, age-uke-prep/-contacto/-final, kata-giro
// Uso: node animacion/3d/herramientas/disenar-poses-2026-12-03.mjs [nombre…]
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
  pose.medidas = { tobillo_I: q('tobilloI'), tobillo_D: q('tobilloD'), codo_I: q('codoI'), codo_D: q('codoD'), mano_I: q('manoI'), mano_D: q('manoD'), cabeza: q('cabeza'), altura_cadera_m: +k.punto('cadera').y.toFixed(3) };
  fs.writeFileSync(path.join(DIR, n + '.json'), JSON.stringify(pose, null, 1) + '\n');
  console.log(n, JSON.stringify(pose.medidas));
};
const pedidos = process.argv.slice(2), quiere = (n) => !pedidos.length || pedidos.includes(n);
const base0 = () => structuredClone({ cadera: {}, tronco: {}, cabeza: {}, ...NEUTRA });
// referencia de alturas
k.aplicarPose(base0(), {}); const REF = { pecho: k.punto('pecho').toArray(), hombroD: k.punto('hombroD').toArray(), hombroI: k.punto('hombroI').toArray(), cabeza: k.punto('cabeza').toArray(), nudo: k.punto('nudo').toArray() };
console.log('ref neutra', JSON.stringify(REF));
const Z = JSON.parse(fs.readFileSync(path.join(DIR, 'zenkutsu-dachi.json'), 'utf8'));
const baseZ = () => { const p = limpiar(Z); delete p.brazoI; delete p.brazoD; delete p.codoI; delete p.codoD; p.manoI = 0; p.manoD = 0; p.munecaI = {}; p.munecaD = {}; return p; };
k.aplicarPose(baseZ(), {}); const REFZ = { cabeza: k.punto('cabeza').toArray(), hombroI: k.punto('hombroI').toArray(), hombroD: k.punto('hombroD').toArray(), pecho: k.punto('pecho').toArray(), cadera: k.punto('cadera').toArray() };
console.log('ref zenkutsu', JSON.stringify(REFZ));

// 1 · osu-puno-pecho
if (quiere('osu-puno-pecho')) {
  const p = base0(); p.cabeza = { inclina: 14 }; p.tronco = { inclina: 2 }; p.manoD = 0; p.munecaD = { gira: 0 };
  const pc = REF.pecho;
  const e = brazo(p, 'D', [-0.21, pc[1] - 0.17, 0.1], [-0.045, pc[1] + 0.005, pc[2] + 0.075], { gira0: -60 });
  console.log('osu err', e);
  emitir('osu-puno-pecho', p, 'Osu (saludo de pie): de pie con los pies juntos y neutra de piernas; puño derecho cerrado contra el esternón (tocando el pecho, codo hacia abajo y algo abierto), brazo izquierdo relajado a lo largo del cuerpo con la mano abierta; cuello y cabeza inclinados ≈14° hacia delante (cabeceo). Mezclar con neutra para entrar y salir del gesto: mezclar(P.neutra, P["osu-puno-pecho"], f).');
}
// 2 · asentir
if (quiere('asentir')) {
  const p = base0(); p.cabeza = { inclina: 22 }; p.tronco = { inclina: 2 };
  emitir('asentir', p, 'Asentir: igual que neutra con cabeza y cuello inclinados ≈22° hacia delante (el rig tiene cuello: la inclinación se reparte a medias entre cuello y cabeza) y el tronco 2°. Gesto de «sí»: mezclar(P.neutra, P.asentir, f) con f = 0 → 1 → 0 (≈0,35 s por cabeceo); para un «sí» doble repetir dos veces.');
}
// 3 · sensei-indica
if (quiere('sensei-indica')) {
  const p = base0(); p.cabeza = { inclina: 6, giro: -4 }; p.tronco = { inclina: 3 };
  const hd = REF.hombroD;
  p.manoD = 1; p.munecaD = { flex: -10 };
  const e = brazo(p, 'D', [hd[0] - 0.05, hd[1] - 0.1, hd[2] + 0.28], [hd[0] - 0.05, hd[1] - 0.3, hd[2] + 0.7], { gira0: -80 });
  const m = leer('maestro-manos-atras');
  p.brazoI = m.brazoI; p.codoI = m.codoI; p.manoI = 0; if (m.munecaI) p.munecaI = m.munecaI;
  console.log('indica err', e);
  emitir('sensei-indica', p, 'El sensei indica: de pie, brazo derecho extendido al frente y ≈20° hacia abajo (señala algo en el suelo/tatami a ≈0,7 m delante), mano abierta con la palma hacia arriba, ligera inclinación de tronco y cabeza hacia lo señalado; brazo izquierdo atrás (mano cerrada a la espalda, como maestro-manos-atras). Pensada para un personaje con cinturón negro (k.cinturon("negro")). Entrar/salir con mezclar(P.neutra, P["sensei-indica"], f).');
}
// age-uke (zenkutsu hidari; bloquea el brazo izquierdo, el del pie delantero; hikite derecho)
const hikiteD = () => { const q = leer('zenkutsu-dachi'); return { brazoD: q.brazoD, codoD: q.codoD, munecaD: q.munecaD }; };
if (quiere('age-uke-prep')) {
  const p = baseZ(); const h = REFZ.cadera;
  // brazo derecho (el de atrás): delante y a medio recoger (mano a la altura del plexo, codo medio doblado)
  const pc = REFZ.pecho;
  brazo(p, 'D', [-0.2, pc[1] - 0.2, 0.15], [-0.07, pc[1] - 0.12, 0.42], { gira0: -40 });
  // antebrazo bloqueo: puño en la cadera contraria (derecha), antebrazo cruzando el vientre
  const e = brazo(p, 'I', [0.13, h[1] + 0.02, 0.2], [-0.15, h[1] - 0.04, 0.2], { gira0: -30, pesoCodo: 1 });
  p.munecaI = { gira: -20 };
  console.log('prep err', e);
  emitir('age-uke-prep', p, 'Age-uke, preparación (hidari zenkutsu-dachi, mismas piernas que zenkutsu-dachi): el antebrazo izquierdo (el del bloqueo) baja y cruza por delante del vientre con el puño cerca de la cadera derecha (contraria) y el codo delante de la cadera izquierda; el brazo derecho está delante del pecho con el puño a la altura del plexo, a medio recoger hacia hikite. Mezcla: age-uke-prep → age-uke-contacto → age-uke-final.');
}
if (quiere('age-uke-contacto')) {
  const p = baseZ(); const ca = REFZ.cabeza, pc = REFZ.pecho;
  const hk = hikiteD(); Object.assign(p, hk);
  // a medio camino: el puño cruza por delante de la cara (frente al ojo derecho), el codo delante del pecho
  const e = brazo(p, 'I', [0.16, pc[1] - 0.05, 0.3], [-0.04, ca[1] - 0.07, 0.34], { gira0: -30, pesoCodo: 1 });
  p.munecaI = { gira: -10 };
  console.log('contacto err', e);
  emitir('age-uke-contacto', p, 'Age-uke, a medio camino (hidari zenkutsu-dachi): el antebrazo izquierdo sube en diagonal por delante de la cara, el puño a la altura de los ojos y cruzando la línea media (hacia el lado derecho del cuerpo) a ≈0,33 m del frente, el codo más bajo, a la altura del pecho y por delante; hikite derecho a la cadera. Legible desde cámara cenital (el antebrazo se ve como una diagonal sobre el cuerpo). Sin ángulo escrito en pantalla.');
}
if (quiere('age-uke-final')) {
  const p = baseZ(); const ca = REFZ.cabeza;
  Object.assign(p, hikiteD());
  // antebrazo por encima y delante de la frente (≈ un puño = 0,1 m), en diagonal: el codo delante de la sien y el puño más alto y hacia fuera
  const e = brazo(p, 'I', [0.07, ca[1] + 0.1, 0.3], [0.2, ca[1] + 0.28, 0.27], { gira0: -30, pesoCodo: 1 });
  p.munecaI = { gira: -10 };
  console.log('final err', e);
  emitir('age-uke-final', p, 'Age-uke, final (hidari zenkutsu-dachi): antebrazo izquierdo por encima y delante de la frente (≈ un puño de separación), en diagonal (el codo más bajo y hacia el centro, el puño más alto y hacia el lado izquierdo), la cara interior de la muñeca mirando hacia fuera; hikite derecho con el puño en la cadera. Sin ángulos escritos en pantalla.');
}
// 7 · kata-giro
if (quiere('kata-giro')) {
  const ka = limpiar(leer('kamae')), ke = espejo(ka);
  const p = limpiar(mezclar(ka, ke, 0.5));
  p.cadera = { giro: 38 }; p.tronco = { giro: 12, inclina: 2 }; p.cabeza = { giro: -32, inclina: -2 }; p.piernasFijas = true;
  emitir('kata-giro', p, 'Giro genérico de kata, sin técnica concreta: piernas en transición (mezcla al 50 % de kamae y su espejo: pies a medio camino entre una guardia y la contraria, rodillas flexionadas), cadera girada 38° y tronco 12° más, cabeza girada hacia el otro lado (mira por encima del hombro, −32°), brazos en guardia (puños a la altura del pecho y la barbilla, de kamae). Lleva piernasFijas: los pies no siguen la cadera. Animar: mezclar(P.kamae, P["kata-giro"], f) y de ahí a espejo(P.kamae).');
}
