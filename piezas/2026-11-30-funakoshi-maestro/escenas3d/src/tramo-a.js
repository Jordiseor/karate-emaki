// Ayudas locales del tramo A (planos 2-4). No toca maestro.js.
export const cierre = (esc, punto, { distancia = 3.2, fov = 30, azimut = 20, elevacion = 8 } = {}) =>
  esc.orbita({ centro: [punto.x, punto.y, punto.z], distancia, azimut, elevacion, fov });
// Silueta plana (sin sombreado) de un color: se ve igual de clara de noche. Respeta el rojo del cinturón.
export const siluetaPlana = (M, k, color) => {
  const m = new M.THREE.MeshBasicMaterial({ color });
  k.raiz.traverse((q) => { if (q.isMesh && q.renderOrder !== 1 && !q.material.vertexColors && q.material && q.material.color && q.material.color.getHexString() !== 'c8102e') q.material = m; });
};
