// KARATE EMAKI · pieza «armas en Okinawa»: mundo 3D compartido, iconos 2D en tinta, viñetas del rollo y texto.
// Determinista (solo depende de lo que se le pasa). Sin retratos: rey, soldados y maestro son siluetas.
import * as THREE from '../../../../animacion/3d/lib/three.module.min.js';
import { crearEscenario, util as U } from '../../../../animacion/3d/escenario.js';
import { Karateka3D, cargarPoses, mezclar } from '../../../../animacion/3d/karateka3d.js';
import { overlay } from '../../../../animacion/3d/overlay2d.js';
import * as H3 from '../../../../animacion/3d/historia3d.js';
import * as H2 from '../../../../animacion/3d/historia2d.js';
import * as T from '../../../../animacion/3d/tigre2d.js';
import { crearRollo, VENTANA } from '../../../../animacion/3d/rollo2d.js';
export { U, mezclar, overlay, H2, H3, T, VENTANA };
export const TINTA = '#1A1A1A', PAPEL = '#F4EFE6', ROJO = '#C8102E';
export const CINTURON = 'naranja';
const F = () => window.EMAKI.marca.fuente.titulo;
const cl = (v) => Math.max(0, Math.min(1, v));

// ---------- montaje ----------
export const rollo = crearRollo();
// → { ctx, esc, P, k, W } (W = mundo: grupos 3D que se muestran con W.ver(...))
export function iniciar({ escala = 0.5 } = {}) {
  const ctx = document.getElementById('c').getContext('2d');
  const esc = crearEscenario({ escala });
  const P = cargarPoses(['encoge-hombros', 'rei', 'choku-zuki-kiai', 'maestro-manos-atras']);
  const W = mundo(esc, P);
  return { ctx, esc, P, k: W.k, W };
}

function mundo(esc, P) {
  const add = (o) => { esc.escena.add(o); return o; };
  const k = new Karateka3D({ cinturon: CINTURON }); add(k.raiz);
  const colina = H3.crearColina({ meseta: 11, pinos: 9, sinPinosEn: [[0, 4, 9], [0, -6, 6]] }); add(colina.raiz);
  const casa = H3.crearCasa({}); casa.colocar(0, -8); add(casa.raiz);
  const rey = new Karateka3D({ cinturon: 'negro' }); rey.silueta(TINTA); add(rey.raiz);
  const cartel = H3.crearCartel({ tipo: 'papel', texto: 'Rey', ancho: 0.95, alto: 1.35 }); add(cartel.raiz);
  const fila = H3.crearFila(esc, { n: 6, columnas: 3, iguales: true, sombrasHasta: 2, simplificarDesde: 9 });
  fila.miembros.forEach((m) => m.silueta(TINTA));
  const alumnos = [0, 1, 2].map((i) => { const a = H3.crearAlumno(i); add(a.raiz); return a; });
  const maestro = H3.crearMaestro({ silueta: TINTA }); H3.anadirMaestro(esc, maestro); maestro.pincel.raiz.visible = false;
  const maqueta = H3.crearMaqueta(); maqueta.colocar(0, 0); add(maqueta.raiz);
  const farol = new THREE.PointLight('#FFC27A', 0, 14, 1.4); farol.position.set(1.2, 2.2, 1.8); add(farol); // relleno cálido de noche
  const grupos = { k: [k.raiz], colina: [colina.raiz], casa: [casa.raiz], rey: [rey.raiz], cartel: [cartel.raiz], fila: fila.miembros.map((m) => m.raiz), alumnos: alumnos.map((a) => a.raiz), maestro: [maestro.raiz], maqueta: [maqueta.raiz] };
  const W = {
    k, colina, casa, rey, cartel, fila, alumnos, maestro, maqueta,
    // muestra SOLO los grupos indicados y pone el ambiente ('dojo' | 'atardecer' | 'noche'). Llamar al principio de cada fotograma.
    ver(amb, ...nombres) {
      for (const n in grupos) for (const o of grupos[n]) o.visible = nombres.includes(n);
      maestro.pincel.raiz.visible = false;
      H3.ambiente(esc, amb, { suelo: !nombres.includes('colina') });
      casa.luzInterior(amb === 'noche' ? 1 : 0); farol.intensity = amb === 'noche' ? 9 : 0;
      return W;
    },
    // fila de siluetas: cada uno en (x, z) = base + avance; `paso` (s) anima un caminar suave; n = cuántos se ven (puede ser fraccionario)
    marchar({ z0 = 3, x0 = 0, rumbo = 180, paso = null, n = 6, sep = [1.1, 1.3] } = {}) {
      const s = rumbo === 180 ? 1 : -1;
      fila.miembros.forEach((m, i) => {
        const col = i % 3, f = Math.floor(i / 3), q = cl(n - i);
        m.colocar(x0 + (col - 1) * sep[0], z0 + s * f * sep[1], rumbo);
        const p = mezclar(P.neutra, P.neutra, 0);
        if (paso != null) { const w = Math.sin(paso * 7 + i * 1.7); for (const [l, g] of [['I', 1], ['D', -1]]) { p['pierna' + l] = { ...(p['pierna' + l] || {}), adelante: 20 * w * g }; p['rodilla' + l] = 18 * Math.max(0, -w * g); p['brazo' + l] = { ...(p['brazo' + l] || {}), adelante: -16 * w * g }; } }
        m.aplicarPose(p); m.raiz.visible = m.raiz.visible && q > 0; m.raiz.scale.setScalar(Math.max(0.001, U.easeBack(q)));
      });
    }
  };
  return W;
}

// ---------- cámaras probadas ----------
export const CAM = {
  frente:  { centro: [0, 1.2, 0], distancia: 6.2, azimut: 0, elevacion: 3, fov: 26 },     // planos 1 y 13 (cuerpo entero)
  rey:     { centro: [0.1, 1.45, -1], distancia: 10.5, azimut: 0, elevacion: 4, fov: 30 },  // plano 2
  fila:    { centro: [-0.4, 0.9, -0.5], distancia: 16, azimut: 28, elevacion: 20, fov: 30 },   // plano 3
  secreto: { centro: [0, 1.3, -1], distancia: 10, azimut: -24, elevacion: 2, fov: 34 },    // plano 4
  maestro: { centro: [0.4, 1.7, -3], distancia: 12.5, azimut: 8, elevacion: 5, fov: 30 }, // planos 5 y 6
  maqueta: { centro: [0, 0.42, 0], distancia: 5.6, azimut: 14, elevacion: 12, fov: 26 },  // viñeta 1
  lista:   { centro: [0, 1.65, 0], distancia: 12.5, azimut: 0, elevacion: 13, fov: 30 }     // viñeta 2
};
export function camara(esc, a, b = a, f = 0) {
  const g = (n) => Array.isArray(a[n]) ? a[n].map((v, i) => U.lerp(v, b[n][i], f)) : U.lerp(a[n], b[n], f);
  esc.orbita({ centro: g('centro'), distancia: g('distancia'), azimut: g('azimut'), elevacion: g('elevacion'), fov: g('fov') });
}

// ---------- texto ----------
// Tarjeta de papel con borde de tinta. lineas admite [r]…[/r] (rojo: solo años/datos). t0 < 0 = visible desde el fotograma 0.
export function tarjeta(ctx, t, lineas, { y = 300, size = 72, t0 = -1 } = {}) {
  lineas = [].concat(lineas); size = Math.max(48, size);
  const p = U.easeOut(cl((t - t0) / 0.25)); if (p <= 0) return;
  ctx.save(); ctx.font = `900 ${size}px ${F()}`;
  const tw = Math.max(...lineas.map((l) => ctx.measureText(l.replace(/\[\/?r\]/g, '')).width));
  if (tw > 880) size = Math.max(48, Math.floor(size * 880 / tw));
  const w = Math.min(960, Math.min(tw, 880) + 76), h = size * (1.18 * lineas.length + 0.45);
  y = Math.max(250, Math.min(1570 - h, y));
  ctx.globalAlpha = p; ctx.translate(0, (1 - p) * 24);
  ctx.shadowColor = 'rgba(40,25,10,0.3)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6;
  ctx.fillStyle = PAPEL; ctx.beginPath(); ctx.roundRect(540 - w / 2, y, w, h, 18); ctx.fill(); ctx.shadowColor = 'transparent';
  ctx.strokeStyle = TINTA; ctx.lineWidth = 4; ctx.stroke();
  overlay.texto(ctx, { lineas, size, y: y + size * 0.3, sombra: false, alpha: p });
  ctx.restore();
}
// Año grande en rojo, centrado en (x, y). p 0..1 = se estampa.
export function anio(ctx, texto, x, y, size, p = 1, { color = ROJO } = {}) {
  if (p <= 0) return; const s = 1 + 0.5 * Math.pow(1 - cl(p), 2);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= cl(p * 4);
  ctx.font = `900 ${Math.max(72, size)}px ${F()}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.strokeStyle = PAPEL; ctx.lineWidth = size * 0.14; ctx.strokeText(texto, 0, 0); ctx.fillStyle = color; ctx.fillText(texto, 0, 0);
  ctx.restore();
}

// ---------- iconos 2D en tinta. (x, y) = centro, s = tamaño, p = aparición 0..1 ----------
function icono(ctx, x, y, s, p, rot, dibujo) {
  if (p <= 0) return; const e = U.easeBack(cl(p));
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s / 400 * e, s / 400 * e); ctx.globalAlpha *= cl(p * 4);
  ctx.strokeStyle = TINTA; ctx.fillStyle = TINTA; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = 14; dibujo(ctx); ctx.restore();
}
const linea = (c, ...pts) => { c.beginPath(); c.moveTo(pts[0], pts[1]); for (let i = 2; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.stroke(); };
// espada dentro de su vaina (sin hoja a la vista)
export function espadaEnVaina(ctx, x, y, s, p = 1, rot = -0.5) {
  icono(ctx, x, y, s, p, rot, (c) => {
    c.beginPath(); c.moveTo(-75, -16); c.quadraticCurveTo(60, -34, 200, -4); c.quadraticCurveTo(205, 14, 188, 20); c.quadraticCurveTo(60, -2, -75, 18); c.closePath(); c.fill();   // vaina
    c.beginPath(); c.roundRect(-96, -34, 18, 68, 7); c.fill();                                   // guarda
    c.fillStyle = PAPEL; c.lineWidth = 10; c.beginPath(); c.roundRect(-198, -17, 100, 34, 10); c.fill(); c.stroke(); // empuñadura
    c.lineWidth = 6; for (let i = 0; i < 4; i++) linea(c, -186 + i * 23, -15, -168 + i * 23, 15);
    c.strokeStyle = PAPEL; c.lineWidth = 8; linea(c, -20, -24, -22, 9); linea(c, 6, -26, 4, 7);
  });
}
export function arco(ctx, x, y, s, p = 1, rot = 0) {
  icono(ctx, x, y, s, p, rot, (c) => {
    c.lineWidth = 20; c.beginPath(); c.moveTo(-60, -190); c.bezierCurveTo(30, -175, 95, -90, 62, -22); c.lineTo(52, 0); c.lineTo(62, 22); c.bezierCurveTo(95, 90, 30, 175, -60, 190); c.stroke();
    c.lineWidth = 6; linea(c, -60, -190, -60, 190);
    c.lineWidth = 10; linea(c, -130, 0, 130, 0); c.beginPath(); c.moveTo(165, 0); c.lineTo(125, -22); c.lineTo(125, 22); c.closePath(); c.fill();
    for (const dx of [-130, -108]) { linea(c, dx, 0, dx - 25, -22); linea(c, dx, 0, dx - 25, 22); }
  });
}
// mosquete antiguo (sin disparo ni humo). cadena 0..1: eslabones que lo atan a una argolla en el suelo
export function mosquete(ctx, x, y, s, p = 1, cadena = 0) {
  icono(ctx, x, y, s, p, 0, (c) => {
    c.beginPath(); c.moveTo(-200, -6); c.lineTo(-90, -22); c.lineTo(-40, -22); c.lineTo(-40, 14); c.lineTo(-95, 16); c.lineTo(-185, 62); c.quadraticCurveTo(-215, 45, -200, -6); c.fill(); // culata
    c.fillRect(-45, -22, 245, 16); c.fillRect(-45, -4, 165, 12); c.fillRect(186, -32, 8, 12);
    c.lineWidth = 8; c.beginPath(); c.arc(-48, 24, 18, 0, Math.PI); c.stroke(); linea(c, -55, -26, -68, -48, -48, -46);
    if (cadena > 0) {
      const n = 8; c.lineWidth = 8; for (let i = 0; i < n; i++) { if (i / n >= cadena) break; c.beginPath(); c.ellipse(40 + i * 3, 16 + i * 23, i % 2 ? 7 : 14, 17, 0, 0, Math.PI * 2); c.stroke(); }
      if (cadena >= 1) { c.lineWidth = 12; linea(c, -10, 212, 140, 212); c.beginPath(); c.arc(64, 205, 18, 0, Math.PI * 2); c.stroke(); }
    }
  });
}
// «chis»: boca y dedo índice vertical sobre los labios, en un disco de papel
export function dedoLabios(ctx, x, y, s, p = 1) {
  icono(ctx, x, y, s, p, 0, (c) => {
    c.fillStyle = PAPEL; c.beginPath(); c.arc(0, 0, 200, 0, Math.PI * 2); c.fill(); c.stroke();
    c.lineWidth = 11; c.beginPath(); c.moveTo(-100, -40); c.quadraticCurveTo(-50, -85, 0, -58); c.quadraticCurveTo(50, -85, 100, -40); c.quadraticCurveTo(0, 30, -100, -40); c.stroke(); linea(c, -92, -40, 92, -40);
    c.fillStyle = PAPEL; c.beginPath(); c.roundRect(-30, -120, 60, 225, 30); c.fill(); c.stroke();             // índice
    c.beginPath(); c.roundRect(-70, 68, 145, 92, 36); c.fill(); c.stroke();                                    // puño
    c.lineWidth = 8; linea(c, 28, 74, 28, 108); linea(c, -68, 112, 20, 124); c.beginPath(); c.arc(0, -90, 17, Math.PI, 0); c.stroke();
  });
}
// piedra-inscripción con renglones; el año va en rojo (pAnio)
export function piedra(ctx, x, y, s, p = 1, pAnio = p) {
  icono(ctx, x, y, s, p, 0, (c) => {
    c.fillStyle = '#C9C2B4'; c.beginPath(); c.moveTo(-150, 180); c.lineTo(-140, -110); c.quadraticCurveTo(0, -225, 140, -110); c.lineTo(150, 180); c.closePath(); c.fill(); c.stroke();
    c.lineWidth = 10; linea(c, -175, 180, 175, 180); c.lineWidth = 7; for (let j = 0; j < 3; j++) for (let i = 0; i < 6; i++) linea(c, -95 + i * 38, 30 + j * 45, -78 + i * 38, 30 + j * 45 + (i % 2) * 8);
  });
  anio(ctx, '1509', x, y - s * 0.12, s * 0.27, pAnio);
}
// hoja de calendario con 1879
export function calendario(ctx, x, y, s, p = 1, pAnio = p) {
  icono(ctx, x, y, s, p, 0.04, (c) => {
    c.fillStyle = '#FFFDF8'; c.beginPath(); c.roundRect(-190, -150, 380, 320, 18); c.fill(); c.stroke();
    c.fillStyle = TINTA; c.fillRect(-190, -150, 380, 70); c.strokeStyle = PAPEL; c.lineWidth = 16; for (const dx of [-110, 110]) linea(c, dx, -165, dx, -120);
  });
  anio(ctx, '1879', x, y + s * 0.1, s * 0.32, pAnio);
}
// sello redondo de tinta roja con un año (1613 / 1657)
export function selloAnio(ctx, texto, x, y, r, p, rot = -0.08) {
  if (p <= 0) return; const s = 1 + 0.45 * Math.pow(1 - cl(p), 2);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha *= cl(p * 4);
  ctx.fillStyle = PAPEL; ctx.strokeStyle = ROJO; ctx.lineWidth = r * 0.08; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.lineWidth = r * 0.025; ctx.beginPath(); ctx.arc(0, 0, r * 0.86, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
  anio(ctx, texto, x, y, r * 0.6, p);
}
// pergamino «Desarme total» con casilla vacía; el pincel se acerca (p 0..1) y no llega a escribir
export function desarme(ctx, x, y, p = 1, pincel = 0) {
  if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = cl(p * 3); ctx.translate(x, y + (1 - U.easeOut(cl(p))) * 40);
  ctx.fillStyle = '#FBF6EA'; ctx.strokeStyle = TINTA; ctx.lineWidth = 5; ctx.beginPath(); ctx.roundRect(-340, -330, 680, 660, 10); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#7A5236'; for (const yy of [-352, 318]) { ctx.beginPath(); ctx.roundRect(-375, yy, 750, 34, 17); ctx.fill(); }
  ctx.fillStyle = TINTA; ctx.font = `900 76px ${F()}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('Desarme total', 0, -210);
  ctx.lineWidth = 9; ctx.setLineDash([34, 22]); ctx.strokeRect(-150, -70, 300, 300); ctx.setLineDash([]);
  if (pincel > 0) { // baja hacia la casilla, se queda a un dedo y se retira un poco
    const q = U.easeInOut(cl(pincel / 0.6)) - 0.25 * U.easeInOut(cl((pincel - 0.7) / 0.3));
    ctx.translate(U.lerp(330, 70, q), U.lerp(-60, 50, q)); ctx.rotate(0.6);
    ctx.fillStyle = '#B98D5C'; ctx.beginPath(); ctx.roundRect(-14, -270, 28, 220, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = TINTA; ctx.beginPath(); ctx.moveTo(-20, -55); ctx.quadraticCurveTo(-24, 0, 0, 40); ctx.quadraticCurveTo(24, 0, 20, -55); ctx.fill();
  }
  ctx.restore();
}
// «¿?» a pincel en tinta, centrado en (x, y)
export function duda(ctx, x, y, size, p) {
  if (p <= 0) return;
  for (const [ch, dx, q] of [['¿', -0.3, cl(p * 2)], ['?', 0.3, cl(p * 2 - 1)]]) if (q > 0) H2.kanji(ctx, ch, x + dx * size, y, size, { prog: q, color: TINTA, filas: 8 });
}
// manita que sostiene un papel con renglones distintos (variante 0 | 1). dir 1 = entra por la izquierda
export function manita(ctx, x, y, s, p, variante = 0) {
  const d = variante ? -1 : 1;
  icono(ctx, x - d * (1 - cl(p)) * 120, y, s, p, d * -0.07, (c) => {
    c.fillStyle = '#FFFDF8'; c.lineWidth = 10; c.beginPath(); c.roundRect(-140, -200, 280, 300, 8); c.fill(); c.stroke();
    c.lineWidth = 12; for (let j = 0; j < 5; j++) { const yy = -150 + j * 45; if (variante) { c.beginPath(); c.moveTo(-95, yy); for (let i = 1; i <= 8; i++) c.lineTo(-95 + i * 23, yy + (i % 2 ? -10 : 0)); c.stroke(); } else linea(c, -95, yy, j % 2 ? 40 : 95, yy); }
    c.fillStyle = PAPEL; c.beginPath(); c.roundRect(-70, 55, 140, 150, 40); c.fill(); c.stroke();                       // palma
    c.beginPath(); c.roundRect(-d * 112 - 24, 20, 48, 125, 24); c.fill(); c.stroke();                                    // pulgar sobre el papel
    c.lineWidth = 8; for (let j = 0; j < 3; j++) linea(c, d * 70, 85 + j * 32, d * 20, 88 + j * 32);
  });
}

// ---------- viñetas del rollo (1..6). s = segundos desde que entra su plano (8..12 → viñetas 2..6; plano 7 → 1) ----------
// vineta(env, i, s) → función (c) para rollo.dibujar; pinta a 1080×1920, arte entre y 600 y 1450 (la tarjeta va encima, y≈430).
export function vineta(env, i, s) {
  const { esc, W } = env;
  return (c) => {
    if (i === 1) {
      W.ver('dojo', 'maqueta'); camara(esc, CAM.maqueta); esc.dibujar(c, { vineta: false });
      c.save(); c.fillStyle = 'rgba(244,239,230,0.95)'; c.strokeStyle = TINTA; c.lineWidth = 5; c.beginPath(); c.roundRect(150, 635, 780, 250, 24); c.fill(); c.stroke(); c.restore(); // «dentro» del almacén
      espadaEnVaina(c, 360, 760, 360, cl((s - 0.3) / 0.3)); arco(c, 750, 760, 220, cl((s - 0.55) / 0.3));
      piedra(c, 540, 1300, 300, cl((s - 1.0) / 0.3), cl((s - 1.3) / 0.25));
    } else if (i === 2) {
      W.ver('atardecer', 'rey', 'cartel', 'fila');
      W.rey.colocar(-0.85, 1.6, 0); W.rey.aplicarPose(env.P.neutra); W.cartel.colocar(0.1, 1.6, 0); W.cartel.pop(1);
      W.marchar({ z0: -2.0, x0: 0.45, rumbo: 0, n: 3 + 3 * U.prog(s, 0.4, 1.8), sep: [1.0, 1.4] });
      H3.sombraExterior(esc, 0, 0); camara(esc, CAM.lista); esc.dibujar(c);
    } else if (i === 3) {
      espadaEnVaina(c, 540, 750, 720, cl((s - 0.1) / 0.3), -0.3); calendario(c, 540, 1180, 440, cl((s - 0.5) / 0.3), cl((s - 0.85) / 0.25));
    } else if (i === 4) {
      mosquete(c, 540, 790, 760, cl((s - 0.1) / 0.3), cl((s - 0.5) / 0.6));
      selloAnio(c, '1613', 330, 1290, 150, cl((s - 1.0) / 0.25)); selloAnio(c, '1657', 750, 1290, 150, cl((s - 1.45) / 0.25), 0.09);
    } else if (i === 5) {
      desarme(c, 540, 1040, cl((s + 0.2) / 0.3), cl((s - 0.5) / 1.8));
    } else if (i === 6) {
      rollo.marcoVacio(c, VENTANA.x, 620, VENTANA.w, 380, cl(s / 1.0), 6);
      duda(c, 540, 815, 260, cl((s - 0.5) / 0.7));
      manita(c, 320, 1230, 380, cl((s - 0.9) / 0.35), 0); manita(c, 760, 1230, 380, cl((s - 1.1) / 0.35), 1);
    }
  };
}
// Rollo abierto en la viñeta `i` (1..6) a los `t` s del plano; si cambia = true, entra deslizando desde la anterior en 0,25 s.
export function rolloEn(env, i, t, { cambia = true, sAnterior = 3, abierto = 1 } = {}) {
  const { ctx } = env, v = [];
  const av = cambia && i > 1 ? (i - 2) + rollo.avance(t, [0]) : i - 1;
  if (av < i - 1) v[i - 2] = vineta(env, i - 1, sAnterior);
  v[i - 1] = vineta(env, i, t);
  ctx.fillStyle = '#2B2019'; ctx.fillRect(0, 0, 1080, 1920);   // mesa oscura tras el rollo
  rollo.dibujar(ctx, { abierto, avance: av, vinetas: v });
}
