// Assets de «Carta a los Reyes de un karateka» (jefe de animación). Los tramos IMPORTAN de aquí (import * as C from './carta.js').
// Todo determinista: la imagen solo depende de los argumentos. Rojo #C8102E solo en sello, «NO», corazón.
import { crearEscenario, util as U } from '../../../../animacion/3d/escenario.js';
import { Karateka3D, cargarPoses, mezclar, espejo } from '../../../../animacion/3d/karateka3d.js';
import { overlay } from '../../../../animacion/3d/overlay2d.js';
import { crearObi, THREE } from '../../../../animacion/3d/obi3d.js';
export { U, mezclar, espejo, overlay, THREE, crearObi };
export const TINTA = '#1A1A1A', PAPEL = '#F4EFE6', ROJO = '#C8102E', MADERA = '#8A5A33', PAJA = '#C9A45C';
export const CINTURON = 'azul';                      // el mismo en TODO el reel
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const mat = (c, r = 0.8, extra = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, ...extra });
const malla = (g, m, p = [0, 0, 0], padre = null) => { const o = new THREE.Mesh(g, m); o.castShadow = true; o.receiveShadow = true; o.position.set(...p); if (padre) padre.add(o); return o; };
const caja3 = (w, h, d, m, p, padre) => malla(new THREE.BoxGeometry(w, h, d), m, p, padre);
const cil = (r1, r2, h, m, p, padre, n = 20) => malla(new THREE.CylinderGeometry(r1, r2, h, n), m, p, padre);

// ---------- escena ----------
export const POSES = ['osu-puno-pecho', 'encoge-hombros', 'brazos-arriba', 'recibir', 'atar-cinturon', 'asentir', 'sensei-indica', 'tropiezo-atras', 'pasar-objeto', 'rei', 'tapar-boca', 'mano-hara'];
// → { ctx, esc, P, k }: karateka cinturón AZUL de frente (rumbo 0), dōjō de madera.
export function iniciar({ rumbo = 0, escala = 0.5 } = {}) {
  const ctx = document.getElementById('c').getContext('2d');
  const esc = crearEscenario({ escala });
  if (esc.escena.fog) { esc.escena.fog.near = 40; esc.escena.fog.far = 120; }
  const P = cargarPoses(POSES);
  const k = new Karateka3D({ cinturon: CINTURON }); esc.escena.add(k.raiz); k.colocar(0, 0, rumbo); k.cara({});
  return { ctx, esc, P, k };
}
export const CAM = {
  medio:  { centro: [0.25, 1.55, 0], distancia: 6.0, azimut: 0, elevacion: 3, fov: 26 },   // carta arriba (y 262-760) + karateka de cintura para arriba
  cuerpo: { centro: [0, 1.15, 0], distancia: 7.4, azimut: 0, elevacion: 3, fov: 26 },      // cuerpo entero, cabeza bajo la tarjeta (y 290)
  cerca:  { centro: [0, 1.5, 0], distancia: 3.8, azimut: 0, elevacion: 2, fov: 26 },       // cara / bufanda
  tres4:  { centro: [0, 1.15, 0], distancia: 7.4, azimut: 25, elevacion: 5, fov: 26 },
};
export function camara(esc, a, b = a, f = 0) {
  const g = (n) => Array.isArray(a[n]) ? a[n].map((v, i) => U.lerp(v, b[n][i], f)) : U.lerp(a[n], b[n], f);
  esc.orbita({ centro: g('centro'), distancia: g('distancia'), azimut: g('azimut'), elevacion: g('elevacion'), fov: g('fov') });
}

// ---------- caja con lazo ----------
// poner({x,y,z,rotY,esc,abre 0..1}); y = altura del suelo de la caja. Lazo verde oscuro (nunca rojo).
export function crearCaja({ color = '#B8863B', lazo = '#2E6B4F', w = 0.5, h = 0.34, d = 0.5 } = {}) {
  const raiz = new THREE.Group(), cuerpo = new THREE.Group(), tapa = new THREE.Group(); raiz.add(cuerpo); raiz.add(tapa);
  const m = mat(color, 0.7), ml = mat(lazo, 0.55);
  caja3(w, h, d, m, [0, h / 2, 0], cuerpo);
  caja3(0.08, h + 0.004, d + 0.004, ml, [0, h / 2, 0], cuerpo);
  tapa.position.set(0, h, -d / 2);                   // bisagra en el borde trasero
  const t = new THREE.Group(); t.position.set(0, 0.03, d / 2); tapa.add(t);
  caja3(w + 0.04, 0.06, d + 0.04, m, [0, 0, 0], t);
  caja3(0.08, 0.064, d + 0.044, ml, [0, 0, 0], t);
  caja3(w + 0.044, 0.064, 0.08, ml, [0, 0, 0], t);
  const lazoG = new THREE.Group(); lazoG.position.set(0, 0.06, 0); t.add(lazoG);
  for (const s of [-1, 1]) { const o = malla(new THREE.TorusGeometry(0.07, 0.025, 8, 16), ml, [s * 0.07, 0.04, 0], lazoG); o.rotation.set(0, 0, 0); o.scale.set(1, 1.2, 1); o.rotation.z = s * 0.4; }
  malla(new THREE.SphereGeometry(0.035, 10, 8), ml, [0, 0.03, 0], lazoG);
  const c = { raiz, w, h, d,
    poner({ x = 0, y = 0, z = 0, rotY = 0, rotZ = 0, abre = 0, escala = 1 } = {}) {
      raiz.position.set(x, y, z); raiz.rotation.set(0, rotY * Math.PI / 180, rotZ * Math.PI / 180); raiz.scale.setScalar(escala);
      tapa.rotation.x = -abre * 1.9; return c;     // abre hacia atrás
    } };
  return c;
}

// ---------- calcetines de rayas (par) ----------
// poner({x,y,z,rotY,rotZ,escala,sube}) ; rayas verde y crema.
export function crearCalcetines({ a = '#3C7A5A', b = '#F2D9A0' } = {}) {
  const raiz = new THREE.Group(), ma = mat(a, 0.95), mb = mat(b, 0.95);
  const uno = () => {
    const g = new THREE.Group();
    for (let i = 0; i < 6; i++) cil(0.055, 0.052, 0.04, i % 2 ? mb : ma, [0, 0.22 - i * 0.04, 0], g);
    const talon = malla(new THREE.SphereGeometry(0.058, 14, 10), ma, [0, -0.01, 0], g);
    const pie = malla(new THREE.SphereGeometry(0.052, 14, 10), mb, [0, -0.02, 0.1], g); pie.scale.set(1, 0.9, 2.1);
    malla(new THREE.SphereGeometry(0.05, 12, 8), ma, [0, -0.015, 0.2], g).scale.set(1, 0.9, 0.9);
    return g;
  };
  const s1 = uno(), s2 = uno(); s1.position.set(-0.1, 0, 0); s2.position.set(0.1, 0, 0.03); s2.rotation.y = 0.15; raiz.add(s1, s2);
  const c = { raiz, poner({ x = 0, y = 0, z = 0, rotY = 0, rotZ = 0, escala = 1.5 } = {}) { raiz.position.set(x, y, z); raiz.rotation.set(0, rotY * Math.PI / 180, rotZ * Math.PI / 180); raiz.scale.setScalar(escala); return c; } };
  return c;
}

// ---------- bufanda larguísima ----------
// poner(largo 0..1, { desde:[x,y,z], k }): el extremo delantero sale de `desde` (la caja), sube en arco y se enrolla al cuello/cara del karateka
// (largo 0 = nada, 1 = enrollada hasta la nariz). El extremo de la caja queda fijo. Rayas azul/crema.
export function crearBufanda({ a = '#2F6B8F', b = '#F2D9A0', ancho = 0.17 } = {}) {
  const N = 220, geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array((N + 1) * 2 * 3), 3));
  geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array((N + 1) * 2 * 3), 3));
  const idx = []; for (let i = 0; i < N; i++) { const p = i * 2; idx.push(p, p + 1, p + 2, p + 1, p + 3, p + 2); } geo.setIndex(idx);
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(geo, m); mesh.castShadow = true; mesh.frustumCulled = false;
  const ca = new THREE.Color(a), cb = new THREE.Color(b);
  const raiz = new THREE.Group(); raiz.add(mesh);
  const PARTE1 = 0.4;
  // camino en s ∈ [0,1]: s<PARTE1 arco caja→cuello; después espiral alrededor de la cabeza (de la barbilla a la nariz)
  const camino = (s, o, c) => {
    if (s < PARTE1) { const u = s / PARTE1;
      const e = U.suave ? U.suave(u) : u;
      return V3(U.lerp(o[0], c.x, e) + 0.12 * Math.sin(u * 9) * (1 - u) , U.lerp(o[1], c.y - 0.34, e) + 0.55 * Math.sin(Math.PI * u), U.lerp(o[2], c.z + 0.17, e) + 0.06 * Math.sin(u * 14)); }
    const u = (s - PARTE1) / (1 - PARTE1), th = u * Math.PI * 2 * 2.4, r = U.lerp(0.2, 0.33, Math.min(1, u * 3)) + 0.012 * u;
    return V3(c.x + Math.sin(th) * r, c.y - 0.34 + u * 0.2, c.z + 0.02 + Math.cos(th) * r);
  };
  const b0 = { raiz, mesh,
    poner(largo, { desde = [0.6, 0.3, 0.5], k = null, centro = null } = {}) {
      const cc = centro ? V3(...centro) : k ? k.punto('cabeza').clone() : V3(0, 1.62, 0);
      const smax = U.clamp(largo, 0, 1); mesh.visible = smax > 0.002;
      const pos = geo.attributes.position, col = geo.attributes.color;
      const pts = []; for (let i = 0; i <= N; i++) pts.push(camino(smax * i / N, desde, cc));
      for (let i = 0; i <= N; i++) {
        const T = V3().subVectors(pts[Math.min(N, i + 1)], pts[Math.max(0, i - 1)]).normalize();
        const W = V3(0, 1, 0); W.addScaledVector(T, -W.dot(T)); if (W.lengthSq() < 1e-4) W.set(1, 0, 0); W.normalize().multiplyScalar(ancho / 2);
        const q = pts[i], cr = (Math.floor(i / 5) % 2) ? cb : ca;
        pos.setXYZ(i * 2, q.x + W.x, q.y + W.y, q.z + W.z); pos.setXYZ(i * 2 + 1, q.x - W.x, q.y - W.y, q.z - W.z);
        col.setXYZ(i * 2, cr.r, cr.g, cr.b); col.setXYZ(i * 2 + 1, cr.r, cr.g, cr.b);
      }
      pos.needsUpdate = true; col.needsUpdate = true; geo.computeVertexNormals(); return b0;
    } };
  return b0;
}

// ---------- libro «FÍSICA II» con parábola en la portada ----------
// poner({x,y,z,rotY,rotX,escala}) ; tumbado: cara superior = portada.
export function crearLibro({ titulo = 'FÍSICA II' } = {}) {
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 680; const g = cv.getContext('2d');
  g.fillStyle = '#233B5C'; g.fillRect(0, 0, 512, 680); g.strokeStyle = '#F4EFE6'; g.lineWidth = 8; g.strokeRect(24, 24, 464, 632);
  g.fillStyle = '#F4EFE6'; g.font = '900 84px Arial, Helvetica, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(titulo.split(' ')[0], 256, 150); g.fillText(titulo.split(' ').slice(1).join(' '), 256, 250);
  g.lineWidth = 8; g.beginPath(); for (let i = 0; i <= 40; i++) { const x = 90 + i * 8.2, u = (i - 20) / 20, y = 560 - 190 * (1 - u * u); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
  g.beginPath(); g.moveTo(80, 575); g.lineTo(440, 575); g.stroke();
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const W = 0.42, H = 0.14, D = 0.56, paginas = mat('#EFE6CF', 0.9), cubierta = mat('#233B5C', 0.7);
  const raiz = new THREE.Group();
  const l = malla(new THREE.BoxGeometry(W, H, D), [paginas, cubierta, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 }), cubierta, paginas, paginas], [0, H / 2, 0], raiz);
  const o = { raiz, W, H, D, poner({ x = 0, y = 0, z = 0, rotY = 0, rotX = 0, escala = 1 } = {}) { raiz.position.set(x, y, z); raiz.rotation.set(rotX * Math.PI / 180, rotY * Math.PI / 180, 0); raiz.scale.setScalar(escala); return o; } };
  return o;
}

// ---------- karategi blanco en escaparate (maniquí en peana, gira) ----------
// poner({x,y,z,rotY,escala}) ; el gi gira sobre su eje con rotY (grados).
export function crearGi({ color = '#FBF8F0' } = {}) {
  const raiz = new THREE.Group(), m = mat(color, 0.9), sombra = mat('#E4DCCB', 0.9), madera = mat(MADERA, 0.7);
  cil(0.28, 0.3, 0.05, madera, [0, 0.025, 0], raiz, 28); cil(0.018, 0.018, 1.15, madera, [0, 0.6, 0], raiz, 10);
  const gi = new THREE.Group(); raiz.add(gi);
  caja3(0.46, 0.5, 0.2, m, [0, 1.15, 0], gi);
  for (const s of [-1, 1]) {
    const man = cil(0.075, 0.065, 0.42, m, [s * 0.4, 1.28, 0], gi); man.rotation.z = Math.PI / 2 + s * 0.15;
    const pier = cil(0.1, 0.085, 0.62, m, [s * 0.1, 0.62, 0], gi, 16);
    caja3(0.04, 0.5, 0.012, sombra, [s * 0.1, 1.15, 0.103], gi).rotation.z = -s * 0.5;
  }
  caja3(0.46, 0.04, 0.215, sombra, [0, 0.9, 0], gi);
  const o = { raiz, gi, poner({ x = 0, y = 0, z = 0, rotY = 0, escala = 1 } = {}) { raiz.position.set(x, y, z); gi.rotation.y = rotY * Math.PI / 180; raiz.scale.setScalar(escala); return o; } };
  return o;
}

// ---------- lavadora con ojos de «lo sé» ----------
// poner({x,y,z,rotY,escala}) ; cara(p): 0 ojos abiertos … 1 medio cerrados (párpado a media altura) ; mirada [-1..1].
export function crearLavadora() {
  const raiz = new THREE.Group(), m = mat('#C9D3D9', 0.5), oscuro = mat('#2C3A44', 0.3), blanco = mat('#FFFFFF', 0.4), negro = mat('#111111', 0.4);
  caja3(0.7, 0.9, 0.62, m, [0, 0.45, 0], raiz);
  const aro = malla(new THREE.TorusGeometry(0.24, 0.04, 10, 28), mat('#9AA7AF', 0.4), [0, 0.46, 0.315], raiz);
  const cristal = cil(0.24, 0.24, 0.02, oscuro, [0, 0.46, 0.318], raiz, 28); cristal.rotation.x = Math.PI / 2;
  const ojos = [];
  for (const s of [-1, 1]) {
    const e = new THREE.Group(); e.position.set(s * 0.09, 0.5, 0.335); raiz.add(e);
    const b = malla(new THREE.SphereGeometry(0.065, 14, 10), blanco, [0, 0, 0], e); b.scale.set(1, 1, 0.3);
    const pu = malla(new THREE.SphereGeometry(0.03, 10, 8), negro, [0, 0, 0.012], e); pu.scale.set(1, 1, 0.5);
    const lid = caja3(0.15, 0.07, 0.03, oscuro, [0, 0.07, 0.02], e);
    ojos.push({ e, pu, lid });
  }
  const o = { raiz, poner({ x = 0, y = 0, z = 0, rotY = 0, escala = 1 } = {}) { raiz.position.set(x, y, z); raiz.rotation.y = rotY * Math.PI / 180; raiz.scale.setScalar(escala); return o; },
    cara(p = 0, mirada = 0) { for (const { pu, lid } of ojos) { lid.position.y = U.lerp(0.075, 0.015, p); lid.scale.y = U.lerp(1, 1.05, p); pu.position.x = mirada * 0.025; } return o; } };
  return o;
}

// ---------- makiwara (solo objeto quieto: poste acolchado de paja) ----------
export function crearMakiwara({ escala = 1 } = {}) {
  const raiz = new THREE.Group(), madera = mat(MADERA, 0.7), paja = mat(PAJA, 1), cuerda = mat('#7A5A2A', 0.9);
  caja3(0.5, 0.08, 0.4, madera, [0, 0.04, 0], raiz);
  caja3(0.12, 1.3, 0.08, madera, [0, 0.72, 0], raiz);
  const pad = caja3(0.16, 0.42, 0.07, paja, [0, 1.1, 0.07], raiz);
  for (let i = 0; i < 6; i++) caja3(0.17, 0.016, 0.075, cuerda, [0, 0.93 + i * 0.07, 0.07], raiz);
  raiz.scale.setScalar(escala);
  const o = { raiz, poner({ x = 0, y = 0, z = 0, rotY = 0 } = {}) { raiz.position.set(x, y, z); raiz.rotation.y = rotY * Math.PI / 180; return o; } };
  return o;
}

// ---------- sensei (3D de la biblioteca: cinturón negro, mismo diseño, rumbo libre) ----------
export function crearSensei(esc) { const s = new Karateka3D({ cinturon: 'negro' }); esc.escena.add(s.raiz); s.cara({ sonrisa: 0.25 }); return s; }
// asentir lento: mezcla neutra → asentir con periodo T s (determinista)
export function asentir(P, t, T = 1.6) { return mezclar(P.neutra, P.asentir || P.neutra, 0.5 - 0.5 * Math.cos(2 * Math.PI * t / T)); }

// ---------- obi gastado (el de siempre) ----------
// const o = crearObiGastado(k, esc); o.poner(p, { sube, rotY }) → p: 1 en la caja/suelo … 0 anudado en la cintura (ver obi3d.js); sube = metros que flota.
// Color azul apagado + hilos sueltos (tablas fijas, sin azar).
const HILOS = [[-0.9, 0.05, 0.9], [-0.5, -0.03, 0.6], [0.2, 0.06, 1.1], [0.6, -0.04, 0.7], [1.0, 0.02, 1.0], [-0.1, -0.06, 0.8]];
export function crearObiGastado(k, esc, { color = '#5F7596' } = {}) {
  const obi = crearObi(k, { color }); esc.escena.add(obi.raiz);
  const hil = new THREE.Group(), mh = mat('#EDE3C8', 1);
  for (const [a, dy, l] of HILOS) { const h = caja3(0.004, 0.004, 0.06 * l, mh, [Math.sin(a) * 0.17, 0.05 + dy * 0.2, Math.cos(a) * 0.15 + 0.05], hil); h.rotation.set(0.4 * dy * 10, a * 0.7, 0.3); }
  const o = { obi, hilos: hil, poner(p, { sube = 0, rotY = 0, t = null } = {}) { obi.poner(p, t === null ? {} : { t }); obi.raiz.position.y = sube; obi.raiz.rotation.y = rotY * Math.PI / 180; return o; } };
  return o;
}

// ---------- 2D: pergamino con la lista, sello, «NO», corazón, cartelitos ----------
const FUENTE = '900 {s}px "Arial Black", Arial, Helvetica, sans-serif';
const fnt = (s, w = 900) => `${w} ${s}px Arial, Helvetica, sans-serif`;
export const LISTA = ['Querido Rey Mago:', 'Un makiwara', 'Un gi que no encoja', 'Un sensei que diga «ya está»'];

// Sello rojo (círculo, aros blancos y visto). p 0→1: estampa con golpe (cae grande y se asienta). Devuelve nada.
export function sello(ctx, x, y, r = 56, p = 1) {
  if (p <= 0) return; const e = U.easeOut(U.clamp(p * 1.4)), esc = U.lerp(1.9, 1, e), a = U.clamp(p * 3);
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.12); ctx.scale(esc, esc); ctx.globalAlpha = a;
  ctx.fillStyle = ROJO; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
  ctx.strokeStyle = PAPEL; ctx.lineWidth = r * 0.1; ctx.beginPath(); ctx.arc(0, 0, r * 0.8, 0, 7); ctx.stroke();
  ctx.lineWidth = r * 0.16; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-r * 0.36, 0); ctx.lineTo(-r * 0.08, r * 0.28); ctx.lineTo(r * 0.38, -r * 0.3); ctx.stroke();
  ctx.restore();
  if (p > 0.55 && p < 0.85) { ctx.save(); ctx.globalAlpha = 0.5 * (1 - (p - 0.55) / 0.3); ctx.strokeStyle = TINTA; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, y, r * (1.1 + (p - 0.55) * 3), 0, 7); ctx.stroke(); ctx.restore(); }  // onda del golpe seco
}
// «NO» torcido en rojo sobre el sello. p 0→1.
export function tacha(ctx, x, y, p = 1, size = 110) {
  if (p <= 0) return; const e = U.easeBack ? U.easeBack(U.clamp(p)) : U.easeOut(U.clamp(p));
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.16); ctx.scale(e, e); ctx.globalAlpha = U.clamp(p * 4);
  ctx.font = fnt(size, 900); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 14; ctx.strokeStyle = PAPEL; ctx.strokeText('NO', 0, 0); ctx.fillStyle = ROJO; ctx.fillText('NO', 0, 0); ctx.restore();
}
// Sello en forma de corazón (final). p 0→1.
export function selloCorazon(ctx, x, y, r = 70, p = 1) {
  if (p <= 0) return; const e = U.easeOut(U.clamp(p * 1.4)), s = U.lerp(1.8, 1, e);
  ctx.save(); ctx.translate(x, y); ctx.scale(s * r / 50, s * r / 50); ctx.globalAlpha = U.clamp(p * 3); ctx.fillStyle = ROJO;
  ctx.beginPath(); ctx.moveTo(0, 42); ctx.bezierCurveTo(-70, -5, -42, -55, 0, -22); ctx.bezierCurveTo(42, -55, 70, -5, 0, 42); ctx.fill(); ctx.restore();
}
// Rodillo de madera (horizontal).
function rodillo(ctx, x, y, w) { const g = ctx.createLinearGradient(0, y - 22, 0, y + 22); g.addColorStop(0, '#B07C4A'); g.addColorStop(0.5, '#8A5A33'); g.addColorStop(1, '#5E3B1F');
  ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(x - 26, y - 22, w + 52, 44, 22); ctx.fill(); }
// Pergamino emaki vertical con la lista. o: { x=70,y=262,w=940,h=470, abre 0..1 (desenrollado; 0 = enrollado), foco (0 = primera línea arriba, 1 = baja una),
//  escribe: [p0,p1,p2,p3] (0..1 cada línea), sellos: [null,p1,p2,p3], tachas: [null,p,...], caida: px (desplazamiento vertical), lineas }
export function carta(ctx, o = {}) {
  const { x = 70, y = 262, w = 940, h = 380, abre = 1, foco = 0, escribe = [1, 1, 1, 1], sellos = [], tachas = [], caida = 0, lineas = LISTA, size = 52, lineH = 100 } = o;
  const H = U.lerp(0, h, U.easeOut(abre)), y0 = y + caida;
  if (H > 2) {
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10; ctx.fillStyle = PAPEL; ctx.fillRect(x, y0, w, H); ctx.restore();
    ctx.strokeStyle = 'rgba(138,90,51,0.35)'; ctx.lineWidth = 3; ctx.strokeRect(x, y0, w, H);
    ctx.save(); ctx.beginPath(); ctx.rect(x, y0, w, H); ctx.clip();
    lineas.forEach((txt, i) => {
      const ly = y0 + 84 + (i - foco) * lineH, p = escribe[i] ?? 1; if (p <= 0 || ly < y0 - 60 || ly > y0 + H + 60) return;
      ctx.font = fnt(size, i === 0 ? 700 : 900); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = TINTA;
      const n = Math.ceil(txt.length * U.clamp(p)); const parte = txt.slice(0, n), tx = x + 56 + (i ? 48 : 0);
      ctx.fillText(parte, tx, ly);
      if (i) { ctx.fillStyle = 'rgba(26,26,26,0.5)'; ctx.fillText('•', x + 56, ly); }
      if (sellos[i]) sello(ctx, x + w - 90, ly - 4, 50, sellos[i]);
      if (tachas[i]) { ctx.save(); ctx.strokeStyle = TINTA; ctx.globalAlpha = 0.0; ctx.restore(); tacha(ctx, x + w - 170, ly + 10, tachas[i], 96); }
    });
    ctx.restore();
  }
  rodillo(ctx, x, y0, w); if (H > 2) rodillo(ctx, x, y0 + H, w); else rodillo(ctx, x, y0 + 4, w);
}
// Cartel pequeño tipo etiqueta (≥ 48 px): «makiwara = poste de golpeo». p 0→1 fundido.
export function cartel(ctx, txt, { x = 540, y = 800, size = 48, p = 1 } = {}) {
  if (p <= 0) return; ctx.save(); ctx.globalAlpha = U.clamp(p * 3); ctx.font = fnt(size, 800); const w = ctx.measureText(txt).width + 64, h = size + 40;
  ctx.fillStyle = PAPEL; ctx.shadowColor = 'rgba(0,0,0,0.25)'; ctx.shadowBlur = 14; ctx.beginPath(); ctx.roundRect(x - w / 2, y - h / 2, w, h, 22); ctx.fill(); ctx.shadowBlur = 0;
  ctx.strokeStyle = TINTA; ctx.lineWidth = 4; ctx.stroke(); ctx.fillStyle = TINTA; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, x, y + 2); ctx.restore();
}
// Bocadillo: «ya está». (x,y) centro; cola hacia (cx,cy).
export function bocadillo(ctx, txt, { x = 540, y = 700, cx = 700, cy = 900, size = 64, p = 1 } = {}) {
  if (p <= 0) return; const e = U.easeBack ? U.easeBack(U.clamp(p)) : U.easeOut(U.clamp(p)); ctx.save(); ctx.translate(x, y); ctx.scale(e, e); ctx.font = fnt(size, 900);
  const w = ctx.measureText(txt).width + 80, h = size + 60;
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = TINTA; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 40); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-20, h / 2 - 3); ctx.lineTo(cx - x, cy - y); ctx.lineTo(30, h / 2 - 3); ctx.closePath(); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-18, h / 2 - 8, 46, 10);
  ctx.fillStyle = TINTA; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 3); ctx.restore();
}
// Tarjeta de texto sobre el 3D (overlay.tarjeta, 84 px, y=290 ya está en zona segura). líneas: array.
export function tarjeta(ctx, t, lineas, o = {}) { overlay.tarjeta(ctx, t, { lineas, t0: -0.01, t1: 99, size: 84, y: 290, ...o }); }
// Tarjeta de cierre sobre papel: panel #F4EFE6 con borde de tinta, estática (≥ 1,5 s). p 0→1 entrada.
export function tarjetaCierre(ctx, lineas = ['Mándaselo al que', 'regala calcetines'], { y = 1010, p = 1, size = 84 } = {}) {
  if (p <= 0) return; const e = U.easeOut(U.clamp(p)); ctx.save(); ctx.globalAlpha = e; const h = lineas.length * (size + 22) + 90, yy = y + (1 - e) * 60;
  ctx.shadowColor = 'rgba(0,0,0,0.3)'; ctx.shadowBlur = 24; ctx.fillStyle = PAPEL; ctx.beginPath(); ctx.roundRect(70, yy - h / 2, 940, h, 36); ctx.fill(); ctx.shadowBlur = 0;
  ctx.strokeStyle = TINTA; ctx.lineWidth = 6; ctx.stroke(); ctx.fillStyle = TINTA; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = fnt(size, 900);
  lineas.forEach((l, i) => ctx.fillText(l, 540, yy - h / 2 + 62 + size / 2 + i * (size + 22))); ctx.restore();
}
// Rótulo breve con traducción: «Obi» + «el cinturón» (50 px la traducción). p 0→1.
export function rotuloObi(ctx, { y = 330, p = 1 } = {}) {
  if (p <= 0) return; ctx.save(); ctx.globalAlpha = U.clamp(p * 3); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  for (const [txt, yy, s] of [['Obi', y, 120], ['el cinturón', y + 100, 64]]) { ctx.font = fnt(s, 900); ctx.lineWidth = 16; ctx.strokeStyle = PAPEL; ctx.strokeText(txt, 540, yy); ctx.fillStyle = TINTA; ctx.fillText(txt, 540, yy); }
  ctx.restore();
}
