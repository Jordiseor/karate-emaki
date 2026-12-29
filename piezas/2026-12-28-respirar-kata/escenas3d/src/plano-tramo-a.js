// Tramo A: planos 1, 2, 3, 4 y 10. Cada plano-NN.html llama a montar(n). Todo depende solo del fotograma f.
import * as R from './respirar.js';

const DUR = { 1: 90, 2: 60, 3: 75, 4: 90, 10: 75 };

export function montar(n) {
  const M = R.iniciar(), { ctx, esc, k, P } = M, S = R.secuencia(M), U = R.U;
  const tramo = (f, a, b) => U.easeInOut ? U.easeInOut(U.clamp((f - a) / (b - a))) : U.clamp((f - a) / (b - a));
  const onda = (f, hz, fase = 0) => Math.sin(2 * Math.PI * hz * f / 30 + fase);
  const inclina = (p, parte, v) => ({ ...p, [parte]: { ...(p[parte] || {}), inclina: v } });
  const parpadeo = (f, a) => (f >= a && f < a + 4 ? [0.6, 1, 1, 0.5][f - a] : 0);

  function plano1(f) {
    const jad = onda(f, 2);
    let p = inclina(P['manos-rodillas'], 'tronco', 30 + 3 * jad);
    p = inclina(p, 'cabeza', U.lerp(15, -24, tramo(f, 0, 30)) - 2 * jad);
    k.colocar(0, 0, 52).aplicarPose(p); R.rubor(k, 1); k.cara({ ojos: 1, torcida: 0.9, grito: 0.25, parpadeo: parpadeo(f, 56) });
    esc.orbita({ centro: [0, 1.13, 0], distancia: U.lerp(5.7, 5.35, f / 89), azimut: 0, elevacion: 6, fov: 26 }); esc.sombraEn(0, 0); esc.dibujar(ctx);
    const h = esc.proyectar(k.punto('cabeza')); R.gotaSudor(ctx, h.x + 165, h.y - 60, f / 30, { t0: 0 });
    R.tarjeta(ctx, ['Fin del kata.', '¿Has respirado?']); R.barra(ctx, 0.04);
  }

  function plano2(f) {
    const zk = P['zenkutsu-dachi'], t = tramo(f, 12, 24);
    // cámara fija en la cadera final: es el primer encuadre del plano 3
    S.poner(1, 1); const x1 = k.punto('cadera').x;
    S.poner(1, 0, { desde: P['gedan-barai-prep'] }); const x0 = k.punto('cadera').x;
    const temblor = f > 24 ? 0.5 * onda(f, 7) : 0;
    const fin = inclina(zk, 'tronco', ((zk.tronco || {}).inclina || 0) + temblor);
    S.poner(1, t, { desde: P['gedan-barai-prep'], hasta: fin });
    R.rubor(k, U.lerp(0.15, 0.4, f / 59)); k.cara(R.CARAS_SEIZA.aguantando);
    R.perfil(M, { x: U.lerp(x0, x1, t), y: U.lerp(1.08, 0.98, t) }); esc.dibujar(ctx);
    R.tarjeta(ctx, ['Antes: aguantas', 'el aire']); R.rotulo(ctx, 'ANTES', { color: R.ROJO }); R.barra(ctx, 1);
  }

  function pose3(f) {
    if (f < 30) S.poner(2, tramo(f, 8, 16));
    else if (f < 52) S.poner(3, tramo(f, 30, 40));
    else {
      const d = P['manos-rodillas'], t = tramo(f, 52, 68);
      const jad = f > 68 ? 0.8 * onda(f, 6) : 0;
      S.poner(5, t, { desde: P['age-uke-final'], hasta: inclina(d, 'tronco', 30 + jad) });
    }
  }
  function plano3(f) {
    let x = 0; for (let d = -8; d <= 8; d++) { pose3(U.clamp(f + d, 0, 74)); x += k.punto('cadera').x; }
    pose3(f);
    R.rubor(k, 0.4 + 0.2 * tramo(f, 8, 16) + 0.2 * tramo(f, 30, 40) + 0.2 * tramo(f, 52, 68));
    k.cara(R.CARAS_SEIZA.aguantando);
    R.perfil(M, { x: x / 17 }); esc.dibujar(ctx);
    R.tarjeta(ctx, ['Y no lo sueltas']); R.rotulo(ctx, 'ANTES', { color: R.ROJO, y: 435 }); R.barra(ctx, 1);
  }

  function plano4(f) {
    if (f < 7) plano3(74);
    else {
      R.rubor(k, 0);
      k.colocar(0, 0, 25).aplicarPose(inclina(P.yoi, 'tronco', onda(f, 0.4))); k.cara({ sonrisa: 0.5, parpadeo: parpadeo(f, 62) });
      esc.orbita({ centro: [0.25, 0.98, 0], distancia: 7.2, azimut: 0, elevacion: 4, fov: 26 }); esc.sombraEn(0, 0); esc.dibujar(ctx);
      R.tarjeta(ctx, ['JKA: técnica y', 'respiración, juntas'], { size: 76 }); R.rotulo(ctx, 'DESPUÉS'); R.barra(ctx, 0.6);
      if (f >= 30) R.iconos(ctx, U.clamp((f - 30) / 25), { y: 970 }); R.letra(ctx, ['Manual de instructor', 'de la JKA']);
    }
    R.barrido(ctx, f / 14);
  }

  function plano10(f) {
    const calma = 1 - tramo(f, 30, 45); // quieto los últimos 30 fotogramas
    esc.orbita({ centro: [0, 0.95, 0], distancia: 9.4, azimut: 0, elevacion: 5, fov: 26 }); esc.sombraEn(0, 0);
    k.colocar(0, 0, 55).aplicarPose(inclina(P['manos-rodillas'], 'tronco', 30 + 2.5 * calma * onda(f, 2)));
    R.rubor(k, 0.9); k.cara({ ojos: 0.5, torcida: 0.5, mirada: [0, -1] }); R.mitad(ctx, esc, 0);
    R.rubor(k, 0); k.colocar(0, 0, 20).aplicarPose(inclina(P.yoi, 'tronco', calma * onda(f, 0.6))); k.cara({ sonrisa: 0.5, parpadeo: parpadeo(f, 22) }); R.mitad(ctx, esc, 1);
    ctx.fillStyle = R.PAPEL; ctx.fillRect(0, 950, 1080, 20);
    R.tarjeta(ctx, ['¿En qué kata', 'no respiras?'], { y: 850, size: 72 });
    R.rotulo(ctx, 'ANTES', { x: 200, y: 270, color: R.ROJO }); R.rotulo(ctx, 'DESPUÉS', { x: 230, y: 1080 });
    R.barra(ctx, 0.6 + 0.3 * calma * onda(f, 0.8), { x: 940, y: 1150, h: 280 }); R.firma(ctx, { y: 1470 });
  }

  const escena = { 1: plano1, 2: plano2, 3: plano3, 4: plano4, 10: plano10 }[n];
  window.DURACION = DUR[n] / 30;
  window.render = (t) => escena(Math.min(DUR[n] - 1, Math.round(t * 30)));
}
