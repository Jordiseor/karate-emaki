// Assets de la pieza «ma-ai»: pareja alta/baja, círculo de alcance, línea del suelo, huellas y capa 2D. Determinista.
import * as THREE from '../../../../animacion/3d/lib/three.module.min.js';
import { crearEscenario, util as U } from '../../../../animacion/3d/escenario.js';
import { Karateka3D, cargarPoses, mezclar, MEDIDAS } from '../../../../animacion/3d/karateka3d.js';
import { overlay } from '../../../../animacion/3d/overlay2d.js';
import { CINTURON_AKA, CINTURON_AO } from '../../../../animacion/3d/kumite3d.js';
export { THREE, U, mezclar, overlay };

export const ROJO = '#C8102E', TINTA = '#1A1A1A', PAPEL = '#F4EFE6';
export const ESCALA_B = 0.84;                       // B (ao) más bajo; misma cara y gi

// Karateka escalado. aplicarPose() de la biblioteca apoya los pies suponiendo escala 1: aquí se corrige.
export class KaratekaBajo extends Karateka3D {
  constructor(o = {}, s = ESCALA_B) { super(o); this.s = s; this.raiz.scale.setScalar(s); this.raiz.updateMatrixWorld(true); }
  aplicarPose(p, op = {}) {
    super.aplicarPose(p, Object.assign({}, op, { suelo: false, ancla: null, inclinar: 0 }));
    const s = this.s || 1;
    if (op.suelo !== false) {
      let min = Infinity;
      for (const L of ['I', 'D']) for (const q of ['talon', 'punta']) min = Math.min(min, this.punto(q + L).y);
      this.j.cadera.position.y -= min / s; this.raiz.updateMatrixWorld(true);
    }
    if (op.ancla) {
      const w = this.punto('tobillo' + op.ancla.pie);
      this.raiz.position.x += op.ancla.x - w.x; this.raiz.position.z += op.ancla.z - w.z; this.raiz.updateMatrixWorld(true);
    }
    this._colas(op.cinta); this._sombras(); this._apoyo = this.apoyo();
    if (op.inclinar) this.inclinar(op.inclinar);
    return this;
  }
}

export function iniciar({ escala = 0.5 } = {}) {
  const ctx = document.getElementById('c').getContext('2d');
  const esc = crearEscenario({ escala });
  esc.escena.fog.near = 18; esc.escena.fog.far = 45;
  const sc = esc.luces.clave.shadow.camera; Object.assign(sc, { left: -3, right: 3, top: 3, bottom: -3 }); sc.updateProjectionMatrix();
  const P = cargarPoses();
  const a = new Karateka3D({ cinturon: CINTURON_AKA }), b = new KaratekaBajo({ cinturon: CINTURON_AO });
  esc.escena.add(a.raiz, b.raiz);
  return { ctx, esc, P, a, b };
}

// ---------- poses ----------
// gyaku-zuki desde guardia: f 0 = kamae, 0,4 = hanmi, 1 = kiai
export function golpe(P, f) {
  if (f <= 0) return P.kamae;
  return f < 0.4 ? mezclar(P.kamae, P['gyaku-zuki-hanmi'], f / 0.4) : mezclar(P['gyaku-zuki-hanmi'], P['gyaku-zuki-kiai'], Math.min(1, (f - 0.4) / 0.6));
}
// paso en guardia (solo piernas de paso-nivel; brazos de kamae). f 0..1 = un paso completo (sale y vuelve a kamae)
export const paso = (P, f) => mezclar(P.kamae, P['paso-nivel'], { piernas: 0.7 * Math.sin(Math.PI * U.clamp(f)), brazos: 0, tronco: 0, cabeza: 0 });

// Distancia base entre los orígenes de A y B: a D, el gyaku-zuki de A llega al cuerpo de B y el de B se queda corto.
export const D = 0.95;
// Coloca A (izquierda, mira +X) y B (derecha, mira −X) a 'dist' metros, centrados en x = cx.
// El golpe se hace con el pie trasero (D) anclado donde estaba en kamae: la cadera y el pie delantero avanzan.
export function poner(k, P, pose, x, z = 0, rumbo = 90) {
  k.colocar(x, z, rumbo).aplicarPose(P.kamae);
  if (pose === P.kamae) return k;
  const t = k.punto('tobilloD');
  return k.aplicarPose(pose, { ancla: { pie: 'D', x: t.x, z: t.z } });
}
export function pareja({ a, b, P }, { dist = D, cx = 0, cz = 0, poseA = P.kamae, poseB = P.kamae } = {}) {
  poner(a, P, poseA, cx - dist / 2, cz, 90); poner(b, P, poseB, cx + dist / 2, cz, -90);
}
// Punto del suelo bajo el tobillo delantero en guardia (centro del círculo). Llamar con el karateka en kamae.
export const pieDelantero = (k) => { const p = k.punto('tobillo' + k.pieDelantero()); p.y = 0; return p; };
// Radios (m) para la distancia D, medidos desde el pie delantero: el de A cubre a B; el de B no llega a A.
export const RADIO_A = 0.9, RADIO_B = 0.45;

// ---------- suelo ----------
const plano = (color, alfa) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity: alfa, depthWrite: false, toneMapped: false, fog: false, side: THREE.DoubleSide });
function tumbada(geo, mat, y, orden) { const m = new THREE.Mesh(geo, mat); m.rotation.x = -Math.PI / 2; m.position.y = y; m.renderOrder = orden; return m; }

// Círculo/sector de alcance. poner(centro, radio, { alfa, angulo (°; 360 = disco), rumbo (° como karateka), grosor })
export function crearAlcance(esc) {
  const g = new THREE.Group(); esc.escena.add(g);
  const disco = tumbada(new THREE.BufferGeometry(), plano(ROJO, 0.2), 0.008, 2), borde = tumbada(new THREE.BufferGeometry(), plano(ROJO, 1), 0.01, 3);
  g.add(disco, borde);
  let clave = '';
  return {
    raiz: g,
    poner(c, radio, { alfa = 1, angulo = 360, rumbo = 90, grosor = 0.035 } = {}) {
      g.visible = radio > 0.02 && alfa > 0.01; if (!g.visible) return this;
      const k = [radio.toFixed(4), angulo, rumbo, grosor].join();
      if (k !== clave) {
        clave = k; const an = angulo * Math.PI / 180, ini = (rumbo - 90) * Math.PI / 180 - an / 2;
        disco.geometry.dispose(); borde.geometry.dispose();
        disco.geometry = new THREE.CircleGeometry(radio, 96, ini, an);
        borde.geometry = new THREE.RingGeometry(Math.max(0.001, radio - grosor), radio, 96, 1, ini, an);
      }
      g.position.set(c.x, 0, c.z); disco.material.opacity = 0.2 * alfa; borde.material.opacity = alfa;
      return this;
    }
  };
}
// Línea roja en la tarima, perpendicular al eje A-B. poner(x, z, { largo, ancho, alfa, crecer })
export function crearLinea(esc) {
  const m = tumbada(new THREE.PlaneGeometry(1, 1), plano(ROJO, 1), 0.012, 4); esc.escena.add(m);
  return { raiz: m, poner(x = 0, z = 0, { largo = 2.2, ancho = 0.055, alfa = 1, crecer = 1 } = {}) {
    m.position.x = x; m.position.z = z; m.scale.set(ancho, largo * Math.max(0.001, crecer), 1); m.material.opacity = alfa; return this; } };
}
// Un «paso» dibujado: huella tenue en 'desde', trazo discontinuo y huella llena en 'hacia'. poner(desde, hacia, p 0..1, alfa)
export function crearPaso(esc) {
  const g = new THREE.Group(); esc.escena.add(g);
  const forma = new THREE.Shape(); forma.absellipse(0, 0.035, 0.075, 0.11, 0, Math.PI * 2);
  const talon = new THREE.Shape(); talon.absellipse(0, -0.115, 0.052, 0.058, 0, Math.PI * 2);
  const geo = new THREE.ShapeGeometry([forma, talon], 32);
  const huella = (alfa) => { const h = new THREE.Group(); h.add(tumbada(geo, plano(ROJO, alfa), 0.014, 5)); h.scale.setScalar(1.25); g.add(h); return h; };
  const ini = huella(0.45), fin = huella(1);
  const rayas = Array.from({ length: 14 }, () => { const r = tumbada(new THREE.PlaneGeometry(0.05, 0.08), plano(ROJO, 0.9), 0.013, 5), h = new THREE.Group(); h.add(r); g.add(h); return h; });
  return { raiz: g, poner(desde, hacia, p = 1, alfa = 1) {
    g.visible = p > 0 && alfa > 0; if (!g.visible) return this;
    const dx = hacia.x - desde.x, dz = hacia.z - desde.z, L = Math.hypot(dx, dz), ang = Math.atan2(dx, dz) + Math.PI;
    const pon = (o, f) => { o.position.set(desde.x + dx * f, 0, desde.z + dz * f); o.rotation.y = ang; };
    pon(ini, 0); pon(fin, U.clamp(p)); fin.visible = p > 0.05;
    rayas.forEach((r, i) => { const d = 0.2 + i * 0.13; r.visible = d < L * U.clamp(p) - 0.2; pon(r, d / L); });
    g.traverse((m) => { if (m.isMesh) m.material.opacity = alfa * (m.parent === ini ? 0.45 : 1); });
    return this;
  } };
}

// ---------- figura ----------
// Ilumina en rojo SOLO brazos y piernas (f 0..1).
export function iluminar(k, f) {
  if (!k._lim) {
    k._lim = [];
    for (const n of ['hombroI', 'hombroD', 'piernaI', 'piernaD']) k.j[n].traverse((m) => { if (m.isMesh) { m.material = m.material.clone(); k._lim.push({ m, c: m.material.color.clone() }); } });
  }
  const rojo = new THREE.Color(ROJO);
  for (const { m, c } of k._lim) { m.material.color.copy(c).lerp(rojo, f * 0.9); if (m.material.emissive) { m.material.emissive.copy(rojo); m.material.emissiveIntensity = 0.35 * f; } }
}
// Fondo papel plano (plano 8): quita tarima y paredes; el fondo queda #F4EFE6. Dibujar con { vineta:false }.
export function modoPapel(esc, si = true) {
  if (!esc._dojo) esc._dojo = { fondo: esc.escena.background, mallas: esc.escena.children.filter((m) => m.isMesh && m.geometry.type === 'PlaneGeometry' && m.geometry.parameters.width >= 12) };
  esc._dojo.mallas.forEach((m) => { m.visible = !si; });
  esc.escena.background = si ? new THREE.Color(PAPEL) : esc._dojo.fondo;
}

// ---------- cámaras ----------
export const CAM = {
  // cenital del reel: A izquierda (algo más abajo), B derecha
  cenital: { centro: [0, 0.55, 0], distancia: 8.4, azimut: -26, elevacion: 58, fov: 27 },
  // hueco entre puño de B y A (plano 4)
  hueco: { centro: [-0.15, 0.75, 0], distancia: 6.6, azimut: -6, elevacion: 52, fov: 27 },
  // mitad de pantalla partida (plano 6) y plano 7
  mitad: { centro: [0, 1.15, 0], distancia: 11.5, azimut: -18, elevacion: 55, fov: 27 },
  tres4: { centro: [0, 0.95, 0], distancia: 8.2, azimut: 14, elevacion: 8, fov: 27 }
};
export function camara(esc, a, b = a, f = 0) {
  const l = (x, y) => x + (y - x) * f;
  esc.orbita({ centro: a.centro.map((v, i) => l(v, b.centro[i])), distancia: l(a.distancia, b.distancia), azimut: l(a.azimut, b.azimut), elevacion: l(a.elevacion, b.elevacion), fov: l(a.fov, b.fov) });
}
// Renderiza y coloca la franja central (1080×960) en la mitad superior (i=0) o inferior (i=1).
export function mitad(ctx, esc, i) {
  esc.renderer.render(esc.escena, esc.camara);
  ctx.drawImage(esc.lienzoGL, 0, esc.h / 4, esc.w, esc.h / 2, 0, i * 960, 1080, 960);
}

// ---------- 2D ----------
export const texto = (ctx, lineas, o = {}) => overlay.texto(ctx, Object.assign({ lineas, size: 84, y: 290 }, o));
// «?» rojo que late
export function interrogacion(ctx, x, y, t, { size = 220, alfa = 1 } = {}) {
  const s = size * (1 + 0.1 * Math.max(0, Math.sin(t * Math.PI * 3)));
  ctx.save(); ctx.globalAlpha = alfa; ctx.font = `900 ${s}px ${window.EMAKI.marca.fuente.titulo}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.lineWidth = s * 0.1; ctx.lineJoin = 'round'; ctx.strokeStyle = PAPEL; ctx.strokeText('?', x, y); ctx.fillStyle = ROJO; ctx.fillText('?', x, y); ctx.restore();
}
// Reloj de tinta sin cifras; vueltas = giro de la aguja (vueltas completas)
export function reloj(ctx, x, y, vueltas, { r = 80, alfa = 1 } = {}) {
  ctx.save(); ctx.globalAlpha = alfa; ctx.translate(x, y); ctx.fillStyle = PAPEL; ctx.strokeStyle = TINTA; ctx.lineWidth = r * 0.13; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -r * 1.05); ctx.lineTo(0, -r * 1.3); ctx.stroke();
  const a = vueltas * Math.PI * 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(a) * r * 0.66, -Math.cos(a) * r * 0.66); ctx.stroke();
  ctx.restore();
}
// Destello rojo breve (p 0..1)
export function destello(ctx, x, y, p, { r = 130 } = {}) {
  if (p <= 0 || p >= 1) return;
  ctx.save(); ctx.translate(x, y); ctx.strokeStyle = ROJO; ctx.lineWidth = 16 * (1 - p) + 3; ctx.lineCap = 'round'; ctx.globalAlpha = 1 - p * p;
  for (let i = 0; i < 9; i++) { const a = i * Math.PI * 2 / 9, d = r * (0.3 + p * 0.7); ctx.beginPath(); ctx.moveTo(Math.cos(a) * d, Math.sin(a) * d); ctx.lineTo(Math.cos(a) * (d + r * 0.35), Math.sin(a) * (d + r * 0.35)); ctx.stroke(); }
  ctx.restore();
}
// Flecha roja 2D que crece
export function flecha(ctx, x0, y0, x1, y1, p = 1, ancho = 22) {
  if (p <= 0) return;
  const x = x0 + (x1 - x0) * p, y = y0 + (y1 - y0) * p, a = Math.atan2(y1 - y0, x1 - x0);
  ctx.save(); ctx.strokeStyle = ctx.fillStyle = ROJO; ctx.lineWidth = ancho; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x, y); ctx.stroke(); ctx.translate(x, y); ctx.rotate(a);
  ctx.beginPath(); ctx.moveTo(ancho * 1.8, 0); ctx.lineTo(-ancho * 0.6, -ancho * 1.4); ctx.lineTo(-ancho * 0.6, ancho * 1.4); ctx.fill(); ctx.restore();
}
// Sello de papel pequeño con letra mínima (48 px), dentro de la zona segura. p 0..1 entrada
export function sello(ctx, lineas, p, { y = 1400 } = {}) {
  if (p <= 0) return;
  ctx.save(); ctx.font = `600 48px ${window.EMAKI.marca.fuente.titulo}`;
  const w = Math.max(...lineas.map((l) => ctx.measureText(l).width)) + 70, h = lineas.length * 60 + 44, s = 1 + (1 - p) * 0.25;
  ctx.translate(540, y + h / 2); ctx.scale(s, s); ctx.rotate(-0.025); ctx.globalAlpha = U.clamp(p * 2);
  ctx.shadowColor = 'rgba(40,25,10,0.3)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8; ctx.fillStyle = PAPEL; ctx.fillRect(-w / 2, -h / 2, w, h);
  ctx.shadowColor = 'transparent'; ctx.fillStyle = TINTA; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lineas.forEach((l, i) => ctx.fillText(l, 0, (i - (lineas.length - 1) / 2) * 60));
  ctx.restore();
}
