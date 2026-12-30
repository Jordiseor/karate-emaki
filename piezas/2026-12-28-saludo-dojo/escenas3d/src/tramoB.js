// Tramo B (planos 5-8): puerta y golpe, clase, saludos. Determinista.
import * as S from './sala.js';
export function montar(n) {
  const { C } = S, { U, mezclar } = C;
  const { ctx, esc, P } = S.iniciar();
  const sala = S.crearSala(esc);
  const tu = new C.Karateka3D({ cinturon: 'verde' }); esc.escena.add(tu.raiz);
  const sen = C.crearSensei(esc), fila = C.crearFila(esc);
  const mochila = n === 5 ? S.crearMochila(esc) : null;
  const linea = n === 8 ? S.crearLinea(esc, [[[-0.45, 0.04, 0], [0.45, 0.04, 0]]]) : null;
  const rei = (k, f) => k.aplicarPose(mezclar(P['pies-juntos'], P.rei, U.easeInOut(U.clamp(f))));
  const ocultar = () => { C.visible(tu, false); C.visible(sen, false); fila.forEach((k) => C.visible(k, false)); };
  // los 7 puestos de la fila; «tú» ocupa el 4
  const alumnos = fila.map((k, j) => (j === 4 ? tu : k));
  const formar = () => { alumnos.forEach((k, j) => { C.visible(k, true); k.colocar(C.xSlot(j, 7) * 1.45, -0.2, 180); }); C.visible(sen, true); };

  const planos = {
    5: { dur: 75, dib(f) {
      sala.calle(true, true); sala.puerta(0.85 * (1 - U.prog(f, 15, 30)));
      C.visible(tu, true); tu.colocar(-0.27, 1.7, 90);
      const g = U.prog(f, 33, 42);
      tu.aplicarPose(mezclar(P['gyaku-zuki-hanmi'], P['gyaku-zuki-kiai'], g * g));
      const s = f >= 42 && f < 50 ? Math.sin((f - 42) * 2.4) * 0.025 * (1 - (f - 42) / 8) : 0; // sacudida del golpe
      esc.mirar([0.2, 1.7 + s, -3.6], [0, 1.0 + s, 3.5], 34);
      esc.dibujar(ctx); S.tarjeta(ctx, ['Fuera, el día.', 'Dentro, entrenar.'], { y: 270, p: U.prog(f, 0, 8) });
    } },
    6: { dur: 90, dib(f) {
      sala.mostrarEntrada(false); formar(); sen.colocar(0, -2.4, 0);
      [...alumnos, sen].forEach((k) => k.aplicarPose(P.yoi));
      const u = U.easeInOut(f / 89);
      esc.orbita({ centro: [0.5, 0.9, -1.4], distancia: 16.2 - 1.0 * u, azimut: 56, elevacion: 15, fov: 32 });
      esc.dibujar(ctx); S.tarjeta(ctx, ['Luego, en clase,', 'más saludos'], { y: 270, p: U.prog(f, 0, 8) });
    } },
    7: { dur: 90, dib(f) {
      sala.mostrarEntrada(false); formar();
      const abajo = U.prog(f, 5, 20) * (1 - U.prog(f, 30, 42)), mutuo = U.prog(f, 55, 70);
      alumnos.forEach((k) => rei(k, f < 50 ? abajo : mutuo));
      // el sensei saluda al frente, se gira con pasitos y saluda a la clase
      const giro = U.prog(f, 43, 55);
      sen.colocar(0, -2.4, 180 - 180 * U.easeInOut(giro));
      if (giro > 0 && giro < 1) sen.aplicarPose(mezclar(P['pies-juntos'], C.poseAndar(P, giro * 3, 1), 0.4 * Math.sin(giro * Math.PI)));
      else rei(sen, f < 50 ? abajo : mutuo);
      esc.orbita({ centro: [0.5, 0.9, -1.4], distancia: 13, azimut: 66, elevacion: 13, fov: 32 });
      esc.dibujar(ctx); S.tarjeta(ctx, ['Al frente. Al sensei.'], { y: 290, peq: 'sensei = maestro', p: U.prog(f, 0, 8) });
    } },
    8: { dur: 90, dib(f) {
      sala.mostrarEntrada(false); ocultar();
      const a = tu, b = fila[1];
      [[a, -0.8, 90], [b, 0.8, -90]].forEach(([k, x, r]) => { C.visible(k, true); k.colocar(x, 0, r); rei(k, U.prog(f, 15, 40)); });
      linea.trazar(U.easeInOut(U.prog(f, 35, 55)));
      esc.orbita({ centro: [0, 0.95, 0], distancia: 9, azimut: 0, elevacion: 9, fov: 30 });
      esc.dibujar(ctx); S.tarjeta(ctx, ['Y a tus compañeros'], { y: 290, p: U.prog(f, 0, 8) });
    } }
  };
  const p = planos[n];
  window.DURACION = p.dur / 30;
  window.render = (t) => { ocultar(); p.dib(t * 30); };
}
