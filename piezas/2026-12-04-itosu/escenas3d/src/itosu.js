// Assets propios de la pieza «Itosu» (lista cerrada del storyboard). Sobre animacion/3d/historia3d.js, sin modificarlo.
// Importar: import * as I from './itosu.js'  (rutas relativas a animacion/3d: ../../../../animacion/3d/)
// Todo es determinista: el estado sale de los argumentos p/t (0..1 o segundos).
import { THREE, crearAlumno, crearMaestro, anadirMaestro, FUENTE_KANJI } from '../../../../animacion/3d/historia3d.js';
import { mezclar } from '../../../../animacion/3d/karateka3d.js';
const TINTA = '#1A1A1A', ROJO = '#C8102E', PAPEL = '#F4EFE6';
const cl = (x) => Math.max(0, Math.min(1, x)), ease = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const lienzo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const textura = (c) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };

// ---- 1. Niños en fila (silueta de tinta, escala infantil) con golpe ----
// o: { n: 6, origen: [0, 0], separacion: 0.95, escala: 0.62, rumbo: 0, color: TINTA }
// nin.pose(P, g, t)  g 0..1 = golpe (0 firmes, 1 tsuki extendido). nin.destello(g) = rojo del golpe. nin.colocar(x,z)
export function crearNinos(esc, o = {}) {
  o = Object.assign({ n: 6, origen: [0, 0], separacion: 0.5, escala: 0.62, rumbo: 0, color: TINTA }, o);
  const grupo = new THREE.Group(); esc.escena.add(grupo);
  const miembros = [], dest = [];
  const mRojo = new THREE.MeshBasicMaterial({ color: ROJO, transparent: true, opacity: 0, depthTest: false });
  for (let i = 0; i < o.n; i++) {
    const k = crearAlumno(i + 3, { cinturon: 'blanco' }); k.silueta(o.color); k.verRostro?.(false);
    k.raiz.scale.setScalar(o.escala); grupo.add(k.raiz); miembros.push(k);
    const d = new THREE.Mesh(new THREE.SphereGeometry(0.04 * o.escala * 1.6, 16, 12), mRojo); d.renderOrder = 10; grupo.add(d); dest.push(d);
  }
  const nin = {
    miembros, grupo, escala: o.escala,
    colocar(x = o.origen[0], z = o.origen[1], rumbo = o.rumbo) {
      miembros.forEach((k, i) => { const lx = (i - (o.n - 1) / 2) * o.separacion * o.escala / 0.62; k.colocar(x + lx, z, rumbo); dest[i].userData.base = V3(x + lx, 0, z); });
      return nin;
    },
    // golpe al unísono con ligero desfase (df s)
    pose(P, g, df = 0) {
      miembros.forEach((k, i) => k.aplicarPose(mezclar(P['pies-juntos'], P['choku-zuki-kiai'], ease(g - i * df))));
      return nin;
    },
    destello(g) { // esfera roja pequeña ante el puño, solo durante el impacto (g ≈ 1)
      const a = cl((g - 0.7) / 0.3);
      mRojo.opacity = a * 0.95;
      dest.forEach((d) => { const b = d.userData.base || V3(0, 0, 0); d.position.set(b.x + 0.05, o.escala * 1.12, b.z + 0.62 * o.escala); d.scale.setScalar(0.6 + a * 0.8); });
      return nin;
    },
    visible(v) { grupo.visible = v; miembros.forEach((k) => { k.raiz.visible = v; }); return nin; }
  };
  return nin.colocar();
}

// ---- 2. Edificios sencillos: 'primaria' | 'instituto' | 'normal' ----
// ed.colocar(x, z, rumbo), ed.entrar(p, lado=-1|1, dist=9) desliza desde el lateral. Tejas gris, muros papel/yeso, contorno de tinta.
export function crearEdificio(tipo = 'primaria', o = {}) {
  const T = { primaria: { w: 5.2, h: 2.6, pisos: 1, vent: 3 }, instituto: { w: 6.4, h: 5.0, pisos: 2, vent: 4 }, normal: { w: 6.4, h: 5.0, pisos: 2, vent: 3, fronton: true } }[tipo];
  const raiz = new THREE.Group(), prof = 3;
  const mMuro = new THREE.MeshStandardMaterial({ color: tipo === 'primaria' ? '#EFE5D3' : '#E6DCC8', roughness: 0.9 });
  const mTeja = new THREE.MeshStandardMaterial({ color: '#5A5E68', roughness: 0.8 });
  const mVent = new THREE.MeshStandardMaterial({ color: '#2A2C36', roughness: 0.6 });
  const mMad = new THREE.MeshStandardMaterial({ color: '#7A5638', roughness: 0.85 });
  const mLin = new THREE.LineBasicMaterial({ color: TINTA });
  const add = (g, m, x, y, z, lin = true) => { const me = new THREE.Mesh(g, m); me.position.set(x, y, z); me.castShadow = me.receiveShadow = true; raiz.add(me);
    if (lin) { const l = new THREE.LineSegments(new THREE.EdgesGeometry(g), mLin); l.position.copy(me.position); raiz.add(l); } return me; };
  add(new THREE.BoxGeometry(T.w, T.h, prof), mMuro, 0, T.h / 2, 0);
  // tejado a dos aguas hacia el frente: prisma triangular
  const sh = new THREE.Shape(); sh.moveTo(-T.w / 2 - 0.5, 0); sh.lineTo(T.w / 2 + 0.5, 0); sh.lineTo(0, 1.4); sh.closePath();
  const tej = new THREE.ExtrudeGeometry(sh, { depth: prof + 0.8, bevelEnabled: false }); tej.translate(0, 0, -(prof + 0.8) / 2);
  add(tej, mTeja, 0, T.h, 0);
  const z = prof / 2 + 0.02;
  for (let p = 0; p < T.pisos; p++) for (let i = 0; i < T.vent; i++) {
    const x = (i - (T.vent - 1) / 2) * (T.w / (T.vent + 0.4));
    if (p === 0 && i === Math.floor(T.vent / 2) && T.vent % 2) add(new THREE.BoxGeometry(0.9, 1.7, 0.08), mMad, x, 0.85, z, true);       // puerta
    else if (p === 0 && T.vent % 2 === 0 && i === T.vent / 2) add(new THREE.BoxGeometry(0.9, 1.7, 0.08), mMad, x - (T.w / (T.vent + 0.4)) / 2, 0.85, z, true);
    else add(new THREE.BoxGeometry(0.9, 0.9, 0.08), mVent, x, 1.5 + p * 2.2, z, true);
  }
  if (T.fronton) { const f = new THREE.Shape(); f.moveTo(-1.5, 0); f.lineTo(1.5, 0); f.lineTo(0, 1.1); f.closePath();
    const fg = new THREE.ExtrudeGeometry(f, { depth: 0.3, bevelEnabled: false }); add(fg, mMuro, 0, T.h + 0.1, z + 0.1); add(new THREE.BoxGeometry(3.2, 0.2, 0.5), mTeja, 0, T.h, z + 0.1, false); }
  const ed = { raiz, tipo, ancho: T.w, alto: T.h + 1.4, base: V3(0, 0, 0), rumbo: 0,
    colocar(x, zz, rumbo = 0) { ed.base.set(x, 0, zz); ed.rumbo = rumbo; raiz.position.set(x, 0, zz); raiz.rotation.y = rumbo * Math.PI / 180; return ed; },
    entrar(p, lado = -1, dist = 9) { raiz.position.set(ed.base.x + lado * dist * (1 - ease(p)), 0, ed.base.z); raiz.visible = p > 0; return ed; } };
  return ed;
}

// ---- 3. Pergamino «10» que se despliega (hacia abajo desde una varilla superior) ----
// per.abrir(p) 0..1; per.colocar(x,y,z). Papel con «10» grande en rojo y líneas de tinta que insinúan texto (sin texto legible).
export function crearPergamino10(o = {}) {
  o = Object.assign({ ancho: 1.5, alto: 2.2, texto: '10' }, o);
  const c = lienzo(512, 768), g = c.getContext('2d');
  g.fillStyle = '#F7F1E4'; g.fillRect(0, 0, 512, 768);
  g.strokeStyle = 'rgba(138,132,122,0.6)'; g.lineWidth = 6; g.strokeRect(14, 14, 484, 740);
  g.fillStyle = ROJO; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 330px ${FUENTE_KANJI}, sans-serif`; g.fillText(o.texto, 256, 300);
  g.fillStyle = 'rgba(26,26,26,0.55)'; for (let i = 0; i < 6; i++) g.fillRect(80, 520 + i * 32, i % 3 === 2 ? 250 : 352, 8);
  const tex = textura(c);
  const raiz = new THREE.Group();
  const papel = new THREE.Mesh(new THREE.PlaneGeometry(o.ancho, 1), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, side: THREE.DoubleSide }));
  papel.castShadow = true; raiz.add(papel);
  const mV = new THREE.MeshStandardMaterial({ color: '#6B4630', roughness: 0.7 });
  const varA = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, o.ancho + 0.3, 16), mV), varB = varA.clone();
  varA.rotation.z = varB.rotation.z = Math.PI / 2; raiz.add(varA, varB);
  const per = { raiz, abrir(p) {
      const e = ease(p), h = Math.max(0.02, o.alto * e);
      papel.scale.y = h; papel.position.y = -h / 2; varB.position.y = -h; varA.position.y = 0; raiz.visible = p > 0;
      // el contenido se revela: mapa recortado de arriba abajo
      tex.repeat.set(1, e || 0.01); tex.offset.set(0, 1 - (e || 0.01)); return per; },
    colocar(x, y, z, rumbo = 0) { raiz.position.set(x, y, z); raiz.rotation.y = rumbo * Math.PI / 180; return per; } };
  return per.abrir(1);
}

// ---- 4. Embusen en H en el suelo (trazo de tinta que se dibuja) + rótulo giratorio Pinan/Heian ----
// emb.dibujar(p): 3 trazos (izq., travesaño, dcha.). emb.colocar(x, z). Líneas planas sobre el suelo, con puntos rojos en los extremos del recorrido.
export function crearEmbusen(o = {}) {
  o = Object.assign({ ancho: 2.4, largo: 3.4, grosor: 0.09 }, o);
  const raiz = new THREE.Group(), m = new THREE.MeshBasicMaterial({ color: TINTA }), mr = new THREE.MeshBasicMaterial({ color: ROJO });
  const tr = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), me = new THREE.Mesh(new THREE.BoxGeometry(o.grosor, 0.01, 1), m);
    me.position.set((x0 + x1) / 2, 0.012, (z0 + z1) / 2); me.rotation.y = Math.atan2(x1 - x0, z1 - z0); me.userData = { x0, z0, x1, z1, L }; raiz.add(me); return me; };
  const a = o.ancho / 2, l = o.largo / 2;
  const trazos = [tr(-a, l, -a, -l), tr(-a, 0, a, 0), tr(a, -l, a, l)];
  const punto = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.02, 24), mr); punto.position.y = 0.02; raiz.add(punto);
  const emb = { raiz, dibujar(p) {
      const q = cl(p) * 3; let ux = -a, uz = l;
      trazos.forEach((me, i) => { const f = cl(q - i), d = me.userData; me.scale.z = Math.max(0.0001, d.L * f); me.visible = f > 0;
        me.position.set(d.x0 + (d.x1 - d.x0) * f / 2, 0.012, d.z0 + (d.z1 - d.z0) * f / 2); if (f > 0) { ux = d.x0 + (d.x1 - d.x0) * f; uz = d.z0 + (d.z1 - d.z0) * f; } });
      punto.position.x = ux; punto.position.z = uz; punto.visible = p > 0; return emb; },
    colocar(x, z) { raiz.position.set(x, 0, z); return emb; },
    // puntos del recorrido (para que la silueta camine el trazo): p 0..1 → [x, z] mundo
    punto(p) { const q = cl(p) * 3, i = Math.min(2, Math.floor(q)), f = q - i, d = trazos[i].userData; return [raiz.position.x + d.x0 + (d.x1 - d.x0) * f, raiz.position.z + d.z0 + (d.z1 - d.z0) * f]; } };
  return emb.dibujar(1);
}
// Rótulo: cartel de papel con dos caras. rot.girar(p): 0 = «Pinan», 1 = «Heian» (da la vuelta sobre el eje vertical).
export function crearRotulo(o = {}) {
  o = Object.assign({ a: 'Pinan', b: 'Heian', ancho: 2.2, alto: 0.9 }, o);
  const cara = (txt) => { const c = lienzo(768, 320), g = c.getContext('2d'); g.fillStyle = '#F7F1E4'; g.fillRect(0, 0, 768, 320);
    g.strokeStyle = TINTA; g.lineWidth = 10; g.strokeRect(10, 10, 748, 300); g.fillStyle = TINTA; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = '900 170px "Helvetica Neue", Arial, sans-serif'; g.fillText(txt, 384, 170); return textura(c); };
  const geo = new THREE.PlaneGeometry(o.ancho, o.alto), raiz = new THREE.Group(), pivote = new THREE.Group(); raiz.add(pivote);
  const f = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: cara(o.a) })), b = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: cara(o.b) }));
  b.rotation.y = Math.PI; f.position.z = 0.01; b.position.z = -0.01; pivote.add(f, b);
  const poste = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.0, 8), new THREE.MeshStandardMaterial({ color: '#6B4630' })); poste.position.y = -o.alto / 2 - 0.5; raiz.add(poste);
  const rot = { raiz, girar(p) { pivote.rotation.y = ease(p) * Math.PI; pivote.position.y = Math.sin(ease(p) * Math.PI) * 0.12; return rot; },
    colocar(x, y, z, rumbo = 0) { raiz.position.set(x, y, z); raiz.rotation.y = rumbo * Math.PI / 180; return rot; } };
  return rot;
}

// ---- Maestro: SIEMPRE silueta sin rostro (pose existente maestro-seiza-pincel; de pie: maestro-pie-escribiendo / maestro-manos-atras) ----
export function crearMaestroSilueta(esc) { return anadirMaestro(esc, crearMaestro({ silueta: TINTA })); }
export { ease, cl, TINTA, ROJO, PAPEL };

// Fondo de papel de marca (#F4EFE6): sustituye el degradado/suelo de madera por papel y aleja la niebla (siluetas bien oscuras).
export function fondoPapel(esc, o = {}) {
  const c = new THREE.Color(o.color || '#F4EFE6'); esc.escena.background = c; esc.escena.fog = new THREE.Fog(c, o.near ?? 30, o.far ?? 70);
  esc.escena.traverse((m) => { if (m.isMesh && m.geometry?.type === 'PlaneGeometry' && m.geometry.parameters.width === 24) { m.material.map = null; m.material.color.set(o.suelo || '#FFF9EE'); m.material.roughness = 1; m.material.needsUpdate = true; } });
  return esc;
}
