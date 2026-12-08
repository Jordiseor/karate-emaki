// Tramo C (planos 9-12). Todo determinista a partir de t (s local del plano).
import { crearEscenario, util as U } from '../../../../animacion/3d/escenario.js';
import { Karateka3D, cargarPoses, mezclar } from '../../../../animacion/3d/karateka3d.js';
import * as A from './alcance.js';
const cl = (x) => Math.max(0, Math.min(1, x)), ease = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
const prog = (t, a, b) => cl((t - a) / (b - a));
const SANS = () => window.EMAKI?.fuente?.sans || 'Inter, Helvetica, Arial, sans-serif';
function tarjeta(ctx, t, t0, lineas, size = 84, y = 1380) {
  const p = prog(t, t0, t0 + 0.25), e = 1 + (1 - ease(p)) * 0.18; if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = cl(p * 2); ctx.translate(540, y); ctx.scale(e, e);
  ctx.font = `800 ${size}px ${SANS()}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lineas.forEach((l, i) => { const yy = (i - (lineas.length - 1) / 2) * size * 1.2; ctx.lineWidth = size * 0.18; ctx.lineJoin = 'round'; ctx.strokeStyle = A.PAPEL; ctx.strokeText(l, 0, yy); ctx.fillStyle = A.TINTA; ctx.fillText(l, 0, yy); });
  ctx.restore();
}
export function iniciar(plano) {
  const ctx = document.getElementById('c').getContext('2d');
  const esc = crearEscenario({ escala: 0.5, fondo: 'degradado', exposicion: plano === 12 ? 1.0 : 1.35 }); A.fondoPapel(esc);
  const P = cargarPoses(), H = P['tiron-cadera'], J = P['gyaku-zuki-jodan'];
  const mk = (tenue) => { const k = new Karateka3D({ cinturon: 'naranja' }); k.verRostro?.(false); esc.escena.add(k.raiz);
    if (tenue) k.raiz.traverse((o) => { if (o.isMesh && o.material && !Array.isArray(o.material) && !o.material.isMeshBasicMaterial) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = 0.4; } });
    return k; };
    const dur = { 9: 3, 10: 2.5, 11: 3, 12: 1.5 }[plano]; window.DURACION = dur;
  const proj = (k, n) => esc.proyectar(k.punto(n));
  if (plano === 9 || plano === 10) {
    const a = mk(plano === 10), b = mk(plano === 9);
    const ptA = A.crearPuntoHombro(esc, a, { radio: 0.03 }), ptB = A.crearPuntoHombro(esc, b, { radio: 0.03 });
    const ANG = 70;
    window.render = (t) => {
      a.colocar(0, -0.5, 90); b.colocar(0, 0.5, 90);
      A.cenital(esc, { centro: [0.1, 0.02], altura: 7.0, fov: 26 });
      if (plano === 9) {
        const g = 14 * ease(prog(t, 0.2, 1.4));
        a.aplicarPose(A.girarTorso(H, g)); b.aplicarPose(H);
                ptA.actualizar(prog(t, 1.4, 2.0), 1); ptB.actualizar(0, 0);
        esc.dibujar(ctx);
        const c = proj(a, 'cadera'); A.arco2D(ctx, { cx: c.x, cy: c.y, r: 170, desde: 0, hasta: -g, p: 1, texto: '14°', tx: c.x + 330, ty: c.y - 150, size: 110 });
        A.rotuloModelo(ctx, 1);
        tarjeta(ctx, t, 0.1, ['Sin cadera: ~14°'], 84, 1478);
        tarjeta(ctx, t, 0.4, ['giro del cuerpo, élite, n = 7'], 48, 1550);
      } else {
        const q = ease(prog(t, 0.2, 1.7)), g = ANG * q;
        a.aplicarPose(A.girarTorso(H, 14));
        // tiron-cadera mezclado con el giro de cadera: pose base H -> tiron, luego giro absoluto
        b.aplicarPose(A.girarTorso(mezclar(H, J, q), g, { cadera: 0.55 }));
        ptA.actualizar(0, 0); ptB.actualizar(prog(t, 1.7, 2.3), 1);
        esc.dibujar(ctx);
        const c = proj(b, 'cadera'); A.arco2D(ctx, { cx: c.x, cy: c.y, r: 190, desde: 0, hasta: -g, p: 1, texto: g > 40 ? (q > 0.98 ? '65–75°' : '') : '', tx: c.x + 330, ty: c.y - 230, size: 110 });
        A.rotuloModelo(ctx, 1);
        tarjeta(ctx, t, 0.0, ['Con cadera: 65–75°'], 84, 1478);
        tarjeta(ctx, t, 0.3, ['giro del cuerpo, élite, n = 7'], 48, 1550);
      }
    };
  } else if (plano === 11) {
    const k = mk(false); const reg = A.crearRegla(esc, { largo: 0.30 }), pt = A.crearPuntoHombro(esc, k, { radio: 0.04 });
    window.render = (t) => {
      k.colocar(0, 0, 90); k.aplicarPose(P['zenkutsu-dachi']);
      const h = k.punto('hombroD'); reg.colocar(h.x, h.z).mostrar(prog(t, 0, 0.4)).enrollar(prog(t, 0.5, 2.17)); if (t < 0.5) reg.mostrar(prog(t, 0, 0.4));
      pt.actualizar(prog(t, 0.2, 0.7), 1);
      A.cenital(esc, { centro: [0.15, 0.1], altura: 6.6 - 0.7 * ease(prog(t, 0, 3)), fov: 26 });
      esc.dibujar(ctx); A.rotuloModelo(ctx, 1);
      tarjeta(ctx, t, 0.2, ['Mídelo con', 'tu compañero'], 96, 1450);
    };
  } else {
    const k = mk(false); k.verRostro?.(true); k.j.cabezaMalla.scale.multiplyScalar(0.7);
    window.render = (t) => {
      k.colocar(0, 0, 0); k.aplicarPose(P['kamae']); k.cara?.({ sonrisa: 0.35, cejas: 0.3, mirada: [0, 0.2] });
      esc.orbita({ centro: [0, 0.55, 0], distancia: 7, elevacion: 3, fov: 26 });
      esc.dibujar(ctx);
      tarjeta(ctx, t, 0.0, ['¿Cuál te', 'llega más?'], 110, 1470);
    };
  }
}
