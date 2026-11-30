// Renderizador genérico de un tramo (pasos desde..hasta) del embusen. Tiempos: 0,45 s de entrada y 0,8 s de reposo final.
import { ctx as c, U, MAPA as P, suelo, embusenGris, seg, huellas, arcoGiro, karateka, kiai, flecha, texto, pie, rotuloVersion, rotuloPaso, ROJO, TEC } from './comun.js';
export function tramo({ desde, hasta, dur, texto: txt, etiqueta = 'Según fuentes', kiaiEn = null }) {
  window.DURACION = dur; const n = hasta - desde + 1, t0 = 0.45, w = (dur - t0 - 0.9) / n;
  window.render = (t) => {
    suelo(c); embusenGris(c, P);
    for (let i = 1; i < desde; i++) seg(c, P, i, 1, { alfa: 0.35, w: 14 });
    huellas(c, P, 0);
    for (let i = 1; i < desde; i++) huellas(c, P, i, { alfa: 0.35 });
    let kx = P[desde - 1].x, ky = P[desde - 1].y, ka = P[desde - 1].a, tec = '', pt = 0, lado = 'R', paso = desde, arco = null, kp = 0, kpos = null;
    for (let i = desde; i <= hasta; i++) {
      const s0 = t0 + (i - desde) * w, tau = (t - s0) / w, a = P[i - 1], b = P[i];
      if (tau < 0) { if (i === desde) { kx = a.x; ky = a.y; ka = a.a; } break; }
      const gi = U.easeInOut(U.prog(tau, 0, 0.35)), mv = U.easeInOut(U.prog(tau, 0.28, 0.72)), tc = U.easeOut(U.prog(tau, 0.4, 0.8));
      kx = a.x + (b.x - a.x) * mv; ky = a.y + (b.y - a.y) * mv; ka = a.a + (b.a - a.a) * gi; tec = TEC[i - 1]; pt = tc; lado = b.lado; paso = i;
      seg(c, P, i, mv, { cab: true });
      if (tau >= 0.7) huellas(c, P, i, { sello: 1 + 0.3 * Math.max(0, 1 - (tau - 0.7) / 0.12) });
      if (b.g) arco = { x: a.x, y: a.y, a0: a.a, a1: b.a, f: gi, alfa: 1 - U.prog(tau, 0.75, 1.05) };
      if (kiaiEn === i) kp = U.prog(tau, 0.65, 1.2), kpos = [kx, ky];
    }
    // pasos ya completados del tramo (huellas y trazo) se redibujan: la ruta ya se dibujó al pasar; recalcular
    for (let i = desde; i < paso; i++) { seg(c, P, i, 1, { cab: true }); huellas(c, P, i); }
    if (arco) arcoGiro(c, arco.x, arco.y, arco.a0, arco.a1, arco.f, { alfa: arco.alfa });
    karateka(c, kx, ky, ka, 1.3, { tec: tec, p: pt, lado });
    if (kpos && kp > 0) { kiai(c, kpos[0], kpos[1], kp); texto(c, 'KIAI', kpos[0] + 190, kpos[1] + 10, 76, { color: ROJO, halo: 16, alfa: U.clamp(kp * 4) }); }
    rotuloVersion(c); rotuloPaso(c, 'Paso ' + paso);
    pie(c, txt, { etiqueta });
  };
}
