// Assets propios de «Alcance zuki» sobre animacion/3d (sin modificarlo). Determinista: todo sale de argumentos.
import { THREE } from '../../../../animacion/3d/historia3d.js';
import { mezclar } from '../../../../animacion/3d/karateka3d.js';
export const TINTA = '#1A1A1A', ROJO = '#C8102E', PAPEL = '#F4EFE6';
const cl = (x) => Math.max(0, Math.min(1, x)), ease = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const rad = Math.PI / 180;

// Fondo papel (igual que Itosu): suelo claro, sin madera.
export function fondoPapel(esc, o = {}) {
  const c = new THREE.Color(o.color || PAPEL); esc.escena.background = c; esc.escena.fog = new THREE.Fog(c, 30, 70);
  esc.escena.traverse((m) => { if (m.isMesh && m.geometry?.type === 'PlaneGeometry' && m.geometry.parameters.width === 24) { m.material.map = null; m.material.color.set(o.suelo || '#FFF9EE'); m.material.roughness = 1; m.material.needsUpdate = true; } });
  return esc;
}
// Cámara cenital probada: arriba de la pantalla = -Z del mundo (el karateka, que mira a +X, golpea hacia la derecha si rumbo 90).
// c: { centro:[x,z], altura: 5.2, fov: 26, giro: 0 (grados, gira la imagen) }
export function cenital(esc, c = {}) {
  const [cx, cz] = c.centro || [0, 0], h = c.altura ?? 5.2, g = (c.giro || 0) * rad;
  esc.mirar([cx, h, cz + 0.0001], [cx, 0, cz], c.fov ?? 26);
  const cam = esc.camara || esc.camera; if (cam) { cam.up.set(Math.sin(g) * -1, 0, -Math.cos(g)); cam.lookAt(cx, 0, cz); cam.updateMatrixWorld(); }
  return esc;
}
// ---- Regla roja de suelo (3D, en metros reales). Cero en x0, crece hacia +X (dirección del golpe con rumbo 90).
// r = crearRegla(esc, esc, { largo: 0.30, marcas: [0.10, 0.14, 0.17] }); r.colocar(x0, z, y=0.012); r.mostrar(p 0..1); r.iluminar(m|null) marca activa (metros)
export function crearRegla(esc, o = {}) {
  o = Object.assign({ largo: 0.30, marcas: [0.10, 0.14, 0.17], ancho: 0.035 }, o);
  const raiz = new THREE.Group(), mat = (c, op = 1) => new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: op, depthTest: false });
  const mBase = mat(ROJO, 0.9), mTick = mat(TINTA), mAct = mat(ROJO);
  const cinta = new THREE.Mesh(new THREE.PlaneGeometry(o.largo, o.ancho), mBase); cinta.rotation.x = -Math.PI / 2; cinta.position.set(o.largo / 2, 0, 0); cinta.renderOrder = 4; raiz.add(cinta);
  const ticks = [];
  const nT = Math.round(o.largo / 0.01);
  for (let i = 0; i <= nT; i++) { const m = i % 10 === 0 ? 0.03 : i % 5 === 0 ? 0.022 : 0.014;
    const t = new THREE.Mesh(new THREE.PlaneGeometry(0.0035, m), mTick); t.rotation.x = -Math.PI / 2; t.position.set(i * 0.01, 0.001, -o.ancho / 2 + m / 2); t.renderOrder = 5; raiz.add(t); ticks.push(t); }
  const activos = o.marcas.map((m) => { const a = new THREE.Mesh(new THREE.PlaneGeometry(0.008, o.ancho * 2.2), mAct); a.rotation.x = -Math.PI / 2; a.position.set(m, 0.002, 0); a.renderOrder = 6; a.visible = false; raiz.add(a); return a; });
  esc.escena.add(raiz);
  const r = { raiz, marcas: o.marcas, largo: o.largo, x0: 0, z0: 0,
    colocar(x, z, y = 0.012) { r.x0 = x; r.z0 = z; raiz.position.set(x, y, z); return r; },
    mostrar(p) { raiz.visible = p > 0; raiz.scale.set(Math.max(0.001, ease(p)), 1, 1); return r; },
    // enrollar: p 0 (extendida) -> 1 (recogida)
    enrollar(p) { raiz.scale.set(Math.max(0.001, 1 - ease(p)), 1, 1); raiz.visible = p < 1; return r; },
    iluminar(m) { activos.forEach((a, i) => { a.visible = m != null && Math.abs(o.marcas[i] - m) < 1e-6; }); return r; },
    // punto del mundo de una marca (m) para anclar la cifra 2D con esc.proyectar
    punto(m, dz = 0) { return V3(r.x0 + m, 0.012, r.z0 + dz); } };
  return r;
}
// ---- Punto rojo del hombro (esfera + aro). k = Karateka3D; lado 'D'|'I'. pulso(p 0..1) = latido único.
export function crearPuntoHombro(esc, k, o = {}) {
  const lado = o.lado || 'D', raiz = new THREE.Group(), radio = o.radio ?? 0.05;
  const m = new THREE.MeshBasicMaterial({ color: ROJO, depthTest: false, transparent: true });
  const s = new THREE.Mesh(new THREE.SphereGeometry(radio, 20, 14), m); s.renderOrder = 12; raiz.add(s);
  const aro = new THREE.Mesh(new THREE.RingGeometry(radio * 1.15, radio * 1.55, 32), new THREE.MeshBasicMaterial({ color: '#FFFFFF', depthTest: false, transparent: true, side: THREE.DoubleSide })); aro.renderOrder = 11; aro.rotation.x = -Math.PI / 2; raiz.add(aro);
  esc.escena.add(raiz);
  return { raiz, pos() { return k.punto('hombro' + lado).clone(); },
    actualizar(pulso = 0, alfa = 1) { const p = this.pos(); raiz.position.copy(p); aro.position.set(0, 0.02, 0);
      const e = 1 + 0.9 * Math.sin(Math.PI * cl(pulso)); raiz.scale.setScalar(e); m.opacity = alfa; aro.material.opacity = alfa; raiz.visible = alfa > 0; return this; } };
}
// ---- Trazo rojo de trayectoria. f(s) -> Vector3 para s en 0..1 (p. ej. hombro mientras el torso gira). Dibuja hasta p.
export function crearTrazo(esc, o = {}) {
  const n = o.n || 36, grosor = o.grosor ?? 0.022, raiz = new THREE.Group();
  const m = new THREE.MeshBasicMaterial({ color: o.color || ROJO, depthTest: false, transparent: true });
  const segs = []; for (let i = 0; i < n; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(grosor, grosor, 1, 8), m); c.renderOrder = 9; c.visible = false; raiz.add(c); segs.push(c); }
  esc.escena.add(raiz);
  const up = V3(0, 1, 0);
  return { raiz, dibujar(f, p, alfa = 1) { m.opacity = alfa; let prev = f(0);
    for (let i = 0; i < n; i++) { const s = (i + 1) / n, c = segs[i]; if (s > p + 1e-6 && (i / n) >= p) { c.visible = false; continue; }
      const sp = Math.min(s, p), q = f(sp), a = prev, d = q.clone().sub(a), l = d.length(); c.visible = l > 1e-5;
      if (c.visible) { c.position.copy(a).add(q).multiplyScalar(0.5); c.scale.set(1, l, 1); c.quaternion.setFromUnitVectors(up, d.normalize()); } prev = q; } } };
}
// ---- 2D (tras esc.dibujar): arco angular rojo con cifra, en pantalla. centro y puntos en pixeles (usa esc.proyectar).
// arco2D(ctx, {cx, cy, r, desde(grados pantalla, 0 = derecha, + = horario), hasta, p: 0..1, texto, tx, ty, size})
export function arco2D(ctx, o) {
  const p = cl(o.p ?? 1); if (p <= 0) return; const a0 = o.desde * rad, a1 = (o.desde + (o.hasta - o.desde) * p) * rad, ccw = a1 < a0;
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = ROJO; ctx.lineWidth = o.grosor || 12;
  ctx.beginPath(); ctx.arc(o.cx, o.cy, o.r, a0, a1, ccw); ctx.stroke();
  ctx.lineWidth = 6; ctx.setLineDash([14, 12]); ctx.globalAlpha = 0.7; ctx.beginPath(); ctx.moveTo(o.cx, o.cy); ctx.lineTo(o.cx + Math.cos(a0) * o.r * 1.25, o.cy + Math.sin(a0) * o.r * 1.25); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(o.cx, o.cy); ctx.lineTo(o.cx + Math.cos(a1) * o.r * 1.25, o.cy + Math.sin(a1) * o.r * 1.25); ctx.stroke(); ctx.restore();
  if (o.texto && p > 0.6) cifra(ctx, o.tx ?? o.cx, o.ty ?? o.cy, o.texto, o.size || 96);
}
// Cifra roja con halo de papel (legible sobre cualquier fondo).
export function cifra(ctx, x, y, texto, size = 96) {
  ctx.save(); ctx.font = `800 ${size}px ${window.EMAKI?.fuente?.sans || 'Inter, Helvetica, Arial, sans-serif'}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.lineWidth = size * 0.16; ctx.strokeStyle = PAPEL; ctx.lineJoin = 'round'; ctx.strokeText(texto, x, y); ctx.fillStyle = ROJO; ctx.fillText(texto, x, y); ctx.restore();
}
// Rótulo fijo «Modelo orientativo» (>= 48 px, esquina superior izquierda dentro de la zona segura: y >= 250).
export function rotuloModelo(ctx, alfa = 1, o = {}) {
  if (alfa <= 0) return; const s = o.size || 48, x = o.x ?? 60, y = o.y ?? 290, txt = o.texto || 'Modelo orientativo';
  ctx.save(); ctx.globalAlpha = alfa; ctx.font = `600 ${s}px ${window.EMAKI?.fuente?.sans || 'Inter, Helvetica, Arial, sans-serif'}`; ctx.textBaseline = 'middle';
  const w = ctx.measureText(txt).width + 44, h = s + 28;
  ctx.fillStyle = PAPEL; ctx.strokeStyle = TINTA; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y - h / 2, w, h, 14); ctx.fill(); ctx.stroke();
  ctx.fillStyle = TINTA; ctx.textAlign = 'left'; ctx.fillText(txt, x + 22, y + 2); ctx.restore();
}
// Sello 2D plano 8 (tinta con filo rojo). p 0..1: cae con rebote. Texto en 2 líneas.
export function sello(ctx, p, o = {}) {
  if (p <= 0) return; const s = o.size || 72, lin = o.lineas || ['Modelo simplificado', 'no es una medición'], cx = o.x ?? 540, cy = o.y ?? 900;
  const e = p < 1 ? 1 + (1 - cl(p * 1.6)) * 0.6 : 1, a = cl(p * 4);
  ctx.save(); ctx.globalAlpha = a; ctx.translate(cx, cy); ctx.rotate(-0.05); ctx.scale(e, e);
  ctx.font = `800 ${s}px ${window.EMAKI?.fuente?.sans || 'Inter, Helvetica, Arial, sans-serif'}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const w = Math.max(...lin.map((l) => ctx.measureText(l).width)) + 90, h = lin.length * s * 1.15 + 60;
  ctx.fillStyle = PAPEL; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.strokeStyle = TINTA; ctx.lineWidth = 8; ctx.strokeRect(-w / 2, -h / 2, w, h);
  ctx.strokeStyle = ROJO; ctx.lineWidth = 4; ctx.strokeRect(-w / 2 + 14, -h / 2 + 14, w - 28, h - 28);
  ctx.fillStyle = TINTA; lin.forEach((l, i) => ctx.fillText(l, 0, (i - (lin.length - 1) / 2) * s * 1.15)); ctx.restore();
}
// Giro de torso sobre una pose: rota cadera/tronco `deg` extra sobre el giro que ya trae la pose (solo giro, sin inclinar).
// k.aplicarPose(girarTorso(P['gyaku-zuki-hanmi'], deg, { cadera: 0..1 })) ; cadera = fracción del giro que lleva la cadera (resto, tronco).
export function girarTorso(pose, deg, o = {}) {
  const f = o.cadera ?? 0.5, p = JSON.parse(JSON.stringify(pose));
  p.cadera = Object.assign({}, p.cadera, { giro: (p.cadera?.giro || 0) + deg * f });
  p.tronco = Object.assign({}, p.tronco, { giro: (p.tronco?.giro || 0) + deg * (1 - f) });
  if (!p.piernasFijas && pose.piernasFijas === undefined) p.piernasFijas = true;
  return p;
}
// Silueta de tinta del karateka (todas las figuras de la pieza van sin rostro, tinta; el rojo es solo del hombro).
export function silueta(k, color = TINTA) { k.silueta(color); k.verRostro?.(false); return k; }
