// Ayudas comunes de «¿Sirve de algo el kiai?» (jefe de animación). Los tramos IMPORTAN de aquí; lo que falte, lo definen en su plano y lo apuntan en plan.md.
import * as THREE from '../../../../animacion/3d/lib/three.module.min.js';
import { crearEscenario, util as U } from '../../../../animacion/3d/escenario.js';
import { Karateka3D, cargarPoses, mezclar } from '../../../../animacion/3d/karateka3d.js';
import { overlay } from '../../../../animacion/3d/overlay2d.js';
import { CARAS, mezclarCara } from '../../../../animacion/3d/logo3d.js';
import { kanji } from '../../../../animacion/3d/historia2d.js';
export { THREE, U, mezclar, overlay, CARAS, mezclarCara, Karateka3D };
export const TINTA = '#1A1A1A', PAPEL = '#F4EFE6', ROJO = '#C8102E', GRIS = '#8A847A', MADERA = '#B5834F';

export const POSES = ['yoi','kamae','neutra','choku-zuki-kiai','gyaku-zuki-kiai','gyaku-zuki-hanmi','zenkutsu-dachi','en-cuclillas-medio','brazos-arriba','encoge-hombros','asentir','osu-puno-pecho'];
// Karateka cinturón AZUL (el mismo en todo el reel). Cara neutra: k.cara(C.NEUTRA). Dōjō de madera cálido.
export const NEUTRA = { sonrisa: 0, cejas: 0, parpadeo: 0 };
export function iniciar({ cinturon = 'azul', rumbo = 90 } = {}) {
  const ctx = document.getElementById('c').getContext('2d');
  const esc = crearEscenario({ escala: 0.5 });
  if (esc.escena.fog) { esc.escena.fog.near = 40; esc.escena.fog.far = 120; }
  const P = cargarPoses(POSES);
  const k = new Karateka3D({ cinturon }); esc.escena.add(k.raiz); k.colocar(0, 0, rumbo); k.cara(NEUTRA);
  return { ctx, esc, P, k };
}
// Segundo karateka (plano 2, 7). Mismo cinturón.
export function otro(esc, cinturon = 'azul') { const k = new Karateka3D({ cinturon }); esc.escena.add(k.raiz); return k; }

// ---- Cámaras (personaje en el origen, perfil = rumbo 90 mira a +X) ----
export const CAM = {
  perfil:   { centro: [0.25, 1.0, 0], distancia: 7.2, azimut: 0, elevacion: 3, fov: 26 },
  cara:     { centro: [0.1, 1.55, 0], distancia: 2.6, azimut: 25, elevacion: 2, fov: 26 },   // plano 1, primer plano
  ancha:    { centro: [0, 1.0, 0], distancia: 10.5, azimut: 0, elevacion: 4, fov: 26 },      // plano 2 (dos figuras)
  mesa:     { centro: [0, 0.95, 0], distancia: 3.2, azimut: 0, elevacion: 22, fov: 26 },     // plano 4 (dinamómetro)
  fila:     { centro: [0, 1.0, -0.5], distancia: 8.8, azimut: 0, elevacion: 5, fov: 26 },     // plano 5
  frontal:  { centro: [0, 0.95, 0], distancia: 7, azimut: 0, elevacion: 3, fov: 26 },
};
export function camara(esc, a, b = a, f = 0) {
  const g = (n) => Array.isArray(a[n]) ? a[n].map((v, i) => U.lerp(v, b[n][i], f)) : U.lerp(a[n], b[n], f);
  esc.orbita({ centro: g('centro'), distancia: g('distancia'), azimut: g('azimut'), elevacion: g('elevacion'), fov: g('fov') });
}
export const px = (esc, x, y, z) => esc.proyectar(new THREE.Vector3(x, y, z));

// ---- Golpe: f 0 (guardia) → 1 (impacto). Choku (desde yoi) o gyaku (desde kamae). ----
export function golpe(P, tipo, f) { return tipo === 'choku' ? mezclar(P.yoi, P['choku-zuki-kiai'], f) : mezclar(P.kamae, P['gyaku-zuki-kiai'], f); }
// f del golpe a lo largo de un ciclo de T segundos (entra en 0,12 s, mantiene 0,10, vuelve en 0,3). Determinista.
export function cicloGolpe(t, t0, T = 1.0) { const s = t - t0; if (s < 0) return 0; const c = s % T; return c < 0.12 ? U.easeOut(c / 0.12) : c < 0.22 ? 1 : c < 0.52 ? 1 - U.easeInOut((c - 0.22) / 0.3) : 0; }

// ---- Saco de golpeo (cilindro colgado de una cadena). Punto de impacto a la altura del puño (~1,2 m). ----
// pos: [x,z] del eje del saco; dir: grados de rumbo del golpeador (90 = golpe hacia +X, 0 = hacia +Z).
export function crearSaco(esc, { pos = [0.75, 0], dir = 90, color = '#7A2E22' } = {}) {
  const g = new THREE.Group(), cuerpo = new THREE.Group(); g.add(cuerpo);
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.75 });
  const cil = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.95, 28), mat); cil.position.y = -0.6; cil.castShadow = true; cuerpo.add(cil);
  const tapa = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.06, 28), new THREE.MeshStandardMaterial({ color: '#2A1E18', roughness: 0.8 }));
  tapa.position.y = -0.1; cuerpo.add(tapa); const fon = tapa.clone(); fon.position.y = -1.1; cuerpo.add(fon);
  const cinta = new THREE.Mesh(new THREE.CylinderGeometry(0.195, 0.195, 0.08, 28), new THREE.MeshStandardMaterial({ color: '#E8DCC0', roughness: 0.9 })); cinta.position.y = -0.62; cuerpo.add(cinta);
  const cad = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.6, 8), new THREE.MeshStandardMaterial({ color: '#555', metalness: 0.6, roughness: 0.4 }));
  cad.position.y = 0.8 - 0.1; g.add(cad);  // cadena sube hasta y = 2,3
  g.position.set(pos[0], 1.7, pos[1]); cuerpo.position.y = 0; g.rotation.y = 0; esc.escena.add(g);
  const sacoAPI = {
    raiz: g,
    // p 0..1 = empuje (inclina el cuerpo del saco hacia la dirección del golpe, pivote en lo alto); fase: vaivén amortiguado tras el impacto
    mover(p = 0) { const a = -p * 0.22; const r = dir * Math.PI / 180; cuerpo.rotation.set(0, 0, 0); cuerpo.rotation.z = a * Math.sin(r); cuerpo.rotation.x = -a * Math.cos(r); },
    // balanceo tras impacto en t0: amplitud decreciente, determinista
    vaiven(t, t0, amp = 1) { const s = t - t0; this.mover(s < 0 ? 0 : amp * Math.exp(-s * 2.2) * Math.sin(s * 9) * (s < 0.1 ? s / 0.1 : 1)); },
    visible(v) { g.visible = v; },
    punto() { return px(esc, pos[0], 1.2, pos[1]); }
  };
  return sacoAPI;
}

// ---- Mesa + dinamómetro de mano (aguja sin cifras) ----
// Dinamómetro: cuerpo oval con esfera frontal (mira a la cámara, +Z), aguja y marcas sin números; asa.
export function crearMesa(esc, { x = 0, z = 0 } = {}) {
  const g = new THREE.Group();
  const top = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.08, 1.2), new THREE.MeshStandardMaterial({ color: MADERA, roughness: 0.7 })); top.position.y = 0.72; top.receiveShadow = true; top.castShadow = true; g.add(top);
  for (const [dx, dz] of [[-1.1, -0.5], [1.1, -0.5], [-1.1, 0.5], [1.1, 0.5]]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.72, 0.1), new THREE.MeshStandardMaterial({ color: '#8A5E34' })); p.position.set(dx, 0.36, dz); p.castShadow = true; g.add(p); }
  g.position.set(x, 0, z); esc.escena.add(g); return g;
}
export function crearDinamometro(esc, { x = 0, y = 0.76, z = 0 } = {}) {
  const g = new THREE.Group();
  const cuerpo = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.09, 40), new THREE.MeshStandardMaterial({ color: '#3C4650', roughness: 0.5, metalness: 0.3 })); cuerpo.rotation.x = Math.PI / 2; cuerpo.castShadow = true; g.add(cuerpo);
  // esfera: textura 2D dibujada con marcas sin números
  const cv = document.createElement('canvas'); cv.width = cv.height = 256; const c = cv.getContext('2d');
  c.fillStyle = '#F4EFE6'; c.beginPath(); c.arc(128, 128, 124, 0, 7); c.fill();
  c.strokeStyle = '#1A1A1A'; c.lineWidth = 6; for (let i = 0; i <= 10; i++) { const a = (-210 + i * 24) * Math.PI / 180; c.beginPath(); c.moveTo(128 + Math.cos(a) * 92, 128 + Math.sin(a) * 92); c.lineTo(128 + Math.cos(a) * 116, 128 + Math.sin(a) * 116); c.stroke(); }
  const cara = new THREE.Mesh(new THREE.CircleGeometry(0.185, 40), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv) })); cara.position.z = 0.047; g.add(cara);
  const aguja = new THREE.Group(); const ag = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.14, 0.006), new THREE.MeshBasicMaterial({ color: ROJO })); ag.position.y = 0.06; aguja.add(ag); aguja.position.z = 0.054; g.add(aguja);
  const eje = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.012, 12), new THREE.MeshBasicMaterial({ color: '#1A1A1A' })); eje.rotation.x = Math.PI / 2; eje.position.z = 0.056; g.add(eje);
  const asa = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.028, 12, 32, Math.PI), new THREE.MeshStandardMaterial({ color: '#2B323A', roughness: 0.5 })); asa.rotation.z = Math.PI; asa.position.y = -0.1; g.add(asa);
  g.position.set(x, y + 0.27, z); esc.escena.add(g);
  return { raiz: g, aguja,
    // p 0..1 → aguja de -105° a +105° (0 = reposo a la izquierda). «Algo más» = diferencia pequeña, p. ej. 0.50 → 0.58.
    nivel(p) { aguja.rotation.z = (105 - 210 * U.clamp(p, 0, 1)) * Math.PI / 180; } };
}
// Mano estilizada que aprieta (apretar 0..1): palma + 4 dedos + pulgar; se pone delante del dinamómetro (cara a cámara).
export function crearMano(esc, { piel = '#EDB48C', x = 0, y = 1.0, z = 0.1 } = {}) {
  const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: piel, roughness: 0.65 });
  const palma = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.17, 0.09), m); palma.castShadow = true; g.add(palma);
  const dedos = [];
  for (let i = 0; i < 4; i++) { const d = new THREE.Mesh(new THREE.CapsuleGeometry(0.026, 0.1, 6, 12), m); d.castShadow = true; d.position.set(-0.075 + i * 0.05, -0.15, 0.03); g.add(d); dedos.push(d); }
  const pul = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.08, 6, 12), m); pul.position.set(0.12, -0.04, 0.04); pul.rotation.z = -0.9; g.add(pul);
  const mun = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.3, 6, 12), m); mun.position.set(0, 0.28, -0.02); g.add(mun);
  g.position.set(x, y, z); esc.escena.add(g);
  return { raiz: g, apretar(a) { dedos.forEach((d, i) => { d.position.z = 0.03 + 0.03 * a; d.position.y = -0.15 + 0.025 * a; d.rotation.x = -a * 0.7; }); pul.rotation.z = -0.9 + 0.5 * a; } };
}

// ---- Muñecos de calle (plano 5): Karateka3D con gi de color y cinturón del mismo color (no se nota) + mochila ----
export function crearMunecoCalle(esc, { color = '#4A6FA5', mochila = '#8C3B2E', pelo = '#2A1E18' } = {}) {
  const k = new Karateka3D({ cinturon: color, gi: color, pelo }); esc.escena.add(k.raiz);
  const mo = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.46, 0.18), new THREE.MeshStandardMaterial({ color: mochila, roughness: 0.8 }));
  mo.castShadow = true; k.raiz.add(mo); mo.position.set(0, 1.18, -0.2);   // a la espalda (−Z local). Si queda mal, ajustar y/z en el plano
  return k;
}

// ---- Alfombra de contacto (salto) y pad (puñetazo) ----
export function crearAlfombra(esc, { x = 0, z = 0 } = {}) {
  const g = new THREE.Group();
  const a = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.04, 0.8), new THREE.MeshStandardMaterial({ color: '#2B323A', roughness: 0.6 })); a.position.y = 0.02; a.receiveShadow = true; g.add(a);
  const b = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.045, 0.05), new THREE.MeshStandardMaterial({ color: ROJO })); b.position.set(0, 0.022, 0.42); g.add(b);
  g.position.set(x, 0, z); esc.escena.add(g); return g;
}
export function crearPad(esc, { x = 0.7, z = 0, y = 1.2, rumbo = 90 } = {}) {
  const g = new THREE.Group();
  const pie = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, y + 0.2, 10), new THREE.MeshStandardMaterial({ color: '#555' })); pie.position.set(0.12, -(0.1), 0); g.add(pie);
  const pad = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.34, 0.26), new THREE.MeshStandardMaterial({ color: '#C9A227', roughness: 0.7 })); pad.castShadow = true; g.add(pad);
  g.position.set(x, y, z); g.rotation.y = (rumbo - 90) * Math.PI / 180; esc.escena.add(g);
  return { raiz: g, golpeado(p) { pad.position.x = 0.04 * p; } };
}
// Salto en el sitio: s 0..1 (agacha 0-.25, vuela .25-.75, aterriza .75-1). alt = altura en m (usar la MISMA en kiai/sin kiai).
export function salto(k, P, s, alt = 0.35) {
  const ag = s < 0.25 ? U.easeInOut(s / 0.25) : s > 0.75 ? 1 - U.easeInOut((s - 0.75) / 0.25) * 0.8 : 0;
  const base = mezclar(P.yoi, P['en-cuclillas-medio'], ag * 0.6);
  const aire = s > 0.25 && s < 0.75 ? Math.sin((s - 0.25) / 0.5 * Math.PI) : 0;
  k.aplicarPose(mezclar(base, P['brazos-arriba'], aire * 0.5));
  k.raiz.position.y += alt * aire;
  return aire;
}

// ---- 2D ----
export function flecha2D(ctx, x0, y0, x1, y1, { grosor = 16, color = ROJO, alfa = 1, prog = 1 } = {}) {
  if (prog <= 0) return;
  const x = U.lerp(x0, x1, prog), y = U.lerp(y0, y1, prog), a = Math.atan2(y - y0, x - x0), s = grosor * 2.6;
  ctx.save(); ctx.globalAlpha = alfa; ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = grosor; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x - Math.cos(a) * s * 0.6, y - Math.sin(a) * s * 0.6); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(a + 2.6) * s, y + Math.sin(a + 2.6) * s); ctx.lineTo(x + Math.cos(a - 2.6) * s, y + Math.sin(a - 2.6) * s); ctx.closePath(); ctx.fill(); ctx.restore();
}
// Onda del grito (rojo, solo en el grito): 3 arcos concéntricos que se expanden desde (x,y) hacia `ang` (rad; 0 = derecha). p 0..1; vibra con t.
export function ondaGrito(ctx, x, y, p, t = 0, { ang = 0, r0 = 70, r1 = 330, alfa = 1, grosor = 16 } = {}) {
  if (p <= 0) return; ctx.save(); ctx.strokeStyle = ROJO; ctx.lineCap = 'round'; ctx.translate(x, y); ctx.rotate(ang);
  for (let i = 0; i < 3; i++) { const q = U.clamp(p * 1.4 - i * 0.2, 0, 1); if (q <= 0) continue;
    const r = U.lerp(r0, r1, U.easeOut(q)) + 8 * Math.sin(t * 60 + i * 2); ctx.globalAlpha = alfa * (1 - q * 0.7); ctx.lineWidth = grosor * (1 - q * 0.4);
    ctx.beginPath(); ctx.arc(0, 0, r, -0.6, 0.6); ctx.stroke(); }
  ctx.restore();
}
// Signo «?» grande (tinta; gris con gris:true). Centrado en (x,y).
export function interrogacion(ctx, x, y, size = 360, { alfa = 1, color = TINTA, escala = 1 } = {}) {
  ctx.save(); ctx.globalAlpha = alfa; ctx.translate(x, y); ctx.scale(escala, escala); ctx.font = `900 ${size}px Arial, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.lineWidth = 18; ctx.strokeStyle = PAPEL; ctx.strokeText('?', 0, 0); ctx.fillStyle = color; ctx.fillText('?', 0, 0); ctx.restore();
}
// Sello «Ilustración, no medida» (≥48 px, siempre que haya barra). Por defecto abajo, y=1500 (límite 1570).
export function selloIlustracion(ctx, { alfa = 1, y = 1470, texto = 'Ilustración, no medida' } = {}) {
  ctx.save(); ctx.globalAlpha = alfa; ctx.font = '700 52px Arial, sans-serif'; const w = ctx.measureText(texto).width + 70, x = 540 - w / 2;
  ctx.fillStyle = 'rgba(244,239,230,0.95)'; ctx.fillRect(x, y, w, 84); ctx.strokeStyle = TINTA; ctx.lineWidth = 6; ctx.setLineDash([14, 8]); ctx.strokeRect(x, y, w, 84); ctx.setLineDash([]);
  ctx.fillStyle = TINTA; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(texto, 540, y + 44); ctx.restore();
}
// Marcador de dōjō con dos barras SIN cifras ni escala. a = «sin kiai», b = «con kiai» (0..1 de la altura útil). Tablero de madera + papel.
// Diferencia simbólica pequeña: usar b = a + 0,08…0,12 (nunca el doble). gris:true → barras grises (plano 6).
export function marcador(ctx, a, b, { x = 540, y = 560, w = 760, h = 640, alfa = 1, gris = false, resaltaB = true, nombres = ['Sin kiai', 'Con kiai'] } = {}) {
  ctx.save(); ctx.globalAlpha = alfa;
  ctx.fillStyle = '#8A5E34'; ctx.fillRect(x - w / 2 - 22, y - 22, w + 44, h + 44);
  ctx.fillStyle = PAPEL; ctx.fillRect(x - w / 2, y, w, h);
  const base = y + h - 100, util = h - 190, bw = 220, xs = [x - w / 4, x + w / 4];
  [a, b].forEach((v, i) => { const bh = util * U.clamp(v, 0, 1); ctx.fillStyle = gris ? '#B8B2A6' : (i === 1 && resaltaB ? TINTA : '#6B645A'); ctx.fillRect(xs[i] - bw / 2, base - bh, bw, bh); });
  ctx.strokeStyle = TINTA; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x - w / 2 + 30, base); ctx.lineTo(x + w / 2 - 30, base); ctx.stroke();
  ctx.fillStyle = TINTA; ctx.font = '800 54px Arial, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(nombres[0], xs[0], base + 66); ctx.fillText(nombres[1], xs[1], base + 66);
  ctx.restore();
}
// Tarjeta del dato de agarre: «Apretón de mano» + «7–15 %» en rojo. p 0..1 entrada. y = borde superior (≥250).
export function tarjetaAgarre(ctx, p, { y = 330, alfa = 1 } = {}) {
  if (p <= 0) return; const q = U.easeOut(p); ctx.save(); ctx.globalAlpha = alfa * q; ctx.translate(0, (1 - q) * 40);
  ctx.fillStyle = 'rgba(244,239,230,0.96)'; ctx.fillRect(110, y, 860, 330); ctx.strokeStyle = TINTA; ctx.lineWidth = 8; ctx.strokeRect(110, y, 860, 330);
  ctx.textAlign = 'center'; ctx.fillStyle = TINTA; ctx.font = '800 64px Arial, sans-serif'; ctx.fillText('Apretón de mano', 540, y + 90);
  ctx.fillStyle = ROJO; ctx.font = '900 150px Arial, sans-serif'; ctx.fillText('7–15 %', 540, y + 235);
  ctx.fillStyle = TINTA; ctx.font = '700 56px Arial, sans-serif'; ctx.fillText('más con kiai', 540, y + 305); ctx.restore();
}
// Barras vivas del plano 8 (casi iguales, sin ganador): cada barra oscila con fase distinta, sin cifras. Devuelve [a,b].
export function barrasMixtas(t) { return [0.5 + 0.12 * Math.sin(t * 5.2), 0.5 + 0.12 * Math.sin(t * 5.2 + 1.9 + Math.sin(t * 2.1))]; }
// Flecha roja del abdomen (apunta al vientre) + brillo cálido. Punto: k.punto('cadera') sube ≈0,12 m (hara).
export function abdomen(ctx, esc, k, p, t = 0, { lado = -1 } = {}) {
  if (p <= 0) return; const c = k.punto('cadera'), s = esc.proyectar(new THREE.Vector3(c.x, c.y + 0.16, c.z));
  const g = ctx.createRadialGradient(s.x, s.y, 10, s.x, s.y, 190); g.addColorStop(0, `rgba(255,214,120,${0.75 * p})`); g.addColorStop(1, 'rgba(255,214,120,0)');
  ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(s.x, s.y, 190, 0, 7); ctx.fill(); ctx.restore();
  const d = 40 * Math.sin(t * 7); flecha2D(ctx, s.x + lado * 360, s.y + 10, s.x + lado * (110 - d), s.y + 4, { prog: U.easeOut(p), grosor: 18 });
}
// Kanji 気合 a trazos centrado en (540,y); p 0..1. Tinta (rojo no: es texto).
export function kanjiKiai(ctx, p, { y = 420, size = 330 } = {}) { if (p > 0) kanji(ctx, '気合', 540, y, size, { prog: p, color: TINTA }); }
// Línea punteada horizontal a una altura (salto): y en píxeles.
export function lineaAltura(ctx, y, { alfa = 1, x0 = 140, x1 = 940, color = ROJO } = {}) { ctx.save(); ctx.globalAlpha = alfa; ctx.strokeStyle = color; ctx.lineWidth = 8; ctx.setLineDash([30, 18]); ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke(); ctx.restore(); }
export const tarjeta = (ctx, t, lineas, o = {}) => overlay.tarjeta(ctx, t, { lineas: [].concat(lineas), t0: -1, t1: 99, size: 84, y: 290, ...o });
export const pequeno = (ctx, texto, o = {}) => overlay.letraPequena(ctx, texto, o);
