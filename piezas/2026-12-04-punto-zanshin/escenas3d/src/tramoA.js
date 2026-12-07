// Tramo A (planos 1-4): montaje común. Cada plano-NN.html llama a montar(N).
import { crearEscenario, util as U } from '../../../../animacion/3d/escenario.js';
import { cargarPoses } from '../../../../animacion/3d/karateka3d.js';
import { crearPareja, crearAreaWKF, crearTecnica } from '../../../../animacion/3d/kumite3d.js';
import { overlay } from '../../../../animacion/3d/overlay2d.js';
import * as Q from './punto.js';
const cl = (x) => Math.max(0, Math.min(1, x)), lerp = (a, b, k) => a + (b - a) * k, sm = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
export function montar(N) {
  const ctx = document.getElementById('c').getContext('2d');
  const esc = crearEscenario({ escala: 0.5, suelo: 'tatami' }); esc.escena.fog.near = 16; esc.escena.fog.far = 60;
  const P = cargarPoses(), par = crearPareja(esc, { distancia: 1.6 }); crearAreaWKF(esc);
  const { aka, ao } = par; aka.cinturon('rojo');
  const X = crearTecnica(par, P, 'gyaku-zuki-jodan', { hueco: 0.02 });
  const DUR = { 1: 60, 2: 75, 3: 75, 4: 75 }[N]; window.DURACION = DUR / 30; window.__min = 9;
  const cam = (cy, dist, el = 2, dz = 0.12, fov = 26) => { const [x, z] = par.centro(); esc.sombraEn(x, z); esc.orbita({ centro: [0, cy, z + dz], distancia: dist, azimut: -90, elevacion: el, fov }); };
  const mar = (f) => Q.marcador(ctx, { valor: '0', y: 340, p: N === 1 ? 0.5 + 0.5 * cl(f / 8) : 1 });
  const texto = (s, f) => overlay.tarjeta(ctx, f / 30, { lineas: s, t0: N === 1 ? -1 : 0.03, size: 84, abajo: true });
  const poner = (tt, f = 0) => { X.poner(tt); const d = Q.distanciaCabeza(aka, ao, 'mano'); window.__min = Math.min(window.__min, d); if (d < 0.0195) console.warn('SEGURIDAD distancia mano-cabeza', d); if (f % 15 === 0) console.warn('dist plano', N, 'f', f, d.toFixed(4)); };
  const eo = U.easeOut;
  window.render = (t) => {
    const f = Math.min(DUR - 1, Math.round(t * 30)); let post = () => {};
    if (N === 1) {            // golpe lento, empuje 10,5 -> 6 hacia el puño
      poner(0.35 + 0.6 * eo(cl(f / 42)), f);
      const k = sm(f / 59); cam(lerp(1.0, 1.25, k), lerp(10.5, 6.0, k), 3, lerp(0, 0.1, k));
      post = () => { mar(f); texto(['¿Llegó y no hay punto?'], f); };
    } else if (N === 2) {     // primer plano, parpadeo, aspa
      poner(0.95, f); cam(1.5, lerp(2.8, 2.45, sm(f / 74)), 2, 0.2);
      ao.cara({ parpadeo: U.parpadeo(f / 30, [1.0, 2.1]) });
      post = () => { mar(f); const m = esc.proyectar(aka.punto('manoD')); Q.aspa(ctx, m.x, m.y, 170, cl((f - 15) / 9)); texto(['Llegar no basta'], f); };
    } else if (N === 3) {     // parada seca + flecha freno; cenital corto y vuelta
      poner(lerp(0.62, 0.95, eo(cl(f / 20))), f);
      const a = sm((f - 28) / 16) - sm((f - 56) / 16);   // 0 lateral, 1 cenital
      cam(lerp(1.5, 1.0, a), lerp(2.45, 5, a) + (f > 56 ? 0.2 * sm((f - 56) / 16) * (1 - a) : 0), lerp(2, 75, a), lerp(0.2, -0.1, a));
      post = () => { mar(f); const c = esc.proyectar(aka.punto('codoD')), m = esc.proyectar(aka.punto('manoD'));
        const pa = cl((f - 6) / 8) * (1 - cl((f - 26) / 6)); if (pa > 0) Q.flechaFreno(ctx, m.x - 310, m.y - 190, m.x - 30, m.y - 190, pa);
        texto(['Primero, el control'], f); };
    } else {                  // regla puño
      poner(lerp(0.5, 0.95, eo(cl(f / 16))), f); cam(1.5, 2.8, 2, 0.2);
      post = () => { mar(f); const [a, b] = Q.puntosRegla(aka, ao, 'mano'); Q.regla(ctx, esc, a, b, { texto: '2 cm', etiqueta: 'cabeza', etiquetaDy: 90, cota: -130, p: cl((f - 18) / 12) });
        texto(['Adultos.', 'Mano: 2 cm'], f); };
    }
    esc.dibujar(ctx); post();
    window.__ultimo = window.__min;
  };
}
