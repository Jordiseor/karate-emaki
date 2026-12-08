// Assets propios de la pieza «Sensei: nacido antes». Sobre animacion/3d, sin modificarlo.
// import * as S from './sensei.js'   (todo determinista: el estado sale de p 0..1 o t)
import { THREE } from '../../../../animacion/3d/historia3d.js';
import { Karateka3D, mezclar } from '../../../../animacion/3d/karateka3d.js';
import * as H2 from '../../../../animacion/3d/historia2d.js';
export const TINTA = '#1A1A1A', ROJO = '#C8102E', PAPEL = '#F4EFE6', GRIS = '#8A847A';
const cl = (x) => Math.max(0, Math.min(1, x)), ease = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
const prog = (t, a, b) => cl((t - a) / (b - a));

// Fondo papel #F4EFE6 (sin madera). Llamar una vez tras crearEscenario({ escala:0.5, fondo:'degradado' }).
export function fondoPapel(esc) {
  const c = new THREE.Color(PAPEL); esc.escena.background = c; esc.escena.fog = new THREE.Fog(c, 30, 70);
  esc.escena.traverse((m) => { if (m.isMesh && m.geometry?.type === 'PlaneGeometry' && m.geometry.parameters.width === 24) { m.material.map = null; m.material.color.set('#FFF9EE'); m.material.roughness = 1; m.material.needsUpdate = true; } });
  return esc;
}

// ---- Kanji 2D (capa sobre el 3D). x,y = centro; size px (>=200 en grandes). p 0..1 = trazado a pincel ----
// palabra(ctx,'先生',x,y,size,{p, rojoPrimero:true, alfa1, alfa2, sep, y1,y2})
//   dibuja 先 y 生 por separado: 先 en ROJO (si rojoPrimero) y 生 en tinta; alfa por carácter; sep = separación entre centros (px, por defecto size*0.95);
//   dy1/dy2 = desplazamientos verticales (plano 3: 先 sube; plano 4: 生 al centro).
export function palabra(ctx, txt, x, y, size, o = {}) {
  const [a, b] = [...txt]; const sep = o.sep ?? size * 0.95, p = o.p ?? 1;
  const c1 = o.rojoPrimero === false ? TINTA : ROJO;
  ctx.save();
  ctx.globalAlpha = o.alfa1 ?? 1; H2.kanji(ctx, a, x - sep / 2, y + (o.dy1 || 0), size * (o.k1 ?? 1), { prog: Math.min(1, p * 2), color: c1 });
  ctx.globalAlpha = o.alfa2 ?? 1; if (b) H2.kanji(ctx, b, x + sep / 2, y + (o.dy2 || 0), size * (o.k2 ?? 1), { prog: cl(p * 2 - 1), color: TINTA });
  ctx.restore();
}
// Palabra de 2 kanji con el 先 rojo: 先輩 / 後輩 (後輩 todo tinta: rojoPrimero:false)
export const sempai = (ctx, x, y, size, p, o = {}) => palabra(ctx, '先輩', x, y, size, Object.assign({ p }, o));
export const kohai = (ctx, x, y, size, p, o = {}) => palabra(ctx, '後輩', x, y, size, Object.assign({ p, rojoPrimero: false }, o));

// Signo de interrogación que rebota (plano 1). t en s; (x,y) centro.
export function interrogacion(ctx, t, x, y, size = 260, o = {}) {
  const u = Math.max(0, t - (o.t0 ?? 0)); const bote = Math.abs(Math.sin(u * 5.5)) * Math.exp(-u * 0.6) * 90;
  ctx.save(); ctx.translate(x, y - bote); ctx.rotate(Math.sin(u * 3) * 0.08); ctx.fillStyle = o.color || ROJO; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `700 ${size}px "Inter","Helvetica Neue",Arial,sans-serif`; ctx.fillText('?', 0, 0); ctx.restore();
}

// Trazo rojo curvo entre dos puntos (plano 7: enlaza los dos 先). p 0..1
export function trazoRojo(ctx, a, b, p, o = {}) {
  const [x0, y0] = a, [x1, y1] = b, cx = o.cx ?? (x0 + x1) / 2 + (o.curva ?? 160), cy = o.cy ?? (y0 + y1) / 2;
  ctx.save(); ctx.strokeStyle = o.color || ROJO; ctx.lineWidth = o.grosor ?? 14; ctx.lineCap = 'round'; ctx.setLineDash([]);
  const n = 40, m = Math.floor(n * cl(p)); ctx.beginPath();
  for (let i = 0; i <= m; i++) { const s = i / n, q = 1 - s; const px = q * q * x0 + 2 * q * s * cx + s * s * x1, py = q * q * y0 + 2 * q * s * cy + s * s * y1; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
  ctx.stroke(); ctx.restore();
}
export const flechaRoja = (ctx, a, b, p, o = {}) => { // línea recta con punta (plano 9)
  const [x0, y0] = a, [x1, y1] = b, q = ease(p), x = x0 + (x1 - x0) * q, y = y0 + (y1 - y0) * q; if (p <= 0) return;
  ctx.save(); ctx.strokeStyle = ctx.fillStyle = ROJO; ctx.lineWidth = o.grosor ?? 14; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x, y); ctx.stroke();
  const an = Math.atan2(y1 - y0, x1 - x0), L = 46; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - L * Math.cos(an - 0.5), y - L * Math.sin(an - 0.5)); ctx.lineTo(x - L * Math.cos(an + 0.5), y - L * Math.sin(an + 0.5)); ctx.closePath(); ctx.fill(); ctx.restore();
};
// Cadena de eslabones: línea tinta entre puntos de pantalla pts=[[x,y],…], p 0..1 (plano 10; metáfora)
export function cadena(ctx, pts, p, o = {}) {
  ctx.save(); ctx.strokeStyle = o.color || TINTA; ctx.lineWidth = o.grosor ?? 10; ctx.lineCap = 'round'; ctx.setLineDash([26, 16]);
  const n = pts.length - 1, f = cl(p) * n;
  for (let i = 0; i < n; i++) { const u = cl(f - i); if (u <= 0) break; const [x0, y0] = pts[i], [x1, y1] = pts[i + 1]; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u); ctx.stroke(); }
  ctx.restore();
}

// Siluetas planas 2D sin rostro (plano 6). tipo 'medico' (bata + cruz) | 'profesor' (pizarra). (x,y) = pies; alto px; p = pop 0..1
export function silueta2D(ctx, tipo, x, y, alto, p = 1, o = {}) {
  if (p <= 0) return; const s = alto / 400, e = 0.6 + 0.4 * ease(p);
  ctx.save(); ctx.globalAlpha = cl(p * 2); ctx.translate(x, y); ctx.scale(s * e, s * e); ctx.fillStyle = TINTA;
  ctx.beginPath(); ctx.arc(0, -330, 48, 0, 7); ctx.fill();                                        // cabeza lisa
  ctx.beginPath(); ctx.moveTo(-70, -270); ctx.quadraticCurveTo(0, -300, 70, -270); ctx.lineTo(85, -90); ctx.lineTo(-85, -90); ctx.closePath(); ctx.fill(); // torso
  ctx.fillRect(-60, -95, 50, 95); ctx.fillRect(10, -95, 50, 95);                                  // piernas
  ctx.fillStyle = PAPEL;
  if (tipo === 'medico') { ctx.fillRect(-8, -230, 16, 70); ctx.fillRect(-35, -203, 70, 16); }      // cruz de bata (en papel)
  else { ctx.strokeStyle = PAPEL; ctx.lineWidth = 8; ctx.strokeRect(95, -250, 150, 100); ctx.fillStyle = TINTA; ctx.fillRect(95, -250, 150, 100); ctx.strokeStyle = PAPEL; ctx.beginPath(); ctx.moveTo(115, -200); ctx.lineTo(160, -215); ctx.lineTo(205, -190); ctx.stroke(); } // pizarra
  ctx.restore();
}

// ---- Fila de alumnos con cinturones de colores (3D) ----
// crearAlumnos(esc,{cinturones:['negro','verde','blanco','naranja'], origen:[0,0], separacion:[0,-1.1] (dx,dz entre uno y el siguiente), rumbo:0, siluetaTinta:false})
//   -> a.k[i] (Karateka3D), a.colocar(i,x,z,rumbo), a.pose(i,pose), a.todos(P,pose) , a.visible(i,b)
// Fila lateral (plano 8-9): rumbo 90 (miran a la derecha), separación [-1.15,0] hacia atrás (a la izquierda). Alumno 0 = delantero.
export function crearAlumnos(esc, o = {}) {
  o = Object.assign({ cinturones: ['verde', 'blanco', 'naranja', 'amarillo'], origen: [0, 0], separacion: [-1.15, 0], rumbo: 90 }, o);
  const k = o.cinturones.map((c, i) => { const m = new Karateka3D({ cinturon: c, peinado: ['normal', 'corto', 'flequillo', 'mono'][i % 4] }); esc.escena.add(m.raiz); return m; });
  const a = { k,
    colocar(i, x, z, r = o.rumbo) { k[i].colocar(x, z, r); return a; },
    fila(n = k.length) { k.forEach((m, i) => { m.raiz.visible = i < n; m.colocar(o.origen[0] + o.separacion[0] * i, o.origen[1] + o.separacion[1] * i, o.rumbo); }); return a; },
    pose(i, pose, op) { k[i].aplicarPose(pose, op); return a; },
    todos(pose) { k.forEach((m) => m.aplicarPose(pose)); return a; },
    visible(i, b) { k[i].raiz.visible = b; return a; } };
  return a.fila();
}
// Sensei = karateka de la cuenta con cinturón negro (plano 1, 2, 5, 6, 11). Lleva su propia pose.
export function crearSensei(esc, o = {}) { const k = new Karateka3D({ cinturon: 'negro', ...o }); esc.escena.add(k.raiz); return k; }
