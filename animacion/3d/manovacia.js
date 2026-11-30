// KARATE EMAKI · biblioteca de la pieza «Mano vacía» (2026-11-18-mano-vacia): 唐手 → 空手.
// Determinista (sin Math.random ni Date). Personas reales: SIEMPRE siluetas, sin rostro.
// Reutiliza: historia2d (kanji a trazos, ROJO/TINTA/PAPEL, fbm, hash), judo3d (crearJudoka para la silueta con hakama),
// karateka3d (Karateka3D, poses seiza / brazos-arriba, mezclar).
//
// ── 2D (sobre cualquier ctx 1080×1920) ─────────────────────────────────────────────────────────────
//  tintaKanji(ctx, x, y, size, prog, { de:'唐', a:'空', colorDe:ROJO, colorA:ROJO, mancha:TINTA })
//     PLANO ESTRELLA. prog 0–0,1 唐 entero · 0,1–0,45 se emborrona (tinta mojada, goteos) · 0,4–1 el pincel escribe 空 a trazos
//     sobre la mancha (que queda tenue). Con prog=1 solo queda 空 (la tarjeta «空 = vacío» entra con prog ≥ 0,98).
//  reloj(ctx, t, x, y, size, { p:1, color:ROJO })      sello-reloj rojo con «?» al centro; las agujas giran sin parar con t (plano 9)
//  selloInterrogante(ctx, x, y, size, p, { rotar })    sello rojo «?» que se estampa con rebote
//  interrogaciones(ctx, t, rect:[x,y,w,h], { n:7, size:110, color:ROJO })  ¿? rojos que flotan (Okinawa)
//  pantallaPartida(ctx, t, { p, arriba:(c,r)=>…, abajo:(c,r)=>…, rotuloA:'Tokio', rotuloB:'Okinawa', kanjiA:'空手', y:960 })
//     Pantalla partida 2D (NO sale de rollo2d ni de overlay: rollo solo apila viñetas, overlay solo da texto). p 0→1 abre la
//     división desde el centro; cada mitad recibe un callback para pintar tu 3D (clip ya aplicado, r = [x,y,w,h]).
//     Arriba: kanjiA firme en tinta; abajo: interrogaciones rojas. Devuelve { arriba:[...], abajo:[...] } con los rects.
// ── 3D (se añaden con esc.escena.add(obj.raiz); todos tienen .colocar(x,z,rumbo)) ─────────────────
//  crearLibro({ texto:'唐手', color:ROJO, tapa:'#E9DFC9', prog:1 })  libro cerrado/abierto
//     .abrir(f) 0 cerrado → 1 abierto · .escribir(prog) kanji de la cubierta a trazos · .colocar(x,z,rumbo)
//     .entre(A, B, { rumbo:0, sube:0.02 })  lo sostiene entre dos puntos (k.punto('manoI'), k.punto('manoD')), cubierta mirando a `rumbo`
//     (0 = hacia +Z, cámara). Pose que funciona con silueta: P.recibir. .poner(x,y,z,rumbo) lo deja suelto.
//  crearFunakoshi() / crearHanashiro()   siluetas Karateka3D. Funakoshi: alto, hakama, #1A1A1A. Hanashiro: más bajo y ancho,
//     gi sin hakama, #3A3340, con casquete. Se usan como cualquier Karateka3D: k.colocar(x,z,rumbo).aplicarPose(P.yoi); esc.escena.add(k.raiz)
//  crearMesaNueve(esc, { periodico:true })  mesa larga baja, 9 siluetas en seiza (5 al fondo, 4 delante de espaldas) + periódico plegado
//     .pose(P, { t, alzan:[i…], f:0..1 })  seiza con respiración; los índices de `alzan` levantan la mano (f = cuánto)
//     .mirarse(P, t) algunos giran la cabeza · .miembros (Karateka3D[9]) · .periodico (Group)
//  crearEdificioNaha({ rotulo:'Naha' })   fachada con rótulo, tejado bajo y ventana. .ventana(f) 0 cerrada → 1 abierta (se corren los postigos)
import * as THREE from './lib/three.module.min.js';
import { Karateka3D, mezclar } from './karateka3d.js';
import { crearJudoka } from './judo3d.js';
import { kanji, ROJO, TINTA, PAPEL, CENIZA, hash, fbm } from './historia2d.js';

export { THREE };
const D2R = Math.PI / 180;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const SANS = () => (window.EMAKI && window.EMAKI.marca ? window.EMAKI.marca.fuente.titulo : 'Inter, "Noto Sans CJK JP", sans-serif');

// ============================ 2D ============================
export function tintaKanji(ctx, x, y, size, prog, o = {}) {
  o = Object.assign({ de: '唐', a: '空', colorDe: ROJO, colorA: ROJO, mancha: TINTA }, o);
  const q = sstep(0.1, 0.45, prog), esc = sstep(0.4, 1, prog), mx = sstep(0.38, 0.5, prog);
  ctx.save();
  // mancha de tinta mojada: manchones con borde irregular + goteos
  if (q > 0) {
    const alfa = 0.6 * (1 - 0.7 * esc);
    ctx.save(); ctx.filter = `blur(${Math.round(size * 0.03)}px)`; ctx.fillStyle = o.mancha;
    for (let i = 0; i < 16; i++) {
      const ang = hash(i, 1) * 6.283, d = Math.sqrt(hash(i, 2)) * size * 0.4 * q, r = (0.1 + hash(i, 3) * 0.2) * size * q;
      ctx.globalAlpha = alfa * (0.55 + 0.45 * hash(i, 4));
      ctx.beginPath();
      const px = x + Math.cos(ang) * d, py = y + Math.sin(ang) * d * 0.9;
      for (let k = 0; k <= 20; k++) { const a = k / 20 * 6.283, rr = r * (0.7 + 0.6 * fbm(i * 3.1 + Math.cos(a) * 1.3, Math.sin(a) * 1.3 + i)); k ? ctx.lineTo(px + Math.cos(a) * rr, py + Math.sin(a) * rr) : ctx.moveTo(px + Math.cos(a) * rr, py + Math.sin(a) * rr); }
      ctx.fill();
    }
    for (let i = 0; i < 5; i++) {   // goteos
      const gx = x + (hash(i, 7) - 0.5) * size * 0.8, largo = size * (0.15 + 0.3 * hash(i, 8)) * sstep(0.1 + i * 0.03, 0.55, prog);
      ctx.globalAlpha = alfa; ctx.fillRect(gx - size * 0.012, y + size * 0.15, size * 0.024, largo);
      ctx.beginPath(); ctx.arc(gx, y + size * 0.15 + largo, size * 0.022, 0, 6.283); ctx.fill();
    }
    ctx.restore();
  }
  // 唐 se disuelve
  if (mx < 1) {
    ctx.save(); ctx.filter = q > 0 ? `blur(${(q * size * 0.05).toFixed(1)}px)` : 'none';
    kanji(ctx, o.de, x, y, size, { prog: 1, color: o.colorDe, alpha: 1 - mx });
    ctx.restore();
  }
  if (esc > 0) kanji(ctx, o.a, x, y, size, { prog: esc, color: o.colorA });
  ctx.restore();
}

export function selloInterrogante(ctx, x, y, size, p = 1, o = {}) {
  if (p <= 0) return;
  const q = clamp(p), s = q < 1 ? 1 + 0.35 * Math.pow(1 - q, 2) * Math.cos(q * 9) : 1, color = o.color || ROJO;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rotar ?? -0.1); ctx.scale(s, s); ctx.globalAlpha = Math.min(1, q * 5);
  ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(-size / 2, -size / 2, size, size, size * 0.1); ctx.fill();
  ctx.strokeStyle = PAPEL; ctx.lineWidth = Math.max(3, size * 0.035); ctx.beginPath(); ctx.roundRect(-size * 0.42, -size * 0.42, size * 0.84, size * 0.84, size * 0.06); ctx.stroke();
  ctx.fillStyle = PAPEL; ctx.font = `900 ${size * 0.72}px ${SANS()}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('?', 0, size * 0.04);
  ctx.restore();
}

export function reloj(ctx, t, x, y, size, o = {}) {
  const p = o.p == null ? 1 : o.p, color = o.color || ROJO, R = size / 2;
  if (p <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.globalAlpha *= clamp(p * 4); const e = 0.85 + 0.15 * sstep(0, 1, p); ctx.scale(e, e);
  ctx.fillStyle = PAPEL; ctx.beginPath(); ctx.arc(0, 0, R, 0, 6.283); ctx.fill();
  ctx.strokeStyle = color; ctx.lineWidth = size * 0.06; ctx.stroke();
  ctx.lineWidth = size * 0.02; ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; ctx.beginPath(); ctx.moveTo(Math.sin(a) * R * 0.8, -Math.cos(a) * R * 0.8); ctx.lineTo(Math.sin(a) * R * 0.9, -Math.cos(a) * R * 0.9); ctx.stroke(); }
  ctx.fillStyle = color; ctx.font = `900 ${size * 0.42}px ${SANS()}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.globalAlpha *= 0.28; ctx.fillText('?', 0, size * 0.03); ctx.globalAlpha = 1;
  ctx.strokeStyle = color; ctx.lineWidth = size * 0.05;
  const am = t * 6.283 / 2.5, ah = am / 12;   // un minuto cada 2,5 s: «gira sin parar»
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(am) * R * 0.72, -Math.cos(am) * R * 0.72); ctx.stroke();
  ctx.lineWidth = size * 0.07; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(ah) * R * 0.45, -Math.cos(ah) * R * 0.45); ctx.stroke();
  ctx.fillStyle = color; ctx.beginPath(); ctx.arc(0, 0, size * 0.05, 0, 6.283); ctx.fill();
  ctx.restore();
}

export function interrogaciones(ctx, t, rect, o = {}) {
  o = Object.assign({ n: 7, size: 110, color: ROJO }, o); const [rx, ry, rw, rh] = rect;
  ctx.save(); ctx.fillStyle = o.color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  for (let i = 0; i < o.n; i++) {
    const s = o.size * (0.7 + 0.6 * hash(i, 5)), cx = rx + rw * (0.1 + 0.8 * hash(i, 1)) + Math.sin(t * 1.1 + i * 2) * 14;
    const cy = ry + rh * (0.15 + 0.7 * ((hash(i, 2) + t * 0.05 * (0.5 + hash(i, 3))) % 1)), a = Math.sin(((cy - ry) / rh) * Math.PI);
    ctx.globalAlpha = clamp(a * 1.6) * 0.9; ctx.font = `900 ${s}px ${SANS()}`;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate((hash(i, 4) - 0.5) * 0.5 + Math.sin(t * 1.5 + i) * 0.08); ctx.fillText('?', 0, 0); ctx.restore();
  }
  ctx.restore();
}

export function pantallaPartida(ctx, t, o = {}) {
  o = Object.assign({ p: 1, y: 960, rotuloA: 'Tokio', rotuloB: 'Okinawa', kanjiA: '空手', arriba: null, abajo: null }, o);
  const e = sstep(0, 1, o.p), W = 1080, H = 1920, y = o.y, mitad = (1 - e) * 0;   // p abre desde el centro
  const rA = [0, y - (y) * e, W, y * e], rB = [0, y, W, (H - y) * e];
  const mitadDe = (r, fn, fondo, dir) => {
    if (r[3] < 2) return;
    ctx.save(); ctx.beginPath(); ctx.rect(...r); ctx.clip(); ctx.fillStyle = fondo; ctx.fillRect(...r); if (fn) fn(ctx, r); ctx.restore();
  };
  mitadDe(rA, o.arriba, PAPEL); mitadDe(rB, o.abajo, '#E9E1D2');
  // contenido por defecto
  if (e > 0.6) {
    const k = sstep(0.6, 1, e);
    ctx.save(); ctx.globalAlpha = k;
    ctx.beginPath(); ctx.rect(...rA); ctx.clip();
    kanji(ctx, o.kanjiA, 540, y - 400, 320, { color: TINTA, prog: 1 });
    ctx.restore();
    ctx.save(); ctx.globalAlpha = k; ctx.beginPath(); ctx.rect(...rB); ctx.clip();
    interrogaciones(ctx, t, [60, y + 40, 960, 760], { n: 7 });
    ctx.restore();
    // rótulos
    ctx.save(); ctx.globalAlpha = k; ctx.font = `900 84px ${SANS()}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round'; ctx.lineWidth = 14; ctx.strokeStyle = PAPEL; ctx.fillStyle = TINTA;
    ctx.strokeText(o.rotuloA, 540, y - 90); ctx.fillText(o.rotuloA, 540, y - 90);
    ctx.strokeText(o.rotuloB, 540, y + 90); ctx.fillText(o.rotuloB, 540, y + 90);
    ctx.restore();
  }
  // trazo de pincel en la división
  ctx.save(); ctx.fillStyle = TINTA; const L = W * e;
  ctx.beginPath(); ctx.moveTo(540 - L / 2, y - 7);
  for (let i = 0; i <= 24; i++) ctx.lineTo(540 - L / 2 + L * i / 24, y - 6 - 5 * fbm(i * 0.5, 3));
  for (let i = 24; i >= 0; i--) ctx.lineTo(540 - L / 2 + L * i / 24, y + 6 + 5 * fbm(i * 0.5, 9));
  ctx.closePath(); ctx.fill(); ctx.restore();
  return { arriba: rA, abajo: rB };
}

// ============================ 3D ============================
const mat = (c, r = 0.85) => new THREE.MeshStandardMaterial({ color: c, roughness: r, side: THREE.DoubleSide });
const caja = (w, h, d, m, x = 0, y = 0, z = 0, cast = true) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); q.position.set(x, y, z); q.castShadow = cast; q.receiveShadow = true; return q; };
const base = (obj, raiz) => { obj.colocar = (x = 0, z = 0, rumbo = 0) => { raiz.position.set(x, raiz.position.y, z); raiz.rotation.y = rumbo * D2R; return obj; }; return obj; };

export function crearLibro(o = {}) {
  o = Object.assign({ texto: '唐手', color: ROJO, tapa: '#E9DFC9', prog: 1, ancho: 0.3, alto: 0.42, grueso: 0.035 }, o);
  const W = o.ancho, Hh = o.alto, G = o.grueso, raiz = new THREE.Group(), tapaGrp = new THREE.Group();
  // textura de la cubierta (kanji vertical a trazos) y de las páginas
  const cv = lienzo(384, 540), cx = cv.getContext('2d'), tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
  const pg = lienzo(384, 540), px = pg.getContext('2d'), texP = new THREE.CanvasTexture(pg); texP.colorSpace = THREE.SRGBColorSpace;
  px.fillStyle = '#F7F1E4'; px.fillRect(0, 0, 384, 540); px.fillStyle = '#B9B2A6';
  for (let c = 0; c < 4; c++) for (let r = 0; r < 18; r++) { const l = 30 + hash(c * 31 + r, 9) * 20; px.fillRect(300 - c * 85, 50 + r * 25, 14, l * 0.6 + 4); }
  texP.needsUpdate = true;
  const pintar = (prog) => {
    cx.fillStyle = o.tapa; cx.fillRect(0, 0, 384, 540);
    cx.strokeStyle = TINTA; cx.lineWidth = 8; cx.strokeRect(22, 22, 340, 496);
    cx.fillStyle = '#F4EFE6'; cx.fillRect(96, 70, 192, 400);
    kanji(cx, o.texto, 192, 270, 150, { color: o.color, vertical: true, prog, separacion: 160 });
    tex.needsUpdate = true;
  };
  pintar(o.prog);
  const mTapa = [mat('#6B5640'), mat('#6B5640'), mat('#6B5640'), mat('#6B5640'), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 }), new THREE.MeshStandardMaterial({ color: '#CFC6B2', roughness: 0.9 })];
  const placa = caja(W, Hh, 0.008, mTapa, W / 2, 0, 0); tapaGrp.add(placa);
  tapaGrp.position.set(-W / 2, 0, G / 2);          // bisagra en el lomo (borde izquierdo), cara frontal
  const bloque = caja(W - 0.01, Hh - 0.01, G - 0.01, [mat('#EDE5D2'), mat('#EDE5D2'), mat('#EDE5D2'), mat('#EDE5D2'), new THREE.MeshStandardMaterial({ map: texP }), mat('#6B5640')], 0, 0, 0);
  const trasera = caja(W, Hh, 0.008, mat('#6B5640'), 0, 0, -G / 2);
  raiz.add(bloque, trasera, tapaGrp);
  const L = { raiz, tex, pintar };
  L.abrir = (f) => { f = clamp(f); tapaGrp.rotation.y = -f * 170 * D2R; bloque.scale.x = 1; return L; };
  L.escribir = (p) => { pintar(p); return L; };
  L.entre = (A, B, op = {}) => { const m = new THREE.Vector3().addVectors(A, B).multiplyScalar(0.5); raiz.position.set(m.x, m.y + (op.sube ?? 0.02), m.z); raiz.rotation.set(0, (op.rumbo ?? 0) * D2R, 0); return L; };
  L.poner = (x, y, z, rumbo = 0) => { raiz.position.set(x, y, z); raiz.rotation.set(0, rumbo * D2R, 0); return L; };
  L.colocar = (x = 0, z = 0, rumbo = 0) => { raiz.position.x = x; raiz.position.z = z; raiz.rotation.y = rumbo * D2R; return L; };
  return L;
}

export function crearFunakoshi() { const k = crearJudoka({ cinturon: 'negro', color: '#1A1A1A', detalle: 'kano' }); k.raiz.scale.set(1, 1.04, 1); return k; }
export function crearHanashiro() {
  const k = new Karateka3D({ cinturon: 'negro', peinado: 'rapado' }); k.silueta('#3A3340');
  const m = mat('#3A3340'), g = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 12), m);
  g.scale.set(0.17, 0.085, 0.17); g.position.set(0, 0.27, 0.0); g.castShadow = true; k.j.cabeza.add(g);   // casquete
  const h = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.21, 0.16, 20, 1, true), m); h.position.set(0, -0.1, 0); h.scale.set(1.15, 1, 0.9); k.j.cadera.add(h);  // chaqueta larga
  k.raiz.scale.set(1.12, 0.9, 1.12); return k;
}

export function crearMesaNueve(esc, o = {}) {
  o = Object.assign({ periodico: true, largo: 6.6, ancho: 1.1, alto: 0.5 }, o);
  const raiz = new THREE.Group(), madera = mat('#8A6142', 0.7);
  raiz.add(caja(o.largo, 0.07, o.ancho, madera, 0, o.alto, 0));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) raiz.add(caja(0.1, o.alto, 0.1, mat('#5C4030'), sx * (o.largo / 2 - 0.2), o.alto / 2, sz * (o.ancho / 2 - 0.12)));
  esc.escena.add(raiz);
  const colores = ['#1A1A1A', '#26242B', '#1F2229', '#2B2622', '#1E1E1E'], miembros = [];
  const pos = [];
  for (let i = 0; i < 5; i++) pos.push([(i - 2) * 1.3, -0.95, 0]);          // fondo, mira a cámara
  for (let i = 0; i < 4; i++) pos.push([(i - 1.5) * 1.5, 0.95, 180]);       // delante, de espaldas
  pos.forEach(([x, z, r], i) => {
    const k = new Karateka3D({ cinturon: i % 3 ? 'negro' : 'blanco', peinado: ['corto', 'rapado', 'normal'][i % 3], sombras: i < 5 });
    k.silueta(colores[i % colores.length]); k.colocar(x, z, r); k.raiz.scale.set(1, 0.94 + 0.06 * hash(i, 4), 1); esc.escena.add(k.raiz); miembros.push(k);
  });
  // periódico plegado en el centro
  const per = new THREE.Group(), cp = lienzo(384, 256), x = cp.getContext('2d');
  x.fillStyle = '#EDE6D6'; x.fillRect(0, 0, 384, 256); x.fillStyle = TINTA; x.fillRect(24, 22, 336, 40);
  for (let c = 0; c < 3; c++) for (let r = 0; r < 9; r++) { x.fillStyle = '#6E685E'; x.fillRect(24 + c * 114, 86 + r * 18, 100 * (0.6 + 0.4 * hash(c * 9 + r, 3)), 7); }
  x.fillStyle = '#B9B2A6'; x.fillRect(190, 0, 4, 256);
  const tp = new THREE.CanvasTexture(cp); tp.colorSpace = THREE.SRGBColorSpace;
  const hoja = caja(0.62, 0.012, 0.44, [mat('#EDE6D6'), mat('#EDE6D6'), new THREE.MeshStandardMaterial({ map: tp, roughness: 0.9 }), mat('#EDE6D6'), mat('#EDE6D6'), mat('#EDE6D6')], 0, 0, 0);
  per.add(hoja); per.position.set(0, o.alto + 0.045, 0.02); per.rotation.y = 0.1; per.visible = o.periodico; raiz.add(per);
  const M = { raiz, miembros, periodico: per };
  const BAJA = -0.62;
  M.pose = (P, { t = 0, alzan = [], f = 0 } = {}) => {
    miembros.forEach((k, i) => {
      const resp = Math.sin(t * 1.6 + i * 0.9) * 1.2, alza = alzan.includes(i) ? clamp(f) : 0;
      const b = P['brazos-arriba'], arriba = { ...P.seiza, brazoD: b.brazoD, codoD: b.codoD, manoD: b.manoD, munecaD: b.munecaD };
      const p = alza > 0 ? mezclar(P.seiza, arriba, alza) : P.seiza;
      k.aplicarPose({ ...p, cabeza: { inclina: resp, giro: 0 } }, { suelo: false, altura: BAJA });
    });
    return M;
  };
  M.mirarse = (P, t) => { miembros.forEach((k, i) => { const g = Math.sin(clamp(t * 0.5) * Math.PI) * (i % 2 ? 30 : -30); k.aplicarPose({ ...P.seiza, cabeza: { inclina: 0, giro: g } }, { suelo: false, altura: BAJA }); }); return M; };
  M.colocar = (x = 0, z = 0, rumbo = 0) => { raiz.position.set(x, 0, z); raiz.rotation.y = rumbo * D2R; return M; };
  return M;
}

export function crearEdificioNaha(o = {}) {
  o = Object.assign({ rotulo: 'Naha', ancho: 5, fondo: 3.4, alto: 3.4 }, o);
  const raiz = new THREE.Group(), yeso = mat('#E6DCC6', 0.95), mad = mat('#6B5038', 0.7), teja = mat('#7A5A44', 0.8);
  raiz.add(caja(o.ancho, o.alto, o.fondo, yeso, 0, o.alto / 2, 0));
  raiz.add(caja(o.ancho + 0.2, 0.18, o.fondo + 0.2, mad, 0, o.alto + 0.09, 0));
  const tej = new THREE.Mesh(new THREE.ConeGeometry(1, 1, 4, 1), teja); tej.rotation.y = Math.PI / 4; tej.scale.set(o.ancho * 0.78, 1.1, o.fondo * 0.78); tej.position.y = o.alto + 0.18 + 0.55; tej.castShadow = true; raiz.add(tej);
  // rótulo (papel con letras en tinta)
  const cr = lienzo(512, 160), x = cr.getContext('2d'); x.fillStyle = '#F4EFE6'; x.fillRect(0, 0, 512, 160); x.strokeStyle = '#5C4030'; x.lineWidth = 10; x.strokeRect(5, 5, 502, 150);
  x.fillStyle = TINTA; x.font = `900 108px ${SANS()}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(o.rotulo, 256, 88);
  const tr = new THREE.CanvasTexture(cr); tr.colorSpace = THREE.SRGBColorSpace;
  const car = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.75), new THREE.MeshStandardMaterial({ map: tr, roughness: 0.8 })); car.position.set(0, o.alto - 0.55, o.fondo / 2 + 0.03); raiz.add(car);
  // ventana con dos postigos
  const vz = o.fondo / 2 + 0.02, vy = 1.65;
  raiz.add(caja(2.0, 1.3, 0.02, mat('#2A2420'), 0, vy, vz));
  const marco = (w, h, y) => caja(w, h, 0.07, mad, 0, y, vz + 0.02);
  raiz.add(marco(2.2, 0.1, vy + 0.7), marco(2.2, 0.1, vy - 0.7));
  const mp = mat('#C9A878', 0.8), pl = caja(1.0, 1.28, 0.05, mp, -0.5, vy, vz + 0.04), pr = caja(1.0, 1.28, 0.05, mp, 0.5, vy, vz + 0.05);
  raiz.add(pl, pr);
  const E = { raiz };
  E.ventana = (f) => { f = sstep(0, 1, f); pl.position.x = -0.5 - 0.95 * f; pr.position.x = 0.5 + 0.95 * f; return E; };
  E.ventana(0);
  return base(E, raiz);
}

// ============================ v2 (2026-11-30): 2D instructivo ============================
// Todo 2D sobre ctx 1080×1920, determinista. Pruebas: piezas/2026-11-18-mano-vacia/escenas3d-v2/src/prueba-assets.html
//  palabraPartida(ctx, p, x, y, size, { kanji:'空手', rom:['kara','te'], final:'karate' })   PLANO 2
//     p 0–0,3 los dos bloques se separan · 0,3–0,55 «kara» bajo el izquierdo · 0,5–0,75 «te» bajo el derecho y 手 pasa a rojo ·
//     0,75–1 dos flechas juntan ambos en «karate». Devuelve { A:[x,y], B:[x,y] } (centros de los bloques).
//  marcosVacios(ctx, t, { p, ondas, y, relleno:[f,f] })     PLANOS 3–5
//     «kara» grande en el centro y dos marcos discontinuos a los lados (p los hace aparecer). `ondas` 0..1 = intensidad de la onda
//     «kara» (arcos que salen hacia los dos marcos, animados con t). Devuelve { izq:[x,y,w,h], der:[x,y,w,h], centro:[x,y] }
//     para pintar dentro con H2.kanji (唐 en rojo en `izq`, 空 en `der`).
//  lineaTiempo(ctx, p, { y, etiquetas:['1922','1935','1936'], subs:[…] })     PLANOS 6–8
//     Línea horizontal con 3 hitos. p = hitos alcanzados (0..3): 0→1 llega a 1922, 1→2 a 1935, 2→3 a 1936. Años rojos con halo.
//     Devuelve { x:[x0,x1,x2], y } (para colgar libros, cartel, etc.).
//  libro2D(ctx, x, y, w, { texto:'唐手', prog:1, lomo:false, texto2, lomo2, flip:0..1, alpha })     PLANOS 6–7
//     Libro de frente (x,y = centro, w = ancho). Con `lomo:true` se ve el lomo con el kanji vertical en el borde. `flip` lo gira
//     (scaleX) y a mitad cambia de texto/lomo a texto2/lomo2: 唐手 → manual con 空手 en el lomo.
//  mesaSiluetas(ctx, t, x, y, w, { n:5, periodico:1, sello:p, reloj:1 })     PLANO 8
//     Mesa larga con n siluetas sentadas detrás (sin rasgos, respiran con t), periódico plegado en el centro y sello «?» rojo encima.
const SANS_ = () => SANS();
const halo = (ctx, txt, x, y, size, color, w = 14) => {
  ctx.font = `900 ${size}px ${SANS_()}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.lineWidth = w; ctx.strokeStyle = PAPEL; ctx.strokeText(txt, x, y); ctx.fillStyle = color; ctx.fillText(txt, x, y);
};
const eo = (x) => 1 - Math.pow(1 - clamp(x), 3);

export function palabraPartida(ctx, p, x, y, size, o = {}) {
  o = Object.assign({ kanji: '空手', rom: ['kara', 'te'], final: 'karate' }, o);
  const [a, b] = [...o.kanji], sep = sstep(0, 0.3, p), d = size * (0.51 + 0.26 * sep);
  const A = [x - d, y], B = [x + d, y];
  const rojo = sstep(0.5, 0.65, p);
  ctx.save();
  kanji(ctx, a, A[0], A[1], size, { color: TINTA, prog: 1 });
  kanji(ctx, b, B[0], B[1], size, { color: TINTA, prog: 1 });
  if (rojo > 0) { ctx.globalAlpha = rojo; kanji(ctx, b, B[0], B[1], size, { color: ROJO, prog: 1 }); ctx.globalAlpha = 1; }
  const ry = y + size * 0.72, rs = size * 0.3;
  const m1 = eo((p - 0.3) / 0.2), m2 = eo((p - 0.5) / 0.2);
  if (m1 > 0) { ctx.globalAlpha = m1; halo(ctx, o.rom[0], A[0], ry + (1 - m1) * 30, rs, TINTA, 10); }
  if (m2 > 0) { ctx.globalAlpha = m2; halo(ctx, o.rom[1], B[0], ry + (1 - m2) * 30, rs, ROJO, 10); }
  ctx.globalAlpha = 1;
  const f = eo((p - 0.75) / 0.25);
  if (f > 0) {
    const fy = ry + size * 0.62;
    ctx.strokeStyle = TINTA; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.globalAlpha = f;
    for (const s of [-1, 1]) {
      const x0 = x + s * d * 0.7, x1 = x + s * d * 0.28, y0 = ry + rs * 0.75, y1 = fy - rs * 0.55;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + (x1 - x0) * f, y0 + (y1 - y0) * f); ctx.stroke();
      if (f > 0.9) { ctx.beginPath(); ctx.moveTo(x1 - s * 6, y1 - 34); ctx.lineTo(x1, y1); ctx.lineTo(x1 + s * 34, y1 - 14); ctx.stroke(); }
    }
    halo(ctx, o.final, x, fy + (1 - f) * 20, rs * 1.25, TINTA, 12);
  }
  ctx.restore();
  return { A, B };
}

export function marcosVacios(ctx, t, o = {}) {
  o = Object.assign({ p: 1, ondas: 0, y: 900, w: 300, h: 420, texto: 'kara', size: 190, relleno: [0, 0] }, o);
  const { y, w, h } = o, cy = y, L = [50, cy - h / 2, w, h], R = [1080 - 50 - w, cy - h / 2, w, h];
  const ap = eo(o.p);
  ctx.save();
  // ondas «kara»: arcos concéntricos que salen del centro hacia los dos marcos
  if (o.ondas > 0) {
    ctx.strokeStyle = TINTA; ctx.lineCap = 'round'; ctx.lineWidth = 9;
    for (const s of [-1, 1]) for (let k = 0; k < 3; k++) {
      const ph = ((t * 0.9 + k / 3) % 1), r = 170 + ph * 150, a = o.ondas * (1 - ph) * Math.min(1, ph * 6);
      ctx.globalAlpha = a * 0.85; ctx.beginPath(); ctx.arc(540, cy, r, s < 0 ? Math.PI - 0.7 : -0.7, s < 0 ? Math.PI + 0.7 : 0.7); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  // marcos discontinuos
  for (const [i, r] of [L, R].entries()) {
    const f = o.relleno[i] || 0;
    ctx.globalAlpha = ap; ctx.strokeStyle = TINTA; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.setLineDash(f > 0.5 ? [] : [34, 22]);
    ctx.beginPath(); ctx.roundRect(r[0], r[1] + (1 - ap) * 40, r[2], r[3], 18); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(26,26,26,0.05)'; ctx.fill();
  }
  ctx.globalAlpha = ap;
  halo(ctx, o.texto, 540, cy, o.size, TINTA, 16);
  ctx.restore();
  return { izq: L, der: R, centro: [540, cy] };
}

export function lineaTiempo(ctx, p, o = {}) {
  o = Object.assign({ y: 1000, etiquetas: ['1922', '1935', '1936'], subs: [], size: 110 }, o);
  const X = [190, 540, 890], y = o.y;
  const xc = p <= 0 ? 80 : p >= 3 ? 1000 : p < 1 ? 80 + (X[0] - 80) * sstep(0, 1, p) : p < 2 ? X[0] + (X[1] - X[0]) * sstep(1, 2, p) : X[1] + (X[2] - X[1]) * sstep(2, 3, p);
  ctx.save();
  ctx.strokeStyle = CENIZA; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.setLineDash([2, 22]);
  ctx.beginPath(); ctx.moveTo(60, y); ctx.lineTo(1020, y); ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle = TINTA; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(60, y); ctx.lineTo(xc, y); ctx.stroke();
  ctx.fillStyle = TINTA; ctx.beginPath(); ctx.moveTo(xc + 6, y - 22); ctx.lineTo(xc + 38, y); ctx.lineTo(xc + 6, y + 22); ctx.fill();
  X.forEach((hx, i) => {
    const q = eo(p - i - 0.55); if (q <= 0) return;
    ctx.save(); ctx.translate(hx, y); ctx.scale(0.4 + 0.6 * q, 0.4 + 0.6 * q); ctx.globalAlpha = Math.min(1, q * 3);
    ctx.fillStyle = ROJO; ctx.beginPath(); ctx.arc(0, 0, 26, 0, 6.283); ctx.fill(); ctx.strokeStyle = PAPEL; ctx.lineWidth = 6; ctx.stroke();
    ctx.restore();
    ctx.save(); ctx.globalAlpha = Math.min(1, q * 2); halo(ctx, o.etiquetas[i], hx, y + 110 - (1 - q) * 24, o.size, ROJO, 16);
    if (o.subs[i]) halo(ctx, o.subs[i], hx, y + 110 + o.size * 0.85, 52, TINTA, 12);
    ctx.restore();
  });
  ctx.restore();
  return { x: X, y };
}

export function libro2D(ctx, x, y, w, o = {}) {
  o = Object.assign({ texto: '唐手', prog: 1, lomo: false, flip: 0, alpha: 1, color: ROJO }, o);
  const h = w * 1.4, f = clamp(o.flip), sx = f > 0 && f < 1 ? Math.abs(Math.cos(f * Math.PI)) : 1;
  const nuevo = f > 0.5, texto = nuevo && o.texto2 ? o.texto2 : o.texto, lomo = nuevo && o.lomo2 != null ? o.lomo2 : o.lomo;
  ctx.save(); ctx.globalAlpha *= o.alpha; ctx.translate(x, y); ctx.scale(Math.max(0.02, sx), 1);
  ctx.fillStyle = 'rgba(26,26,26,0.18)'; ctx.fillRect(-w / 2 + 14, -h / 2 + 14, w, h);
  const cub = lomo ? '#CFC6B2' : '#E9DFC9';
  ctx.fillStyle = cub; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.strokeStyle = TINTA; ctx.lineWidth = 7; ctx.strokeRect(-w / 2, -h / 2, w, h);
  if (lomo) {     // manual: tapa lisa + lomo oscuro a la izquierda con el kanji vertical
    const lw = w * 0.34; ctx.fillStyle = '#3A3340'; ctx.fillRect(-w / 2, -h / 2, lw, h); ctx.strokeRect(-w / 2, -h / 2, lw, h);
    ctx.fillStyle = PAPEL; ctx.fillRect(-w / 2 + lw * 0.12, -h * 0.34, lw * 0.76, h * 0.68);
    kanji(ctx, texto, -w / 2 + lw / 2, 0, lw * 0.62, { color: o.color, vertical: true, prog: o.prog, separacion: lw * 0.66 });
    ctx.fillStyle = '#B9B2A6'; for (let i = 0; i < 6; i++) ctx.fillRect(-w / 2 + lw + w * 0.12, -h * 0.3 + i * h * 0.1, w * (0.3 + 0.18 * hash(i, 5)), 8);
  } else {        // cubierta con cartela blanca y kanji vertical
    ctx.fillStyle = PAPEL; ctx.fillRect(-w * 0.27, -h * 0.36, w * 0.54, h * 0.72);
    kanji(ctx, texto, 0, 0, w * 0.42, { color: o.color, vertical: true, prog: o.prog, separacion: w * 0.45 });
  }
  ctx.restore();
}

export function mesaSiluetas(ctx, t, x, y, w, o = {}) {
  o = Object.assign({ n: 5, periodico: 1, sello: 0, reloj: 0 }, o);
  const n = o.n, paso = w / (n + 0.4), cols = ['#1A1A1A', '#26242B', '#1F2229', '#2B2622', '#1E1E1E'];
  ctx.save();
  for (let i = 0; i < n; i++) {      // siluetas: cabeza + hombros, sin rasgos
    const sx = x - w / 2 + paso * (i + 0.7), sw = paso * 0.34, br = Math.sin(t * 1.6 + i * 0.9) * 4, by = y - 40 + br;
    ctx.fillStyle = cols[i % 5];
    ctx.beginPath(); ctx.arc(sx, by - sw * 1.55, sw * 0.52, 0, 6.283); ctx.fill();
    ctx.beginPath(); ctx.moveTo(sx - sw * 1.1, y + 20); ctx.quadraticCurveTo(sx - sw * 1.1, by - sw * 0.9, sx, by - sw * 0.95);
    ctx.quadraticCurveTo(sx + sw * 1.1, by - sw * 0.9, sx + sw * 1.1, y + 20); ctx.closePath(); ctx.fill();
  }
  // mesa larga (frente)
  const th = 44, mw = w * 1.05;
  ctx.fillStyle = '#8A6142'; ctx.fillRect(x - mw / 2, y, mw, th); ctx.strokeStyle = TINTA; ctx.lineWidth = 6; ctx.strokeRect(x - mw / 2, y, mw, th);
  ctx.fillStyle = '#5C4030'; for (const s of [-1, 1]) ctx.fillRect(x + s * (mw / 2 - 60) - 16, y + th, 32, 150);
  // periódico plegado
  const pp = eo(o.periodico);
  if (pp > 0) {
    ctx.save(); ctx.translate(x, y - 8 - (1 - pp) * 60); ctx.rotate(-0.04); ctx.globalAlpha = pp;
    const pw = 250, ph = 110; ctx.fillStyle = '#EDE6D6'; ctx.fillRect(-pw / 2, -ph, pw, ph); ctx.strokeStyle = TINTA; ctx.lineWidth = 5; ctx.strokeRect(-pw / 2, -ph, pw, ph);
    ctx.fillStyle = TINTA; ctx.fillRect(-pw / 2 + 14, -ph + 12, pw - 28, 18);
    ctx.fillStyle = '#6E685E'; for (let r = 0; r < 3; r++) ctx.fillRect(-pw / 2 + 14, -ph + 42 + r * 18, (pw - 28) * (0.6 + 0.4 * hash(r, 3)), 7);
    ctx.restore();
  }
  ctx.restore();
  if (o.sello > 0) selloInterrogante(ctx, x + w * 0.31, y - 150, 170, o.sello);
  if (o.reloj > 0) reloj(ctx, t, x - w * 0.34, y - 190, 190, { p: o.reloj });
  return { mesaY: y };
}
