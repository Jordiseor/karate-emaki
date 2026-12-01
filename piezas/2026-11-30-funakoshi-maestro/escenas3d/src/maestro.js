// KARATE EMAKI · piezas propias de «Funakoshi maestro de escuela» (2026-11-30-funakoshi-maestro).
// Lo que no estaba en animacion/3d/: pizarra con tiza, siluetas (combate / pizarra / karategi) con su transformación,
// noche del dōjō (farol), mapa-rollo Okinawa–Tokio con pergamino, maleta, cartel de la exposición, público y alumnos sentados.
// Todo determinista (solo depende de lo que se le pasa). Funakoshi: SIEMPRE silueta sin rostro.
import { crearEscenario, util as U } from '../../../../animacion/3d/escenario.js';
import { THREE, Karateka3D, cargarPoses, mezclar } from '../../../../animacion/3d/karateka3d.js';
import { crearMaestro, anadirMaestro, crearCasa, ambiente, crearAlumno, crearPincel } from '../../../../animacion/3d/historia3d.js';
import { overlay } from '../../../../animacion/3d/overlay2d.js';
import * as H2 from '../../../../animacion/3d/historia2d.js';
export { THREE, U, H2, overlay, crearEscenario, cargarPoses, mezclar, Karateka3D, crearMaestro, anadirMaestro, crearCasa, ambiente };

export const PAPEL = '#F4EFE6', TINTA = '#1A1A1A', ROJO = '#C8102E';
const D2R = Math.PI / 180, V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const fuente = () => (window.EMAKI && window.EMAKI.marca ? window.EMAKI.marca.fuente.titulo : 'Inter, sans-serif');
const mad = (c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.75, envMapIntensity: 0.5 });
const caja = (w, h, d, m, x, y, z, g) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); q.position.set(x, y, z); q.castShadow = q.receiveShadow = true; g.add(q); return q; };

// ---------------------------------------------------------------- escenario
// Inicio común: escala 0,5, fondo papel liso (el suelo solo recibe sombra) y personaje(s) añadidos aparte.
export function iniciar({ fondo = 'papel' } = {}) {
  const ctx = document.getElementById('c').getContext('2d');
  const esc = crearEscenario({ escala: 0.5, fondo: 'degradado' });
  const P = cargarPoses();
  if (fondo === 'papel') fondoPapel(esc);
  return { ctx, esc, P };
}
// Papel #F4EFE6 liso: sin suelo visible, solo la sombra suave bajo los pies.
export function fondoPapel(esc) {
  esc.escena.background = new THREE.Color(PAPEL); esc.escena.fog = new THREE.Fog(PAPEL, 40, 90);
  esc.suelo.visible = false; if (esc.pared) esc.pared.visible = false;
  if (!esc._sombraPapel) {
    const s = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ opacity: 0.2 }));
    s.rotation.x = -Math.PI / 2; s.position.y = 0.001; s.receiveShadow = true; esc.escena.add(s); esc._sombraPapel = s;
  }
  return esc;
}

// ---------------------------------------------------------------- pizarra con tiza
// crearPizarra({ ancho: 1.5, alto: 1.0, centro: 1.3 (altura del centro) })
//   .colocar(x, z, rumbo)  .pop(p)  .escribir(prog, { texto, color, size, y (0..1 de alto), x (0..1) }) (acumula líneas con .linea)
//   .tinte(f)  panel → rojo de marca (transformación)    .puntaTiza(prog, i) punto 3D de la tiza al escribir la línea i
export function crearPizarra(o = {}) {
  o = Object.assign({ ancho: 1.5, alto: 1.0, centro: 1.3 }, o);
  const raiz = new THREE.Group(), cuerpo = new THREE.Group(); raiz.add(cuerpo);
  const W = 1024, H = Math.round(1024 * o.alto / o.ancho), c = lienzo(W, H), g = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const mP = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, envMapIntensity: 0.3 });
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(o.ancho, o.alto), mP); panel.position.set(0, o.centro, 0.03); panel.receiveShadow = true; cuerpo.add(panel);
  const mM = mad('#8A6142'), mO = mad('#5E3D27'), g2 = o.ancho / 2, h2 = o.alto / 2, y = o.centro;
  caja(o.ancho + 0.12, 0.06, 0.06, mM, 0, y + h2 + 0.03, 0, cuerpo); caja(o.ancho + 0.12, 0.06, 0.06, mM, 0, y - h2 - 0.03, 0, cuerpo);
  caja(0.06, o.alto + 0.12, 0.06, mM, -g2 - 0.03, y, 0, cuerpo); caja(0.06, o.alto + 0.12, 0.06, mM, g2 + 0.03, y, 0, cuerpo);
  caja(0.5, 0.025, 0.1, mO, 0, y - h2 - 0.07, 0.07, cuerpo); // bandeja con la tiza
  const tiza = caja(0.07, 0.02, 0.02, new THREE.MeshStandardMaterial({ color: '#F4EFE6', roughness: 0.9 }), 0.1, y - h2 - 0.045, 0.08, cuerpo);
  for (const s of [-1, 1]) caja(0.06, y - h2 - 0.06, 0.06, mM, s * (g2 + 0.03), 0, 0, cuerpo).position.y = (y - h2 - 0.06) / 2;
  cuerpo.traverse((q) => { if (q.isMesh) q.castShadow = true; });
  const lineas = []; let _k = null;
  const pizarra = {
    raiz, cuerpo, panel, tiza, W, H, ancho: o.ancho, alto: o.alto, centro: o.centro, tinteF: 0,
    colocar(x, z, rumbo = 0) { raiz.position.set(x, 0, z); raiz.rotation.y = rumbo * D2R; return pizarra; },
    pop(p) { raiz.visible = p > 0; const s = p <= 0 ? 0.0001 : p >= 1 ? 1 : U.easeBack(p); cuerpo.scale.set(s, s, s); return pizarra; },
    tinte(f) { pizarra.tinteF = f; _k = null; return pizarra; },
    // lineas: [{ texto, color, size, x, y }] con x, y en 0..1 del panel; prog por línea al llamar .escribir(progs)
    linea(l) { lineas.push(Object.assign({ texto: '', color: PAPEL, size: 190, x: 0.5, y: 0.5 }, l)); return pizarra; },
    limpiar() { lineas.length = 0; _k = null; return pizarra; },
    // progs: número (todas) o array por línea
    escribir(progs = 1) {
      const key = JSON.stringify([progs, pizarra.tinteF, lineas.length]); if (key === _k) return pizarra; _k = key;
      const f = pizarra.tinteF; g.clearRect(0, 0, W, H);
      const a = [26, 30, 28], b = [200, 16, 46], m = a.map((v, i) => Math.round(v + (b[i] - v) * f));
      g.fillStyle = `rgb(${m})`; g.fillRect(0, 0, W, H);
      const r = H2.rng(11); for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(244,239,230,${0.015 + r() * 0.03})`; g.beginPath(); g.ellipse(r() * W, r() * H, 40 + r() * 120, 8 + r() * 20, r() * 3, 0, 7); g.fill(); } // borrón de tiza vieja
      lineas.forEach((l, i) => {
        const p = Array.isArray(progs) ? (progs[i] ?? 0) : progs; if (p <= 0) return;
        g.save(); g.font = `800 ${l.size}px ${fuente()}, "Noto Sans CJK JP"`; g.textAlign = 'center'; g.textBaseline = 'middle';
        const w = g.measureText(l.texto).width, x0 = l.x * W - w / 2, yy = l.y * H;
        g.beginPath(); g.rect(x0 - 20, 0, (w + 40) * Math.min(1, p), H); g.clip();
        const rr = H2.rng(100 + i);
        for (let pass = 0; pass < 2; pass++) { g.fillStyle = l.color; g.globalAlpha = pass ? 0.35 : 0.92; g.fillText(l.texto, l.x * W + (pass ? (rr() - 0.5) * 5 : 0), yy + (pass ? (rr() - 0.5) * 5 : 0)); }
        g.globalCompositeOperation = 'destination-out'; g.globalAlpha = 1;
        for (let s = 0; s < 260; s++) { g.fillStyle = 'rgba(0,0,0,' + (0.25 + rr() * 0.5) + ')'; g.fillRect(x0 + rr() * w, yy - l.size / 2 + rr() * l.size, 1 + rr() * 3, 1 + rr() * 3); }
        g.restore();
      });
      tex.needsUpdate = true; return pizarra;
    },
    // punto 3D (mundo) donde está la tiza al escribir la línea i con progreso p
    puntaTiza(p, i = 0) {
      const l = lineas[i] || { x: 0.5, y: 0.5, size: 190, texto: '' }; g.font = `800 ${l.size}px ${fuente()}`; const w = g.measureText(l.texto).width / W;
      const u = (l.x - w / 2 + w * U.clamp(p)) - 0.5, v = 0.5 - l.y;
      const loc = V3(u * o.ancho, o.centro + v * o.alto, 0.05); return raiz.localToWorld(loc);
    }
  };
  return pizarra;
}

// ---------------------------------------------------------------- siluetas
// Todas con .raiz, .visible(v), .escala(sx, sy) (desde los pies) y .pose(...). Sin rostro, un solo color.
const ponerRojoCinturon = (k) => {
  const m = new THREE.MeshStandardMaterial({ color: ROJO, roughness: 0.6, side: THREE.DoubleSide });
  for (const n of ['cinturon', 'nudo', 'lazo', 'colaI', 'colaD']) if (k.partes[n]) k.partes[n].material = m;
};
// Karateka en silueta de tinta con cinturón rojo (plano 1 inicio, 7 y 8; el cinturón negro no se vería en una silueta negra).
export function crearSiluetaKarategi(esc, { color = TINTA, cinturon = true } = {}) {
  const k = new Karateka3D({ cinturon: 'negro' }); k.silueta(color); if (cinturon) ponerRojoCinturon(k); esc.escena.add(k.raiz);
  const f = { k, raiz: k.raiz, color,
    colocar(x, z, rumbo) { k.colocar(x, z, rumbo); return f; },
    pose(pose, op) { k.aplicarPose(pose, op); return f; },
    visible(v) { k.raiz.visible = v; return f; },
    escala(sx, sy) { k.raiz.scale.set(sx, sy, sx); return f; } };
  return f;
}
// El maestro en silueta, escribiendo en la pizarra (de espaldas). Lleva la pizarra y la tiza.
// m.colocar(x, z) pone al maestro en (x, z) mirando a -Z con la pizarra 0,62 m delante.
export function crearSiluetaPizarra(esc, P, { color = TINTA, pizarra = {} } = {}) {
  const maestro = anadirMaestro(esc, crearMaestro({ silueta: color }));
  const pz = crearPizarra(pizarra); esc.escena.add(pz.raiz);
  const tiza = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.06, 8), new THREE.MeshStandardMaterial({ color: '#F4EFE6' })); esc.escena.add(tiza);
  const f = { maestro, k: maestro.k, pizarra: pz, tiza, raiz: maestro.raiz, x: 0, z: 0, dx: 0.3,
    colocar(x = 0, z = 0, rumbo = 180) { f.x = x; f.z = z; maestro.colocar(x, z, rumbo); pz.colocar(x + (f.dx ?? 0.3), z - 0.62, 0); return f; },
    // t: segundos (vaivén de la mano). escribe: la tiza se ve en la mano
    pose(pose = 'maestro-pie-escribiendo', t = 0) {
      maestro.pose(P, pose, { escribir: t, pincel: false });
      const m = maestro.k.punto('manoD'); tiza.position.copy(m); tiza.rotation.set(Math.PI / 2.4, 0, 0); tiza.visible = maestro.raiz.visible;
      return f;
    },
    visible(v) { maestro.raiz.visible = v; tiza.visible = v; maestro.pincel.raiz.visible = false; return f; },
    escala(sx, sy) { maestro.raiz.scale.set(sx, sy, sx); return f; } };
  return f;
}

// Transformación (planos 1 y 7): A se desinfla hasta el suelo, B se hincha con rebote. p 0..1.
// Devuelve { p, centro } para el destello 2D `destello(ctx, esc, [x,y,z], p)`. La pizarra la gestionas tú (p. ej. pizarra.tinte).
export function transformar(A, B, p) {
  const a = U.prog(p, 0, 0.5), b = U.prog(p, 0.45, 1);
  if (p <= 0) { A.visible(true); A.escala(1, 1); B.visible(false); return; }
  if (p >= 1) { A.visible(false); B.visible(true); B.escala(1, 1); return; }
  const ea = U.easeIn(a), eb = U.easeBack(b);
  A.visible(a < 1); A.escala(1 + 0.35 * Math.sin(ea * Math.PI * 0.5), Math.max(0.001, 1 - ea));
  B.visible(b > 0); B.escala(Math.max(0.001, 1 - (1 - eb) * 0.35 - 0.0) * (0.8 + 0.2 * U.easeOut(b)), Math.max(0.001, eb));
}
// Destello de golpe suave (2D): anillo de tinta (y rojo de marca opcional) alrededor de un punto 3D
export function destello(ctx, esc, punto, p, { color = ROJO, radio = 420 } = {}) {
  if (p <= 0 || p >= 1) return; const q = esc.proyectar(V3(...punto)), e = U.easeOut(p);
  ctx.save(); ctx.globalAlpha = 1 - p; ctx.strokeStyle = color; ctx.lineWidth = 26 * (1 - p) + 4; ctx.beginPath(); ctx.arc(q.x, q.y, radio * e, 0, 7); ctx.stroke();
  ctx.strokeStyle = TINTA; ctx.lineWidth = 8 * (1 - p); ctx.beginPath(); ctx.arc(q.x, q.y, radio * e * 0.8, 0, 7); ctx.stroke(); ctx.restore();
}

// ---------------------------------------------------------------- alumnos sentados (plano 2)
// crearAlumnosSentados(esc, { n: 3, x: [..], z, rumbo: 180, color }) → .pose(P, t, { manos: [t0, t1, t2] }) levantan la mano a su hora
export function crearAlumnosSentados(esc, o = {}) {
  o = Object.assign({ n: 3, x: [-1.5, 0, 1.5], z: 1.8, rumbo: 180, color: TINTA }, o);
  const ks = []; for (let i = 0; i < o.n; i++) { const k = crearAlumno(i + 3); k.silueta(o.color); k.colocar(o.x[i], o.z, o.rumbo); k.raiz.traverse((m) => { if (m.isMesh) m.castShadow = true; }); esc.escena.add(k.raiz); ks.push(k); }
  return { miembros: ks,
    pose(P, t = 0, { manos = [] } = {}) {
      ks.forEach((k, i) => {
        const up = U.easeBack(U.prog(t, manos[i] ?? 1e9, (manos[i] ?? 1e9) + 0.3)), w = Math.sin(t * 7 + i) * 8 * up;
        k.aplicarPose({ ...P.seiza, brazoD: { adelante: 20 + 150 * up, abre: 14 + w, gira: 0 }, codoD: 20 * (1 - up) + 10, manoD: 1, cabeza: { inclina: -4 * up } }, { suelo: false, altura: -0.62 });
      });
    } };
}

// ---------------------------------------------------------------- noche del dōjō (plano 3)
// farol de papel sobre un poste: .encender(f) 0..1 (luz y brillo); apagar = bajar f. .colocar(x, z)
export function crearFarol(o = {}) {
  const raiz = new THREE.Group(), alto = o.alto || 1.5;
  caja(0.08, alto, 0.08, mad('#3A2416'), 0, 0, 0, raiz).position.y = alto / 2;
  caja(0.34, 0.04, 0.34, mad('#3A2416'), 0, alto + 0.0, 0, raiz);
  const papel = new THREE.MeshStandardMaterial({ color: '#F2D9A8', emissive: '#FFB25C', emissiveIntensity: 1, roughness: 0.8 });
  const linterna = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.13, 0.34, 20), papel); linterna.position.y = alto + 0.2; raiz.add(linterna);
  caja(0.34, 0.04, 0.34, mad('#3A2416'), 0, alto + 0.39, 0, raiz);
  const luz = new THREE.PointLight('#FFB25C', 6, 7, 1.6); luz.position.y = alto + 0.2; raiz.add(luz);
  const f = { raiz, luz, papel, f: 1,
    colocar(x, z) { raiz.position.set(x, 0, z); return f; },
    encender(v, t = 0) { f.f = v; const fl = v * (0.92 + 0.08 * Math.sin(t * 23) * Math.sin(t * 9.1)); luz.intensity = 6 * fl; papel.emissiveIntensity = 1.1 * fl; papel.color.set(v > 0.05 ? '#F2D9A8' : '#3E3A34'); return f; } };
  return f;
}
// Noche completa: ambiente 'noche', casa-dōjō al fondo con luz interior tenue y farol junto al patio.
export function crearNoche(esc, { casaZ = -3.2, faro = [-1.7, 0.2] } = {}) {
  ambiente(esc, 'noche', { sombra: 9 });
  const casa = crearCasa({ rotulo: '' }); casa.colocar(0, casaZ, 0); esc.escena.add(casa.raiz); casa.luzInterior(0.5);
  const farol = crearFarol(); farol.colocar(faro[0], faro[1]); esc.escena.add(farol.raiz);
  return { casa, farol };
}

// ---------------------------------------------------------------- maleta pequeña (planos 4 y 6)
// .enMano(k, 'D') cuelga de la mano · .suelo(x, z, rumbo) en el suelo · .soltar(k, p, [x, z], rumbo) de la mano al suelo con rebote
export function crearMaleta(o = {}) {
  const raiz = new THREE.Group(), cu = new THREE.Group(); raiz.add(cu);
  const cuero = new THREE.MeshStandardMaterial({ color: o.color || '#7A5236', roughness: 0.7 }), borde = mad('#3A2416');
  const w = 0.38, h = 0.26, d = 0.12;
  caja(w, h, d, cuero, 0, h / 2, 0, cu); caja(w + 0.02, 0.02, d + 0.02, borde, 0, h * 0.5, 0, cu);
  for (const s of [-1, 1]) caja(0.045, 0.05, 0.015, mad('#C9A06B'), s * 0.12, h * 0.5, d / 2 + 0.01, cu);
  const asa = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.01, 8, 20, Math.PI), borde); asa.position.y = h; cu.add(asa);
  cu.traverse((q) => { if (q.isMesh) q.castShadow = true; });
  const m = { raiz, alto: h,
    suelo(x, z, rumbo = 0) { raiz.position.set(x, 0, z); raiz.rotation.set(0, rumbo * D2R, 0); return m; },
    enMano(k, lado = 'D', balanceo = 0) { const p = k.punto('mano' + lado); raiz.position.set(p.x, p.y - h - 0.07, p.z); raiz.rotation.set(0, k.base.rumbo * D2R + Math.PI / 2, balanceo * D2R); return m; },
    soltar(k, p, [x, z], rumbo = 0, lado = 'D') {
      const a = k.punto('mano' + lado), y0 = a.y - h - 0.07, e = U.easeIn(U.prog(p, 0, 0.7)), reb = p > 0.7 ? Math.sin(U.prog(p, 0.7, 1) * Math.PI) * 0.03 : 0;
      raiz.position.set(a.x + (x - a.x) * e, Math.max(0, y0 * (1 - e)) + reb, a.z + (z - a.z) * e); raiz.rotation.set(0, rumbo * D2R + Math.PI / 2 * (1 - e), 0); return m;
    } };
  return m;
}

// ---------------------------------------------------------------- cartel de la exposición (plano 5)
// pancarta de papel con dos postes: «Exposición de / educación física». .colocar(x, z, rumbo) .pop(p)
export function crearCartelExposicion(o = {}) {
  o = Object.assign({ ancho: 3.0, alto: 1.1, y: 2.6, lineas: ['Exposición de', 'educación física'] }, o);
  const raiz = new THREE.Group(), cu = new THREE.Group(); raiz.add(cu);
  const W = 1024, H = Math.round(W * o.alto / o.ancho), c = lienzo(W, H), g = c.getContext('2d');
  g.fillStyle = '#F7F0E0'; g.fillRect(0, 0, W, H); g.strokeStyle = TINTA; g.lineWidth = 10; g.strokeRect(16, 16, W - 32, H - 32);
  g.fillStyle = TINTA; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 ${Math.round(H * 0.3)}px ${fuente()}`;
  o.lineas.forEach((t, i) => g.fillText(t, W / 2, H * (0.5 + (i - (o.lineas.length - 1) / 2) * 0.34)));
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const tela = new THREE.Mesh(new THREE.PlaneGeometry(o.ancho, o.alto), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, side: THREE.DoubleSide })); tela.position.y = o.y; tela.castShadow = true; cu.add(tela);
  const m = mad('#6E4A31'); for (const s of [-1, 1]) caja(0.08, o.y + o.alto / 2 + 0.1, 0.08, m, s * (o.ancho / 2 + 0.04), 0, -0.04, cu).position.y = (o.y + o.alto / 2 + 0.1) / 2;
  caja(o.ancho + 0.3, 0.07, 0.07, m, 0, o.y + o.alto / 2 + 0.07, -0.04, cu);
  const car = { raiz, colocar(x, z, rumbo = 0) { raiz.position.set(x, 0, z); raiz.rotation.y = rumbo * D2R; return car; },
    pop(p) { raiz.visible = p > 0; const s = p <= 0 ? 0.0001 : p >= 1 ? 1 : U.easeBack(p); cu.scale.set(s, s, s); return car; } };
  return car;
}

// ---------------------------------------------------------------- público de siluetas (planos 5 y 6)
// crearPublico(esc, { n: 16, radio: 3.6, arco: 220, centro: [0, 0], rumbo: 0 (hacia dónde queda el hueco: 0 = el hueco da a +Z, cámara) })
//   .pose(P, { t, modo: 'quieto' | 'aplaudir' }) · .rodear(p) acerca el corro 0..1 (radio → radioFin) · .lider = silueta con kimono que ofrece la mano
export function crearPublico(esc, o = {}) {
  o = Object.assign({ n: 16, radio: 3.6, radioFin: 1.7, arco: 230, centro: [0, 0], hueco: 0, color: TINTA, lider: true }, o);
  const ks = [];
  for (let i = 0; i < o.n; i++) {
    const k = crearAlumno(i + 5, { cinturon: i % 4 ? 'blanco' : 'negro' }); k.silueta(o.color);
    k.raiz.traverse((m) => { if (m.isMesh) m.castShadow = i % 3 === 0; }); esc.escena.add(k.raiz); ks.push(k);
  }
  let lider = null;
  if (o.lider) { lider = crearMaestro({ silueta: o.color, kimono: '#2F3242' }); lider.k.raiz.scale.setScalar(0.98); esc.escena.add(lider.raiz); }
  const pos = (i, r) => { // reparte en arco centrado en la dirección opuesta al hueco (hueco hacia +Z, cámara)
    const a = (o.hueco + 180 + (i / (o.n - 1) - 0.5) * o.arco) * D2R; return [o.centro[0] + Math.sin(a) * r, o.centro[1] + Math.cos(a) * r, Math.atan2(o.centro[0] - (o.centro[0] + Math.sin(a) * r), o.centro[1] - (o.centro[1] + Math.cos(a) * r)) / D2R]; };
  const pub = { miembros: ks, lider, radio: o.radio,
    rodear(p) { pub.radio = o.radio + (o.radioFin - o.radio) * U.easeInOut(p); return pub; },
    // posición del líder: junto a la primera fila en dirección `angulo` (° respecto a +Z) a `dist` m del centro
    pose(P, { t = 0, modo = 'quieto', ofrecer = 0, lugar = [1.1, 1.2], rumboLider = -135 } = {}) {
      ks.forEach((k, i) => {
        const [x, z, rumbo] = pos(i, pub.radio); k.colocar(x, z, rumbo);
        const pal = modo === 'aplaudir' ? Math.sin(t * 9 + i * 1.3) * 0.5 + 0.5 : 0, sw = Math.sin(t * 1.3 + i) * 1.5;
        k.aplicarPose({ ...P.neutra, brazoI: { adelante: 40 + 30 * pal, abre: 6 }, brazoD: { adelante: 40 + 30 * pal, abre: 6 }, codoI: 8 + 70 * (modo === 'aplaudir' ? 1 : 0), codoD: 8 + 70 * (modo === 'aplaudir' ? 1 : 0), cabeza: { giro: sw * 4, inclina: 0 } });
      });
      if (lider) { lider.colocar(lugar[0], lugar[1], rumboLider);
        lider.pose(P, { ...P.neutra, nombre: 'lider', brazoD: { adelante: 20 + 70 * ofrecer, abre: 12 }, codoD: 8 + 14 * ofrecer, manoD: 1, manoI: 1 }); lider.pincel.raiz.visible = false; }
      return pub;
    } };
  return pub;
}

// ---------------------------------------------------------------- mapa-rollo (plano 4) · capa 2D de tinta (transparente)
// const mapa = crearMapa(); viñeta del rollo: (c) => { esc.dibujar(c); mapa.dibujar(c, { islas, ruta, pergamino, anio, etiquetas }); }
// (3D con fondo papel debajo, p. ej. el maestro con maleta junto a Okinawa; la tinta del mapa va encima, solo dentro de VENTANA 60–1020 × 300–1500)
export function crearMapa() {
  const OKI = [[250, 1180], [215, 1230], [180, 1285]], TOK = { x: 800, y: 800 };
  const bez = (p) => { const a = [270, 1090], b = [540, 560], c = [780, 800], q = 1 - p; return [q * q * a[0] + 2 * q * p * b[0] + p * p * c[0], q * q * a[1] + 2 * q * p * b[1] + p * p * c[1]]; };
  const tan = (p) => { const a = bez(Math.max(0, p - 0.01)), b = bez(Math.min(1, p + 0.01)); return Math.atan2(b[1] - a[1], b[0] - a[0]); };
  const mapa = { bez, OKI, TOK,
    // o: { islas 0..1 (se pintan), ruta 0..1 (trazado discontinuo), pergamino 0..1 (posición del vuelo; -1 = no se ve), anio 0..1 (1922 en rojo), etiquetas 0..1 }
    dibujar(c, o = {}) {
      o = Object.assign({ islas: 1, ruta: 1, pergamino: -1, anio: 0, etiquetas: 1 }, o);
      c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
      // Okinawa: isla larga y estrecha a pincel + islotes
      if (o.islas > 0) {
        const r = H2.rng(8); c.strokeStyle = TINTA; c.globalAlpha = 0.9 * Math.min(1, o.islas * 2);
        const ps = [[300, 1040], [270, 1100], [235, 1170], [205, 1230], [180, 1290]]; c.lineWidth = 44;
        c.beginPath(); ps.forEach((p, i) => { const q = Math.min(1, o.islas * 1.5 * ps.length - i); if (i === 0) c.moveTo(p[0], p[1]); else if (q > 0) c.lineTo(p[0] + (r() - 0.5) * 6, p[1]); }); c.stroke();
        c.lineWidth = 16; c.beginPath(); c.moveTo(130, 1330); c.lineTo(112, 1346); c.moveTo(350, 1000); c.lineTo(372, 986); c.stroke();
        // Tokio: costa de Honshu (borde de tinta suave + relleno tenue)
        const pr = U.prog(o.islas, 0.2, 1); c.globalAlpha = 0.12 * pr; c.fillStyle = TINTA; c.beginPath(); c.moveTo(1040, 520); c.bezierCurveTo(940, 560, 900, 640, 880, 720); c.bezierCurveTo(860, 800, 790, 840, 740, 900); c.bezierCurveTo(700, 960, 760, 1040, 880, 1080); c.lineTo(1040, 1100); c.closePath(); c.fill();
        c.globalAlpha = 0.9 * pr; c.strokeStyle = TINTA; c.lineWidth = 12; c.stroke();
        c.globalAlpha = 1; c.fillStyle = TINTA; c.beginPath(); c.arc(TOK.x, TOK.y, 20 * pr, 0, 7); c.fill();
      }
      // trazado discontinuo Okinawa → Tokio
      if (o.ruta > 0) { c.strokeStyle = TINTA; c.lineWidth = 9; c.setLineDash([26, 22]); c.beginPath(); const n = 60; for (let i = 0; i <= n * o.ruta; i++) { const q = bez(i / n); i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); } c.stroke(); c.setLineDash([]); }
      // etiquetas
      if (o.etiquetas > 0) { c.globalAlpha = Math.min(1, o.etiquetas); c.fillStyle = TINTA; c.font = `900 72px ${fuente()}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('Okinawa', 270, 1400); c.fillText('Tokio', 890, 980); c.globalAlpha = 1; }
      // 1922 en rojo sobre el trazado
      if (o.anio > 0) { const e = U.easeBack(Math.min(1, o.anio)); c.save(); c.translate(540, 520); c.scale(e, e); c.rotate(-0.04); c.font = `900 190px ${fuente()}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 22; c.strokeStyle = PAPEL; c.strokeText('1922', 0, 0); c.fillStyle = ROJO; c.fillText('1922', 0, 0); c.restore(); }
      // pergamino volador con sello rojo
      if (o.pergamino >= 0) {
        const p = U.easeInOut(U.clamp(o.pergamino)), [x, y] = bez(p), ang = tan(p) * 0.6, bob = Math.sin(p * 20) * 10, esc = 1 + 0.25 * Math.sin(p * Math.PI);
        c.save(); c.translate(x, y + bob); c.rotate(ang + Math.sin(p * 14) * 0.08); c.scale(esc, esc);
        c.fillStyle = '#00000022'; c.beginPath(); c.ellipse(8, 18, 88, 16, 0, 0, 7); c.fill();
        c.fillStyle = '#F7F0E0'; c.strokeStyle = TINTA; c.lineWidth = 7; c.beginPath(); c.roundRect(-84, -36, 168, 72, 8); c.fill(); c.stroke();
        c.fillStyle = '#6E4A31'; for (const s of [-1, 1]) { c.beginPath(); c.roundRect(s * 84 - 11, -46, 22, 92, 10); c.fill(); c.stroke(); }
        c.strokeStyle = TINTA; c.lineWidth = 5; for (let i = -2; i <= 1; i++) { c.beginPath(); c.moveTo(-52, i * 15 + 6); c.lineTo(10, i * 15 + 6); c.stroke(); }
        c.fillStyle = ROJO; c.beginPath(); c.arc(42, 6, 16, 0, 7); c.fill();
        c.restore();
      }
      c.restore();
    } };
  return mapa;
}
