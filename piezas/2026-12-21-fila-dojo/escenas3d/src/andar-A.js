// Tramo A: caminar por tramos (polilíneas) con giro suavizado. Determinista.
import * as C from './fila.js';
const { U } = C;
const largos = (p) => p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1]));
const uu = (s, t) => U.clamp((t - s.t0) / (s.t1 - s.t0));
function punto(pts, u) {
  const L = largos(pts); let r = L.reduce((a, b) => a + b, 0) * u, i = 0;
  while (i < L.length - 1 && r > L[i]) r -= L[i++];
  const f = L[i] ? r / L[i] : 0, a = pts[i], b = pts[i + 1];
  return { x: a[0] + (b[0] - a[0]) * f, z: a[1] + (b[1] - a[1]) * f, dir: Math.atan2(b[0] - a[0], b[1] - a[1]) };
}
// segs: [{t0,t1,pts:[[x,z],…]}] en orden; reposo = rumbo (grados) cuando está parado.
export function estado(segs, t) {
  let s = segs[0]; for (const g of segs) if (t >= g.t0) s = g;
  const u = uu(s, t), p = punto(s.pts, u), d = largos(s.pts).reduce((a, b) => a + b, 0);
  const n = Math.max(1, Math.round(d / C.LARGO_PASO));
  return { ...p, u, n, andando: u > 0 && u < 1, amp: Math.min(1, Math.min(u, 1 - u) * n * 2) };
}
export function andar(k, P, t, segs, reposo, pose, opciones) {
  const e = estado(segs, t); let sx = 0, cx = 0;
  for (let i = -3; i <= 3; i++) { const q = estado(segs, t + i / 30), a = q.andando ? q.dir : reposo * Math.PI / 180; sx += Math.sin(a); cx += Math.cos(a); }
  k.colocar(e.x, e.z, Math.atan2(sx, cx) * 180 / Math.PI);
  C.posar(k, e.andando ? C.mezclar(pose, C.poseAndar(P, e.u * e.n, 1), e.amp) : pose, opciones);
  return e;
}
