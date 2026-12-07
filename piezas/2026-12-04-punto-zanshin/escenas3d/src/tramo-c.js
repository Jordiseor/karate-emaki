// Tramo C (planos 9-12, f 585-900). Montaje común; cada src/plano-NN.html llama a montar(NN).
import { crearEscenario, util as U } from '../../../../animacion/3d/escenario.js';
import { cargarPoses, mezclar } from '../../../../animacion/3d/karateka3d.js';
import { crearPareja, crearAreaWKF, crearTecnica } from '../../../../animacion/3d/kumite3d.js';
import { overlay } from '../../../../animacion/3d/overlay2d.js';
import * as Q from './punto.js';
const cl = (x) => Math.max(0, Math.min(1, x)), prog = (f, a, b) => cl((f - a) / (b - a)), eio = (x) => { x = cl(x); return x * x * (3 - 2 * x); }, eo = (x) => 1 - (1 - cl(x)) ** 3;
const FR = { 9: 75, 10: 75, 11: 75, 12: 90 };
export function montar(n) {
  const c = document.getElementById('c'), ctx = c.getContext('2d');
  const esc = crearEscenario({ escala: 0.5, suelo: 'tatami' }); esc.escena.fog.near = 16; esc.escena.fog.far = 60;
  const P = cargarPoses(), par = crearPareja(esc, { distancia: 1.6 }); crearAreaWKF(esc);
  const { aka, ao } = par; window.DURACION = FR[n] / 30;
  par.colocar(1.6); aka.cinturon('rojo'); aka.aplicarPose(P.kamae); ao.aplicarPose(P.kamae);
  const b0 = { ...aka.base }, ao0 = { ...ao.base }, [cx0, cz0] = par.centro();
  const t0 = aka.punto('tobilloI'), anc0 = { x: t0.x, z: t0.z };
  // posición de aka para que el puño llegue a 2 cm con ao QUIETO en su sitio (empalma con el plano 8): usa crearTecnica solo para medir el desplazamiento
  const X = crearTecnica(par, P, 'gyaku-zuki-jodan', { hueco: 0.02 });
  const off = { x: ao0.x - X.fin.x, z: ao0.z - X.fin.z }; window.__off = off;
  const POS = (pose, s = 1) => { aka.colocar(b0.x, b0.z, b0.rumbo); ao.colocar(ao0.x, ao0.z, ao0.rumbo); ao.aplicarPose(P.kamae);
    aka.aplicarPose(pose, { ancla: { pie: 'I', x: anc0.x + off.x * s, z: anc0.z + off.z * s } }); };
  // tiempo local t (s): golpe (llega a 2 cm a 0,5 s = f 600) y giro de espalda
  const golpePose = (t) => X.pose(Math.min(0.95, t * 1.4));
  const sGolpe = (t) => eio(t / 0.5);
  const sA = (t) => t < 0.5 ? sGolpe(t) : 1 - 0.38 * eio((t - 0.85) / 0.9), S_FIN = 0.62;   // tras el giro aka se aleja un paso del rival
  const giroPose = (t) => { const f = eio((t - 0.85) / 0.9), fb = eio((t - 0.7) / 0.45), fc = eio((t - 0.8) / 0.7);   // el brazo se retira primero, luego gira el cuerpo
    return mezclar(P['gyaku-zuki-jodan'], P['espalda-tras-puno'], { piernas: f, brazos: fb, tronco: f, cabeza: fc, resto: f }); };
  const pose9 = (t) => t < 0.7 ? golpePose(t) : giroPose(t);
  // seguridad: distancia mínima de manos/codos/pie a la cabeza de ao (superficie) en todo el recorrido
  const seg = () => { const h = ao.punto('cabeza'); let m = 9, kk = ''; for (const k of ['manoD', 'manoI', 'codoD', 'codoI', 'puntaD', 'puntaI']) { const d = aka.punto(k).distanceTo(h) - 0.19 - (k.startsWith('mano') ? 0.05 : 0.04); if (d < m) { m = d; kk = k; } } seg.k = kk; return m; };
  if (n === 9 || n === 11) { let mn = 9, kt = ''; for (let i = 0; i <= 75; i++) { const t = i / 30; POS(pose9(t), sA(t)); const m = seg(); if (m < mn) { mn = m; kt = seg.k + '@f' + i; } } console.warn('SEG min (m) =', mn.toFixed(3), kt, 'off', off.x.toFixed(2), off.z.toFixed(2)); }
  const cam = (cy, dist, az, el, zc = 0, cx = 0, fov = 26) => { esc.sombraEn(cx0, zc); esc.orbita({ centro: [cx, cy, zc], distancia: dist, azimut: az, elevacion: el, fov }); };
  const tj = (txt, fl, y = 480, o = {}) => overlay.tarjeta(ctx, fl / 30, { lineas: txt, t0: 3 / 30, size: 84, y, ...o });
  const AFT = (fl) => fl; // alias

  window.render = (T) => {
    const fl = Math.round(T * 30), t = fl / 30; ctx.clearRect(0, 0, 1080, 1920);
    if (n === 9) {
      POS(pose9(t), sA(t)); cam(1.3, 6.5, -90, 6 + 14 * eio(fl / 75), b0.z + off.z * sA(t) + 0.55);
      esc.dibujar(ctx);
      Q.flechaGiro(ctx, esc, { x: aka.base.x + off.x, z: aka.base.z + off.z }, { y: 1.15, radio: 0.8, desde: -80, barrido: 220, p: prog(fl, 30, 55) });
      Q.marcador(ctx, { valor: '1', y: 340, p: prog(fl, 15, 24) });
      tj(['¿Y si das la espalda?'], fl);
    } else if (n === 10) {
      POS(P['espalda-tras-puno'], S_FIN); cam(1.3, 6.5 - 0.6 * eio(fl / 75), -90, 20 - 5 * eio(fl / 75), b0.z + off.z * S_FIN + 0.55);
      esc.dibujar(ctx);
      Q.marcador(ctx, { valor: fl >= 14 ? '0' : '1', y: 340, golpe: fl >= 14 ? prog(fl, 14, 36) : 0 });
      Q.sello(ctx, { y: 1100, p: prog(fl, 8, 20) });
      tj(['Punto anulado'], fl);
    } else if (n === 11) {
      const W = 540, H = 920, sx = 240, sy = 500, py = 470, tmp = [0, 1].map(() => { const k = document.createElement('canvas'); k.width = W; k.height = H; return k; });
      const dd = 12 - 0.7 * eio(fl / 75), camara = () => cam(1.0, dd, -55, 8, 0.45);
      // izquierda: el giro (ya sellado) · derecha: remata mirando al rival
      POS(P['espalda-tras-puno'], S_FIN); camara(); esc.dibujar(ctx); tmp[0].getContext('2d').drawImage(c, sx, sy, W, H, 0, 0, W, H);
      const fr = eio((t - 0.2) / 0.8); POS(mezclar(P['gyaku-zuki-jodan'], P.kamae, fr), 1); camara(); esc.dibujar(ctx);
      const h = esc.proyectar(aka.punto('cabeza')); tmp[1].getContext('2d').drawImage(c, sx, sy, W, H, 0, 0, W, H);
      window.EMAKI.fondoPapel(ctx);
      [0, 1].forEach((i) => { const x = i * W; ctx.save(); ctx.beginPath(); ctx.roundRect(x + 8, py, W - 16, H, 20); ctx.clip(); ctx.drawImage(tmp[i], x, py); ctx.restore();
        ctx.strokeStyle = Q.TINTA; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(x + 8, py, W - 16, H, 20); ctx.stroke(); });
      ctx.save(); ctx.beginPath(); ctx.roundRect(W + 8, py, W - 16, H, 20); ctx.clip(); ctx.translate(W - sx, py - sy);
      Q.ojo(ctx, h.x - 10, h.y - 150, { tam: 110, mirada: [1, 0], rayos: 1, p: prog(fl, 12, 24) }); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.roundRect(8, py, W - 16, H, 20); ctx.clip(); Q.sello(ctx, { x: W / 2, y: py + H * 0.78, p: 1, tam: 76, atenuado: 1 }); ctx.restore();
      Q.marcador(ctx, { valor: null, nivel: eio((t - 0.6) / 1.0), x: 810, y: 340, tam: 150, p: prog(fl, 0, 9) });
      overlay.tarjeta(ctx, t, { lineas: ['Mirada al rival: punto'], t0: 3 / 30, size: 64, y: py + H + 40 });
    } else {
      POS(P.kamae, 0); cam(0.7, 10.5 - 1.0 * eo(fl / 36), -90, 3, 0);
      esc.dibujar(ctx);
      overlay.tarjeta(ctx, t, { lineas: ['¿Te anularon', 'alguno así?'], t0: 10 / 30, size: 96, y: 1290 });
    }
  };
}
