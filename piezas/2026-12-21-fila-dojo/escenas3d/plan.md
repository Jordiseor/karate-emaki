# Plan de animación: ¿Dónde me pongo? La fila del dōjō
25 s = 750 fotogramas (30 fps), 1080x1920, 9 planos. Jefe: Animador. Assets: `src/fila.js` (prueba `src/prueba-assets.html`, hoja `hoja-jefe.png`). Salida: `escenas3d/plano-NN.mp4` + `plano-NN.png` (fotograma central). Escenas en `src/plano-NN.html` (importan `./fila.js`; `marca.js` como script antes).

## Estilo común
- `const {ctx,esc,P} = C.iniciar()`: dōjō de madera, luz aprobada, niebla lejana, sombras ±4 m. Render escala 0,5; fotograma `--t` antes de cada clip.
- Fila = `C.crearFila(esc)`: 7 compañeros `negro, negro, marron, azul, verde, naranja, amarillo` (índice 0 a la izquierda). El blanco es «tú» (`C.crearJugador`) y completa el orden. Dos negros para el gag del plano 4.
- «Tú» = karateka estándar cinturón blanco; sensei = `C.crearSensei` (negro, pelo gris rapado). Compañeros = figura estándar con variación de pelo y piel. Los mismos en todo el reel (semilla 7).
- Huecos: `C.xSlot(i, n)`, separación 0,6 m. n=7 fila sin «tú»; n=8 con «tú».
- Texto: `C.tarjeta` (papel con borde de tinta, y 270-300; línea pequeña de 48 px con `peq`). Rojo solo en `[r]grado[/r]`, `[r]dōjō[/r]`, `[r]equivocado[/r]` y la flecha. Todo entre y = 250 y 1570.
- Miradas neutras o amables; nadie se burla. No orientar la fila respecto a puerta ni frente en los planos 5 y 6.
- Sin Math.random/Date: todo en función de t.

## API de `src/fila.js` (import * as C from './fila.js')
| Función | Uso |
| --- | --- |
| `C.iniciar()` | `{ctx, esc, P}` |
| `C.crearFila(esc, cinturones?, semilla?)`, `C.crearJugador(esc)`, `C.crearSensei(esc)`, `C.visible(k, v)` | Personajes (crear una sola vez, fuera de `render`) |
| `C.posar(k, pose, {giro, inclina, cara})` | Pose + giro de cabeza. Reposiciona antes con `k.colocar` |
| `C.giroHacia(k, x, z)` | Grados de cabeza para mirar a un punto (±60) |
| `C.poseAndar(P, pasos, amp)` · `C.caminar(k, P, t, {desde,hasta,t0,t1,rumboFinal,pose,cara})` | Paso simulado; la zancada sale de la distancia (sin patinar) |
| `C.balanceo(pasos, amp)` + `C.camaraPOV(esc, {z,x,ojos,mira,fov,bal})` | Cámara POV con vaivén de paso |
| `C.poseSenalar(P, 'I'/'D', f)` | Brazo de lado con mano abierta (no hay pulgar; sustituye al gesto del storyboard) |
| `C.crearManos(esc)` → `.poner({x,y,d,escala,visible})` | Manos POV con cinturón blanco; `y` en píxeles (1430-1450). Seguir el balanceo con `y: 1450 + bal.dy*300` |
| `C.crearTarima(esc, {x,z,w,d})` | Tarima de juguete (plano 6) |
| 2D `C.puerta(ctx, abre)` | Shōji en primer plano, 0 cerrada, 1 abierta (quedan jambas). Llamar antes que la tarjeta |
| 2D `C.tarjeta(ctx, lineas, {y,size,peq,p})` · `C.bocadillo(ctx, x, yPico, texto, {p})` · `C.flecha(ctx, pts, p, {doble})` · `C.px(esc,x,y,z)` | `p` 0..1 = entrada o trazado |

## Cámaras probadas (valores exactos en `prueba-assets.html`, t = número de la hoja)
| Nombre | Valores | t |
| --- | --- | --- |
| POV puerta | `camaraPOV({z:13})` (fov 34, ojos 1,62) | 0-1 |
| POV cerca | `camaraPOV({z:9})`: se ven 5 de los 7 | 2 |
| Cenital | `orbita({centro:[0,0.6,z], distancia:17, elevacion:42, fov:30})`; z 1,2 (zigzag), 0,8 (reorden). Más picado no deja ver los cinturones | 3, 5 |
| Entre negros | `orbita({centro:[C.xSlot(1,8),1.05,0], distancia:8.5, elevacion:4, fov:26})` | 4 |
| Dos dōjōs | `orbita({centro:[0,0.6,-0.6], distancia:19, elevacion:40, fov:30})`; tarimas en z ∓2,4 | 6 |
| Saludo 3/4 | `orbita({centro:[0.15,1,0.3], distancia:12.5, elevacion:10, azimut:42, fov:30})` | 7 |
| Pregunta | `orbita({centro:[0,1.15,0.3], distancia:9.5, elevacion:8, fov:30})` | 8 |
| Cierre | `orbita({centro:[1.45,1,0], distancia:12, elevacion:5, fov:30})` | 9 |

## Plano a plano (30 fps)
| # | Fotogramas (dur.) | Cámara | Poses / assets | Texto | Tramo |
| --- | --- | --- | --- | --- | --- |
| 1 | 0-60 (60) | POV puerta | `puerta` abre de 0,45 a 1 en f0-15 (f0 ya deja ver la fila). Cabezas a `giro 45` y a f18-26 giran todas a la vez a `giroHacia(k,0,13)`, cejas 0,5 ojos 0,5. `manos` | «Llegas tarde. / ¿Dónde te pones?» desde f0 (`p` = 1) | A |
| 2 | 60-150 (90) | POV z 13 a 9, `balanceo` (≈2 pasos/s, amp a 0 en f135) | Cuerpos quietos; solo ojos (`mirada`) siguen a cámara. Manos con vaivén | «Eres cinturón blanco.» y, tras 0,5 s (f ≈105), «Ni idea.»: dibujar la tarjeta con 1 línea y luego con 2 | A |
| 3 | 150-240 (90) | Cenital z 1,2 | «Tú» con `caminar` entre tres paradas de 1 s: negro (slot 0), verde (slot 4), naranja (slot 5), a z ≈1; `flecha` va creciendo. En cada parada `bocadillo` «¿Aquí?» y el de delante niega (`giro` ±20 senoidal) o `encoge-hombros` | «¿Aquí? ¿Ahí? ¿Allí?» | A |
| 4 | 240-330 (90) | Entre negros, leve avance | Orden [negro, TÚ, negro, marrón...] con n=8. «Tú» `yoi`, inclina -6, sonrisa 0,5 cejas 0,6 (seguridad falsa). Negros miran de reojo (`giro` ±30); el de la derecha parpadea despacio (f285-305). Quietud | «Todos miran. / Nadie dice nada.» | A |
| 5 | 330-420 (90) | Cenital z 0,8 | Salida: compañeros desordenados (z -0,7 / 1,1) y «tú» en medio; `caminar` f335-390 hasta `xSlot(j,8)`, «tú» a slot 7; de f390 quietos, rumbo 0 | «Lo normal: / la fila va por [r]grado[/r]» | A |
| 6 | 420-510 (90) | Dos dōjōs | Dos filas completas de 8; la B en espejo (`-xSlot`). Flecha roja doble entre tarimas, f445-460. Quietos | «El lado cambia / según el [r]dōjō[/r]», peq «dōjō = sala de entrenamiento» | B |
| 7 | 510-600 (90) | Saludo 3/4 | Fila en columna a un lado (`x -1.55`, rumbo 90); «tú» (0.35,1.7, rumbo 195) `neutra` → `rei` (f519-545) y vuelve, espera; sensei (0.55,-1.0) levanta la mano (brazoD, ver t=7) y `asentir` en f570 | «Espera en la puerta. / Saluda.», peq «sensei = maestro» | B |
| 8 | 600-675 (75) | Pregunta | Sensei `sensei-indica` (entra f600-615); marrón (fila[2]) `caminar` un paso adelante; bocadillo f620; marrón `poseSenalar(P,'I')` f640 | «Y pregunta. Sin miedo.», peq «sempai = veterano» (la línea pequeña desde f625) | B |
| 9 | 675-750 (75) | Cierre | Fila n=8 con «tú» en slot 7, `yoi`, cara de alivio (sonrisa 0,8, ojos cerrados un instante); el amarillo `asentir` f690. Desde f705 todo quieto (≥45 f) | «¿Cuál fue tu primer / sitio [r]equivocado[/r]?» (size 80) | B |
Suma: 60+90+90+90+90+90+90+75+75 = 750.

## Reparto de tramos
- **A** (planos 1-5, f0-420): puerta, POV, zigzag, hueco, reorden. Es donde se camina.
- **B** (planos 6-9, f420-750): dos dōjōs, saludo, pregunta, cierre.
- Continuidad: mismos personajes y semilla; A termina con la fila ordenada y «tú» en el slot 7, B parte de ese orden.

## Riesgos / observaciones
- Paso simulado: probado solo en fotogramas fijos (hoja t=10 perfil, t=11 frente), que se leen como andar. Revisar en movimiento en los planos 3 y 5; si patina o parece rígido, pedir pose de paso al Modelador 3D.
- El cinturón blanco sobre el gi blanco se distingue poco en «tú»; en cenital se le reconoce por el recorrido y el bocadillo.
- Manos POV: llevan contorno de tinta, algo más dibujado que los personajes.
- El gesto «con el pulgar» del storyboard es mano abierta de lado (el rig no tiene pulgar articulado).
- Storyboard: 7 compañeros llegan hasta amarillo; el blanco son tus manos/«tú».
- Candidatos a biblioteca: `poseAndar`/`caminar`, `tarjeta` sobre papel, `bocadillo`, `flecha`.

Tramo A: escenas en src/escena-01..05.html; src/andar-A.js (caminar por polilíneas con giro suavizado y mezcla pose/marcha, candidato a fila.js o biblioteca); bocadillo «¿Aquí?» con pico hacia arriba bajo los pies (en cenital el de C.bocadillo tapa caras). Final del plano 5: fila en xSlot(j,8), z 0, «tú» en slot 7, rumbo 0.
Tramo B: fuentes en `src/escena-06..09.html` (no `plano-NN.html`); `crearFila` avisa «pose 3D no encontrada neutra» (`cargarPoses([...])` en fila.js; inocuo si la escena vuelve a posar con `P.neutra`). Plano 6 con `centro z -1.0` (la tarjeta no toca cabezas); plano 8 con la fila de 7 detrás, desplazada +0,95 en x.
