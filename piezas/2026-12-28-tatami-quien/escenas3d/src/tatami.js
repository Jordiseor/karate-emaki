// Carrusel «tatami-quien»: escena base cenital 4:5 (1080×1350), figuras, mobiliario, atenuado, miniatura y texto.
import { crearEscenario, COLOR } from '../../../../animacion/3d/escenario.js';
import { Karateka3D, cargarPoses, mezclar, THREE } from '../../../../animacion/3d/karateka3d.js';
import { CINTURON_AKA, CINTURON_AO } from '../../../../animacion/3d/kumite3d.js';
export { THREE, COLOR, mezclar, CINTURON_AKA, CINTURON_AO };
export const W = 1080, H = 1350, ESC_FIG = 1.3;
export const P = cargarPoses();
const FUENTE = (window.EMAKI && window.EMAKI.marca.fuente.titulo) || 'sans-serif';
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const mat = (c, r = 0.7) => new THREE.MeshStandardMaterial({ color: c, roughness: r });
function pieza(padre, geo, color, x = 0, y = 0, z = 0) { const m = new THREE.Mesh(geo, mat(color)); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; padre.add(m); return m; }
const caja = (p, w, h, d, c, x, y, z) => pieza(p, new THREE.BoxGeometry(w, h, d), c, x, y, z);

// ---------- poses (locales a esta pieza) ----------
const SENT = { piernaI: { adelante: 88, abre: 7 }, piernaD: { adelante: 88, abre: 7 }, rodillaI: 88, rodillaD: 88,
  brazoI: { adelante: 25, abre: 8 }, brazoD: { adelante: 25, abre: 8 }, codoI: 65, codoD: 65, manoI: 0, manoD: 0 };
const con = (base, extra) => Object.assign({}, base, extra);
export const POSE = {
  guardia: P.kamae,
  sentado: SENT,
  juezRoja: con(SENT, { brazoD: { adelante: 168, abre: 24 }, codoD: 0 }),     // bandera roja (mano derecha) en alto
  arbitroDirige: con(P.yoi, { brazoD: { adelante: 45, abre: 45 }, codoD: 20, manoD: 1 }),
  arbitroPunto: con(P.yoi, { brazoD: { adelante: 8, abre: 95 }, codoD: 0, manoD: 1 }), // brazo hacia AKA (genérico)
  silbato: con(SENT, { brazoD: { adelante: 55, abre: 5 }, codoD: 125 }),
  tarjeta: con(SENT, { brazoD: { adelante: 150, abre: 20 }, codoD: 12 })
};

// ---------- figuras ----------
// Cada figura vive en un grupo escalado; la pose se aplica FUERA del grupo (aplicarPose usa coordenadas de mundo).
function figura(nombre, o, ropa) {
  const k = new Karateka3D(Object.assign({ peinado: 'corto' }, o));
  if (ropa) { // ropa que no es karategi: sin cinturón y pantalón de otro tono. Diseño genérico, sin verificar.
    for (const n of ['cinturon', 'nudo', 'lazo', 'colaI', 'colaD', 'solapa', 'bordeFalda']) if (k.partes[n]) k.partes[n].visible = false;
    const pant = mat(ropa.pantalon, 0.8);
    for (const g of [k.j.piernaI, k.j.piernaD]) g.traverse((m) => { if (m.isMesh && (m.material === k.mat.gi || m.material === k.mat.giDoble || m.material === k.mat.giV)) m.material = pant; });
    k.partes.pantalonCadera.material = pant;
  }
  const grupo = new THREE.Group(); grupo.name = nombre; grupo.scale.setScalar(ESC_FIG);
  return { nombre, k, grupo, x: 0, z: 0, poner(pose, op) { grupo.remove(k.raiz); k.colocar(0, 0, this.rumbo); k.aplicarPose(pose, op); grupo.add(k.raiz); return this; },
    colocar(x, z, rumbo) { this.x = x; this.z = z; this.rumbo = rumbo; grupo.position.set(x, 0, z); return this; },
    // punto del cuerpo en coordenadas de mundo
    punto(n) { grupo.updateMatrixWorld(true); return k.punto(n); } };
}
// ---------- objetos ----------
export function protecciones(f, color) { // guantines, espinilleras y protección de pie
  const k = f.k;
  for (const L of ['I', 'D']) {
    const g = pieza(k.j['muneca' + L], new THREE.SphereGeometry(0.068, 20, 14), color, 0, -0.06, 0); g.scale.set(0.95, 1.15, 1.05);
    pieza(k.j['rodilla' + L], new THREE.CapsuleGeometry(0.062, 0.2, 6, 16), color, 0, -0.26, 0.028);
    const pie = pieza(k.j['tobillo' + L], new THREE.SphereGeometry(1, 20, 12), color, 0, -0.035, 0.07); pie.scale.set(0.068, 0.045, 0.12);
  }
}
export function bandera(f, lado, color) { // en la mano; el asta sigue el antebrazo (queda arriba al levantar el brazo)
  const g = new THREE.Group(); f.k.j['muneca' + lado].add(g); g.position.y = -0.06;
  pieza(g, new THREE.CylinderGeometry(0.012, 0.012, 0.5, 8), '#6B4A2A', 0, -0.22, 0);
  caja(g, 0.34, 0.25, 0.04, color, (lado === 'D' ? -1 : 1) * 0.15, -0.35, 0);
  return g;
}
export function silla(escena, f) { // bajo una figura sentada (llamar tras colocar)
  const g = new THREE.Group(); g.position.set(f.x, 0, f.z); g.rotation.y = f.rumbo * Math.PI / 180; g.scale.setScalar(ESC_FIG); escena.add(g);
  caja(g, 0.46, 0.05, 0.42, '#6E4A2C', 0, 0.39, -0.03); caja(g, 0.46, 0.42, 0.05, '#6E4A2C', 0, 0.66, -0.24);
  for (const x of [-0.19, 0.19]) for (const z of [-0.2, 0.14]) caja(g, 0.045, 0.38, 0.045, '#4A321E', x, 0.19, z);
  return g;
}

function suelo(escena) { // área cuadrada (lado 7,2), borde de otro color, zona de seguridad y dos piezas. Sin cifras.
  const S = 2048, T = 24, m = S / T, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d');
  const cuad = (l, col) => { g.fillStyle = col; g.fillRect(S / 2 - l * m / 2, S / 2 - l * m / 2, l * m, l * m); };
  g.fillStyle = '#B58E62'; g.fillRect(0, 0, S, S); // fuera: madera
  cuad(9.6, '#8F9A86'); cuad(7.2, '#B5543F'); cuad(6.0, '#D9C995');
  g.strokeStyle = 'rgba(60,45,25,0.25)'; g.lineWidth = 3;
  for (let x = -4.8; x <= 4.81; x += 1.2) { g.beginPath(); g.moveTo(S / 2 + x * m, S / 2 - 4.8 * m); g.lineTo(S / 2 + x * m, S / 2 + 4.8 * m); g.moveTo(S / 2 - 4.8 * m, S / 2 + x * m); g.lineTo(S / 2 + 4.8 * m, S / 2 + x * m); g.stroke(); }
  for (const x of [-1.75, 1.75]) { g.fillStyle = '#B5543F'; g.fillRect(S / 2 + (x - 0.4) * m, S / 2 - 0.4 * m, 0.8 * m, 0.8 * m); g.strokeStyle = COLOR.papel; g.lineWidth = 6; g.strokeRect(S / 2 + (x - 0.4) * m, S / 2 - 0.4 * m, 0.8 * m, 0.8 * m); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  const p = new THREE.Mesh(new THREE.PlaneGeometry(T, T), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 }));
  p.rotation.x = -Math.PI / 2; p.position.y = 0.004; p.receiveShadow = true; escena.add(p);
}

// ---------- escena completa ----------
export function montar({ escala = window.ESCALA || 1 } = {}) {
  const esc = crearEscenario({ escala, suelo: 'tatami', fondo: 'degradado', mapaSombra: 4096 });
  const E = esc.escena; E.fog = null;
  const w = Math.round(W * escala), h = Math.round(H * escala);
  esc.renderer.setSize(w, h, false); esc.camara.aspect = W / H; esc.camara.far = 200;
  Object.assign(esc.luces.clave.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10, near: 0.5, far: 40 });
  esc.luces.clave.position.set(-6, 12, 5); esc.luces.clave.shadow.camera.updateProjectionMatrix();
  suelo(E);
  const neutro = { gi: '#2E3848' }, pant = { pantalon: '#8D8B86' };
  const G = {
    ao: figura('ao', { cinturon: CINTURON_AO }), aka: figura('aka', { cinturon: CINTURON_AKA }),
    arbitro: figura('arbitro', neutro, pant),
    j1: figura('j1', neutro, pant), j2: figura('j2', neutro, pant), j3: figura('j3', neutro, pant), j4: figura('j4', neutro, pant),
    entAo: figura('entAo', { gi: '#2A4678' }, { pantalon: '#2A4678' }), entAka: figura('entAka', { gi: '#8C2A30' }, { pantalon: '#8C2A30' }),
    kansa: figura('kansa', neutro, pant), sup: figura('sup', neutro, pant), anot: figura('anot', neutro, pant), crono: figura('crono', neutro, pant), video: figura('video', neutro, pant)
  };
  for (const f of Object.values(G)) E.add(f.grupo);
  const mirar = (f, x, z, tx, tz) => f.colocar(x, z, Math.atan2(tx - x, tz - z) * 180 / Math.PI);
  // AO izquierda, AKA derecha; árbitro abajo mirando a la mesa (arriba); 1-2 a su izquierda (pantalla izq.), 3-4 a su derecha.
  mirar(G.ao, -1.0, 0, 1, 0).poner(POSE.guardia); mirar(G.aka, 1.0, 0, -1, 0).poner(POSE.guardia);
  protecciones(G.ao, CINTURON_AO); protecciones(G.aka, CINTURON_AKA);
  G.arbitro.colocar(0, 2.0, 180).poner(POSE.arbitroDirige);
  for (const [n, x, z] of [['j1', -3.9, 3.9], ['j2', -3.9, -3.9], ['j3', 3.9, -3.9], ['j4', 3.9, 3.9]]) {
    const f = mirar(G[n], x, z, 0, 0).poner(POSE.sentado); silla(E, f);
    f.roja = bandera(f, 'D', '#C8102E'); f.azul = bandera(f, 'I', '#1F4C9A');
  }
  mirar(G.entAo, -3.9, -5.5, -0.5, -6.3).poner(POSE.sentado); silla(E, G.entAo);
  mirar(G.entAka, 3.9, -5.5, 0.5, -6.3).poner(POSE.sentado); silla(E, G.entAka);
  // mesa oficial y quienes se sientan en ella (de izquierda a derecha)
  for (const [n, x] of [['crono', -2.1], ['anot', -1.05], ['kansa', 0], ['sup', 1.05], ['video', 2.1]]) { G[n].colocar(x, -6.45, 0).poner(n === 'kansa' ? POSE.silbato : POSE.sentado); G[n].silla = silla(E, G[n]); }
  const mesa = new THREE.Group(); mesa.position.set(0, 0, -5.65); E.add(mesa);
  caja(mesa, 5.4, 0.08, 0.8, '#7C5229', 0, 0.8, 0); caja(mesa, 5.4, 0.55, 0.05, '#5E3C1F', 0, 0.5, 0.38);
  for (const x of [-2.6, 2.6]) caja(mesa, 0.08, 0.8, 0.7, '#4A321E', x, 0.4, 0);
  // objetos de mesa: papel, reloj, pantalla del juez de vídeo
  for (const x of [-1.05, 1.05]) caja(mesa, 0.42, 0.012, 0.3, '#FBF7EE', x, 0.85, 0.02);
  const reloj = pieza(mesa, new THREE.CylinderGeometry(0.19, 0.19, 0.06, 32), '#1A1A1A', -2.1, 0.87, 0.05);
  pieza(mesa, new THREE.CylinderGeometry(0.15, 0.15, 0.062, 32), '#FBF7EE', reloj.position.x, 0.875, 0.05); caja(mesa, 0.02, 0.01, 0.13, '#1A1A1A', -2.1, 0.912, 0);
  const pantalla = new THREE.Group(); pantalla.position.set(2.1, 0.84, 0.05); mesa.add(pantalla);
  caja(pantalla, 0.7, 0.45, 0.05, '#1A1A1A', 0, 0.25, 0).rotation.x = -0.6; caja(pantalla, 0.62, 0.37, 0.012, '#9FC0D6', 0, 0.266, 0.024).rotation.x = -0.6;
  // silbato (mano del kansa, en rojo de marca para destacarlo) y tarjeta crema (mano del entrenador de AKA)
  const silbato = pieza(G.kansa.k.j.munecaD, new THREE.CapsuleGeometry(0.035, 0.07, 6, 12), '#C8102E', 0, -0.1, 0.02); silbato.rotation.z = Math.PI / 2;
  const tarjeta = caja(G.entAka.k.j.munecaD, 0.2, 0.3, 0.015, '#F6E7C1', 0, -0.22, 0); tarjeta.visible = false;

  // juez de vídeo y pantalla: ocultos salvo en la diapositiva 6 (solo existen si hay videorrevisión)
  const conVideo = (v) => { G.video.grupo.visible = G.video.silla.visible = pantalla.visible = v; };
  conVideo(false);
  // bandera roja en alto, legible desde la cámara: asta vertical sobre la mano y paño de frente. f 0 = bajada (en la mano), 1 = arriba del todo.
  const altas = {};
  function alzaRoja(n, f) { // llamar DESPUÉS de poner la pose del juez
    const j = G[n];
    if (!altas[n]) { const g = new THREE.Group(); pieza(g, new THREE.CylinderGeometry(0.045, 0.045, 1.5, 8), '#4A321E', 0, 0.75, 0); const p = caja(g, 0.95, 0.7, 0.03, '#C8102E', (j.x < 0 ? 1 : -1) * 0.48, 1.3, 0); p.rotation.x = -0.6; p.material.emissive.set('#5A0712'); E.add(g); altas[n] = g; }
    const arriba = f > 0.5; j.roja.visible = !arriba; altas[n].visible = arriba;
    if (arriba) { altas[n].position.copy(j.punto('manoD')); altas[n].scale.setScalar(0.6 + 0.4 * f); }
  }
  const ctx = document.getElementById('c').getContext('2d');
  // cámara: plano completo por defecto. elevación 60°, desde abajo del plano (azimut 0). bajar = px que se desplaza hacia abajo (sitio para la tarjeta)
  function camara({ centro = [0, 0.6, -1.0], distancia = 33, elevacion = 60, fov = 22, bajar = 130 } = {}) {
    esc.orbita({ centro, distancia, elevacion, azimut: 0, fov });
    esc.camara.setViewOffset(W, H, 0, -bajar, W, H); esc.camara.updateMatrixWorld();
  }
  const pinta = () => { esc.renderer.render(E, esc.camara); ctx.imageSmoothingQuality = 'high'; ctx.drawImage(esc.lienzoGL, 0, 0, W, H); };
  // activos: nombres que se ven al 100 %; el resto de figuras queda al 40 % (dos pasadas). null = todos.
  function dibujar(activos = null) {
    ctx.globalAlpha = 1;
    if (!activos) return pinta();
    const otros = Object.values(G).filter((f) => !activos.includes(f.nombre));
    const antes = otros.map((f) => f.grupo.visible);
    for (const f of otros) f.grupo.visible = false;
    pinta();
    otros.forEach((f, i) => { f.grupo.visible = antes[i]; });
    ctx.globalAlpha = 0.4; pinta(); ctx.globalAlpha = 1;
  }
  const proy = (v) => { const q = v.clone().project(esc.camara); return { x: (q.x + 1) / 2 * W, y: (1 - q.y) / 2 * H }; };
  // miniatura del plano completo con punto rojo. Llamar ANTES de dibujar(): usa el lienzo y lo deja para sobrescribir.
  function miniatura(nombres) {
    camara({ bajar: 0 }); pinta();
    const mw = 260, mh = 325, c = document.createElement('canvas'); c.width = mw; c.height = mh; const g = c.getContext('2d');
    g.drawImage(ctx.canvas, 0, 0, mw, mh);
    for (const n of [].concat(nombres)) { const p = proy(G[n].punto('pecho')); g.beginPath(); g.arc(p.x * mw / W, p.y * mh / H, 15, 0, 7); g.fillStyle = COLOR.rojo; g.fill(); g.lineWidth = 4; g.strokeStyle = '#FFF'; g.stroke(); }
    return (x = W - mw - 40, y = H - mh - 40) => { ctx.fillStyle = COLOR.tinta; ctx.fillRect(x - 6, y - 6, mw + 12, mh + 12); ctx.drawImage(c, x, y); };
  }
  return { esc, ctx, G, camara, dibujar, proy, miniatura, tarjetaVideo: tarjeta, pantalla, conVideo, alzaRoja };
}

// ---------- texto ----------
const redondo = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
function ajusta(g, txt, size, max) { let s = size; do { g.font = `900 ${s}px ${FUENTE}`; if (g.measureText(txt).width <= max) break; s -= 2; } while (s > 48); return s; }
// lineas: [{ t, s (px), c }] ; tarjeta papel centrada con borde superior en y
export function tarjeta(g, lineas, { y = 40, fondo = COLOR.papel } = {}) {
  g.save(); g.textAlign = 'center'; g.textBaseline = 'middle';
  const alto = lineas.reduce((a, l) => a + l.s * 1.18, 0) + 44;
  g.shadowColor = 'rgba(40,20,5,0.3)'; g.shadowBlur = 24; g.shadowOffsetY = 8; g.fillStyle = fondo; redondo(g, 60, y, W - 120, alto, 24); g.fill(); g.shadowColor = 'transparent';
  let yy = y + 22;
  for (const l of lineas) { const s = ajusta(g, l.t, l.s, W - 170); g.font = `900 ${s}px ${FUENTE}`; g.fillStyle = l.c || COLOR.tinta; g.fillText(l.t, W / 2, yy + l.s * 0.59); yy += l.s * 1.18; }
  g.restore(); return y + alto;
}
// rótulo ≥ 48 px centrado en (x, y); `a` = punto {x,y} al que señala
export function chip(g, txt, x, y, { a = null, s = 50, fondo = COLOR.papel, color = COLOR.tinta, ajustar = true } = {}) {
  g.save(); g.font = `900 ${s}px ${FUENTE}`; const w = g.measureText(txt).width + 36, h = s + 28;
  if (ajustar) x = Math.max(60 + w / 2, Math.min(W - 60 - w / 2, x));
  if (a) { g.strokeStyle = COLOR.tinta; g.lineWidth = 5; g.beginPath(); g.moveTo(x, y); g.lineTo(a.x, a.y); g.stroke(); }
  g.fillStyle = fondo; redondo(g, x - w / 2, y - h / 2, w, h, 16); g.fill(); g.lineWidth = 3; g.strokeStyle = COLOR.tinta; g.stroke();
  g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, x, y + 2); g.restore();
}
export function contador(g, n) { g.save(); g.font = `700 34px ${FUENTE}`; g.fillStyle = 'rgba(244,239,230,0.95)'; g.strokeStyle = COLOR.tinta; g.lineWidth = 5; g.textAlign = 'left'; g.strokeText(`${n}/6`, 60, H - 46); g.fillText(`${n}/6`, 60, H - 46); g.restore(); }
