// KARATE EMAKI · tramo A (planos 1-5) · utilidades propias (no tocan animacion/ ni obi-dia.js)
import { Karateka3D, cargarPoses, mezclar } from '../../../../animacion/3d/karateka3d.js';
import { crearObi, THREE } from '../../../../animacion/3d/obi3d.js';
import { crearEscenario } from '../../../../animacion/3d/escenario.js';
import { overlay } from '../../../../animacion/3d/overlay2d.js';
export { Karateka3D, cargarPoses, mezclar, crearObi, THREE, crearEscenario, overlay };
export { crearSempai, solapaInvertida } from './obi-dia.js';
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const OBI = '#E6DFD2', CONTORNO = '#2B241C', ROJO = '#C8102E';
export const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

// contorno de tinta: copia de la malla con la misma geometría, cara trasera, inflada a lo largo de la normal
export function contorno(mesh, grosor = 0.007) {
  const mat = new THREE.MeshBasicMaterial({ color: CONTORNO, side: THREE.BackSide });
  mat.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `vec3 transformed = position + normalize(normal) * ${grosor.toFixed(4)};`); };
  const m = new THREE.Mesh(mesh.geometry, mat); m.frustumCulled = false; m.scale.copy(mesh.scale);
  mesh.parent.add(m); return m;
}
// obi de la biblioteca con color blanco roto y contorno marcado (en todos los planos)
export function obiAlumno(k, esc) {
  const obi = crearObi(k, { color: OBI }); esc.escena.add(obi.raiz);
  const marco = obi.raiz.children[0], base = [...marco.children], par = base.map((m) => [m, contorno(m)]);
  const poner = obi.poner; obi.poner = (p, o) => { poner(p, o); for (const [m, c] of par) { c.visible = m.visible && obi.raiz.visible; c.position.copy(m.position); c.scale.copy(m.scale).multiplyScalar(m === obi.nudo ? 1.12 : 1); } return obi; };
  return obi;
}
export function alumno3D(esc) { const k = new Karateka3D({ cinturon: OBI }); esc.escena.add(k.raiz); k.colocar(0, 0, 0); return k; }

// cámara subjetiva: ojos mirando abajo, «arriba» de pantalla = delante. Un único encuadre por plano
export function povCam(esc, k, { t = 0, baja = 0, temblor = 1, mirar = [0, 1.0, 0.2], pos = [0, 1.7, 0.62], fov = 66 } = {}) {
  k.j.cabezaMalla.visible = false;
  const tr = Math.sin(t * 23) * 0.004 * temblor, ty = Math.sin(t * 17 + 1) * 0.004 * temblor, cam = esc.camara;
  cam.up.set(0, 0, 1); cam.position.set(pos[0] + tr, pos[1] + ty, pos[2]); cam.fov = fov; cam.updateProjectionMatrix();
  cam.lookAt(mirar[0], mirar[1] - baja, mirar[2]); cam.updateMatrixWorld(); cam.up.set(0, 1, 0);
}

// cinta plana (cinturón sujeto): una banda por una curva, con contorno. Se rehace cada fotograma.
export function crearCinta(esc, { ancho = 0.055 } = {}) {
  const g = new THREE.Group(); esc.escena.add(g);
  const mat = new THREE.MeshStandardMaterial({ color: OBI, roughness: 0.78, side: THREE.DoubleSide });
  const matC = new THREE.MeshBasicMaterial({ color: CONTORNO, side: THREE.DoubleSide });
  const marca = new THREE.MeshBasicMaterial({ color: CONTORNO, side: THREE.DoubleSide });
  let hijos = [];
  const banda = (P, N, a, m, y0 = 0, i0 = 0, i1 = P.length - 1) => {
    const pos = [], idx = [], T = V3(0, 0, 0), W = V3(0, 0, 0);
    for (let i = i0; i <= i1; i++) {
      T.subVectors(P[Math.min(P.length - 1, i + 1)], P[Math.max(0, i - 1)]).normalize();
      W.crossVectors(N(i), T); if (W.lengthSq() < 1e-4) W.set(1, 0, 0); W.normalize();
      pos.push(P[i].x + W.x * a / 2, P[i].y + y0, P[i].z + W.z * a / 2, P[i].x - W.x * a / 2, P[i].y + y0, P[i].z - W.z * a / 2);
      if (i < i1) { const b = (i - i0) * 2; idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); }
    }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals();
    const me = new THREE.Mesh(geo, m); me.frustumCulled = false; me.castShadow = true; g.add(me); hijos.push(me); return me;
  };
  return {
    // pts: puntos de control; N: normal de la cinta (vector fijo o función); rayita: dibuja la marca en la punta final
    poner(pts, { N = V3(0, 1, 0), rayita = true } = {}) {
      for (const h of hijos) { g.remove(h); h.geometry.dispose(); } hijos = [];
      const P = new THREE.CatmullRomCurve3(pts, false, 'centripetal').getPoints(160), Nf = typeof N === 'function' ? N : () => N;
      const c = banda(P, Nf, ancho + 0.016, matC, -0.004); c.renderOrder = 0;
      const b = banda(P, Nf, ancho, mat); b.renderOrder = 1;
      if (rayita) { const n = P.length; banda(P, Nf, ancho, marca, 0.0015, n - 14, n - 8); }
    }
  };
}
