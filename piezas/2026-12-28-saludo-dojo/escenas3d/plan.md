# Plan de animación: ¿A quién saludas cuando entras al dōjō?
30 s = 900 fotogramas (30 fps), 1080x1920, 11 planos. Assets: `src/sala.js` (prueba `src/prueba-assets.html`, hoja `hoja-jefe.png`). Salida: `escenas3d/plano-NN.mp4` + `plano-NN.png` (fotograma central). Fuentes: `src/plano-NN.html` (mismo esqueleto que `prueba-assets.html`; `window.DURACION = fotogramas/30`; en `render(t)`, `f = t*30` local).

## Qué se reutiliza y qué es nuevo
- Poses: no falta ninguna. `pies-juntos`, `rei`, `yoi`, `seiza` (con `S.ponerPose`), `gyaku-zuki-hanmi`, `gyaku-zuki-kiai`, `neutra`.
- De `2026-12-21-fila-dojo/src/fila.js` (vía `S.C`): `crearFila`, `crearSensei`, `posar`, `caminar`/`poseAndar`, `visible`, `px`, `mezclar`, `U`.
- Nuevo en `sala.js`: sala con pared de entrada y shōji 3D (mismos colores que la puerta 2D de la fila, que no sirve aquí porque taparía al karateka), frente liso, calle fría, mochila, línea roja, «?», tarjeta con dos líneas pequeñas, pantalla partida.
- La biblioteca `animacion/` no se toca. Candidatos a incorporar después: la sala con puerta y `crearLinea`.

## Estilo común
- `const {ctx,esc,P} = S.iniciar(); const sala = S.crearSala(esc)`. Render a escala 0,5. Sin Math.random/Date. Crear objetos fuera de `render`.
- «Tú» = `new S.C.Karateka3D({ cinturon: 'verde' })`. Sensei = `C.crearSensei`. Compañeros = `C.crearFila(esc)` (semilla 7).
- Ejes: frente liso en z = -4, puerta en z = 3,5, calle en z > 3,5. Mirar al frente = rumbo 180; mirar a la puerta = 0.
- `sala.puerta(0..1)`, `sala.mostrarEntrada(false)` para cámaras que miran desde detrás de la puerta, `sala.calle(visible, fondo)`: `(true)` con cámara fuera (solo suelo), `(true, true)` con cámara dentro (cielo y casas). Restablecer todo al principio de cada `render`.
- Texto: `S.tarjeta(ctx, lineas, {y, peq, p})`, y = 270-290, zona 250-1570. Rojo solo en `[r]dōjō[/r]`, `[r]rei[/r]`, líneas de saludo y «?».
- Saludo: siempre `mezclar(P['pies-juntos'], P.rei, f)`, con bajada suave (`U.easeInOut`), pies juntos y sin deslizar. Nada religioso: el frente queda liso.

## Plano a plano
| # | Tramo | Fotogramas (dur.) | Cámara y acción | Texto |
| --- | --- | --- | --- | --- |
| 1 | A | 0-75 (75) | `esc.mirar([0,2.3,10],[0,1.15,0],34)`, leve avance. Tú (-0.3, ZP+0.5), rumbo 180, `pies-juntos`. `puerta` de 0,25 (f0, ya moviéndose) a 1 en f30. `calle(true)` | «Entras. No hay nadie.», peq «dōjō = sala de entrenamiento», p = 1 desde f0 |
| 2 | A | 75-165 (90) | Entrada oculta. Tú en (0, 2.6), rumbo 180. `orbita` centro [0.2,1.1,1.2], dist 10, elev 9, fov 32, azimut 90 a 55. Rei f8-45 y se mantiene. `S.interrogante` en `C.px(esc,0,1.3,-0.6)` desde f45 | «¿A quién saludas?» |
| 3 | A | 165-240 (75) | Sube a `orbita` centro [0,0.6,-0.3], dist 24, elev 38, fov 30, azimut 0 (f0-30). Tú (0, 2.6) se yergue. `S.lineaSala(esc,0,2.6).trazar(p)` f10-40 | «Saludas al [r]dōjō[/r]» |
| 4 | A | 240-330 (90) | Sin línea. `C.caminar` de (0,2.6) a (0,0) en f0-50, rumbo 180; luego `yoi` (mezcla f50-65). Cámara 3/4 (dist ≈ 9, azimut ≈ 35). Luz cálida: subir un poco `esc.renderer.toneMappingExposure` | «Aquí vienes a aprender» |
| 5 | B | 330-405 (75) | `esc.mirar([0.2,1.7,-3.6],[0,1,3.5],34)`, entrada visible, `calle(true,true)`, `S.crearMochila`. `puerta` 0,85 abierta, se cierra f15-30. Tú (-0.55,1.7), rumbo 90: `gyaku-zuki-hanmi` y golpe a `gyaku-zuki-kiai` f33-42, mantener | «Fuera, el día. / Dentro, entrenar.» |
| 6 | B | 405-495 (90) | Corte. Sin línea. 7 alumnos en `x = C.xSlot(j,7)*1.45, z -0.2`, rumbo 180; ocultar `fila[4]` y poner a «tú» en su sitio. Sensei (0,-2.4), rumbo 0. Todos `yoi`. `orbita` centro [0,0.9,-1], dist 15, azimut 38, elev 17, fov 32, leve avance | «Luego, en clase, / más saludos» |
| 7 | B | 495-585 (90) | Misma formación, `orbita` azimut 62, elev 14. `pies-juntos`. Al frente: rei f5-20, mantener, arriba f30-42. Sensei gira 180 a 0 (empieza de cara al frente, saluda con la clase) en f43-55; rei mutuo f55-70 y mantener | «Al frente. Al sensei.», peq «sensei = maestro» |
| 8 | B | 585-675 (90) | Dos alumnos cara a cara en (-0.8,0) rumbo 90 y (0.8,0) rumbo -90; resto oculto. Cámara de perfil (azimut 0, dist ≈ 9, fov 30). Rei f15-40. `S.crearLinea(esc, [[[-0.45,0.04,0],[0.45,0.04,0]]])` f35-55 | «Y a tus compañeros» |
| 9 | C | 675-750 (75) | `S.partida` como en la prueba (t = 6): izquierda `rei` de pie, derecha `S.ponerPose(k, P.seiza)` quietos (tono de pared distinto). El saludo de pie puede animarse f10-35. Devuelve sin `esc.dibujar` posterior | «Cada [r]dōjō[/r], / a su manera» |
| 10 | C | 750-840 (90) | Entrada visible, `puerta(1)`, `calle(true)`. Tú (-0.3, ZP+0.5), rumbo 180, rei f20-50 y arriba no antes de f75. Cámara como el plano 1 en la prueba; desde detrás el rei se lee poco, así que probar 3/4: `esc.mirar([3.2,2.0,8.8],[-0.2,1.1,3.6],32)` (sin probar) | «Empieza y acaba / con [r]rei[/r]», peq `['rei = respeto','Funakoshi, primer precepto']` |
| 11 | C | 840-900 (60) | Misma cámara que 10. Se yergue (f0-12), gira a mirar a cámara (rumbo hacia ella, f12-28; con pasitos de pie si se nota el giro en bloque), sonrisa 0,8. `puerta` de 1 a 0,5 en f25-60 | «¿Cómo saludáis / en tu dōjō?», quieta desde f8 |

Suma: 75+90+75+90+75+90+90+90+75+90+60 = 900.

## Tramos
- **A**: planos 1-4 (puerta, saludo, línea roja, entrada). Tú acaba en (0,0), `yoi`, rumbo 180.
- **B**: planos 5-8 (puerta que se cierra y golpe, clase, saludos).
- **C**: planos 9-11 (dos dōjōs, despedida, pregunta).

## Cómo trabajar y avisos
- Desde la raíz: `node animacion/render.mjs <html> --t S --png x.png` para probar; `--out plano-NN.mp4 --png plano-NN.png` para el clip. Un plano por orden (≈1,5 s/fotograma; el 9 el doble) para no pasar de 10 min.
- El scratchpad lo comparten los jefes y tramos: usar una subcarpeta propia (`saludo-A`, `saludo-B`, `saludo-C`).
- El aviso «pose 3D no encontrada neutra» es inocuo.
- Paso simulado (plano 4): revisar en hoja de contactos que no patine; si queda rígido, resolver por corte (tú ya en (0,0)).
- En pantalla partida, máximo 2 personas por mitad (con 3 se cortan).
- Cámaras probadas en `prueba-assets.html`: planos 1 (t0), 2 (t1, con tú en (0.7,2.2)), 3 (t2, con tú en z 0.8), 5 (t3), 6 (t4), 7 (t5), 9 (t6), 10 (t7). Las posiciones nuevas de 2-4 y los planos 4, 8 y 11 hay que comprobarlos con fotograma.
