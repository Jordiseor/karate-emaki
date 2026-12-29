// Tramo C (planos 9-11): dos dōjōs, despedida y pregunta. Determinista.
import * as S from './sala.js';
export function montar(n) {
  const { C } = S, { U, mezclar } = C;
  const { ctx, esc, P } = S.iniciar();
  const sala = S.crearSala(esc);
  const tu = new C.Karateka3D({ cinturon: 'verde' }); esc.escena.add(tu.raiz);
  const fila = n === 9 ? C.crearFila(esc) : [];
  const rei = (k, f) => k.aplicarPose(mezclar(P['pies-juntos'], P.rei, U.easeInOut(U.clamp(f))));

  // planos 10 y 11: misma cámara 3/4 desde la calle
  const Z = S.ZP + 0.5, X = -0.3, CAM = [3.2, 2.0, 8.8];
  const RUMBO_CAM = Math.atan2(CAM[0] - X, CAM[2] - Z) * 180 / Math.PI;
  const calle = () => { sala.calle(true); C.visible(tu, true); esc.mirar(CAM, [-0.2, 1.3, 3.6], 32); };

  const planos = {
    9: { dur: 75, dib(f) {
      C.visible(tu, false); sala.mostrarEntrada(false);
      const cam = () => esc.orbita({ centro: [0, 0.9, 0.1], distancia: 11, azimut: 68, elevacion: 14, fov: 32 });
      // cada mitad tiene su pareja: dos dōjōs, gente distinta
      const pareja = (ids) => ids.map((id, i) => { const k = fila[id]; C.visible(k, true); k.colocar(0, -0.3 + i * 0.8, 90); return k; });
      const solo = () => fila.forEach((k) => C.visible(k, false));
      S.partida(ctx, esc,
        () => { sala.tono('#E6D6BC'); solo(); pareja([2, 3]).forEach((k) => rei(k, U.prog(f, 10, 35))); cam(); },
        () => { sala.tono('#D9CDBE'); solo(); pareja([0, 1]).forEach((k) => S.ponerPose(k, P.seiza)); cam(); });
      S.tarjeta(ctx, ['Cada [r]dōjō[/r],', 'a su manera'], { y: 270, p: U.prog(f, 0, 8) });
    } },
    10: { dur: 90, dib(f) {
      sala.puerta(1); calle();
      tu.colocar(X, Z, 180); rei(tu, U.prog(f, 20, 50)); tu.cara({});
      esc.dibujar(ctx);
      S.tarjeta(ctx, ['Empieza y acaba', 'con [r]rei[/r]'], { y: 270, peq: ['rei = respeto', 'Funakoshi, primer precepto'], p: U.prog(f, 0, 8) });
    } },
    11: { dur: 60, dib(f) {
      sala.puerta(1 - 0.5 * U.prog(f, 25, 60)); calle();
      const giro = U.prog(f, 12, 28);
      tu.colocar(X, Z, U.lerp(180, RUMBO_CAM, U.easeInOut(giro)));
      if (giro > 0 && giro < 1) tu.aplicarPose(mezclar(P['pies-juntos'], C.poseAndar(P, giro * 4, 1), 0.4 * Math.sin(giro * Math.PI)));
      else rei(tu, 1 - U.prog(f, 0, 12));
      tu.cara({ sonrisa: 0.8 * U.prog(f, 20, 34) });
      esc.dibujar(ctx);
      S.tarjeta(ctx, ['¿Cómo saludáis', 'en tu dōjō?'], { y: 270, p: U.prog(f, 0, 8) });
    } }
  };
  const p = planos[n];
  window.DURACION = p.dur / 30;
  window.render = (t) => p.dib(t * 30);
}
