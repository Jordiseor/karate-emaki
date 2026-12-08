# Plan de animación: Diccionario del dōjō (sensei dice / tú oyes)
21 s = 630 fotogramas (30 fps), 1080x1920, 11 planos. Jefe: Animador (8 dic). Assets propios: `src/diccionario.js` (prueba: `src/prueba-assets.html`, hoja: `hoja-jefe.png`). Sin poses nuevas, sin kanji.

## Estilo común (obligatorio en los tres tramos)
- Escenario: `crearEscenario({ escala: 0.5 })` (dōjō de madera, el aprobado). Sin `Math.random`/`Date`. Humor de situación: nadie regaña ni se burla; sensei y compañeros sonríen.
- Sensei = `crearSensei(esc)` (negro, a la izquierda x -0.9, rumbo 20); alumno = `crearAlumnoBlanco(esc)` (derecha x 0.9, rumbo -20). Compañeros: `crearFila(esc,{ n:4, columnas:4, separacion:[0.9,1.1], origen:[0,-2.4], cinturon… })` (3-4, de fondo, solo planos 4,5,6,9).
- Texto: una tarjeta cada vez con `tarjetaDic` (papel #F4EFE6, borde tinta, ≥84 px, y centro 330-380, dentro de zona segura). Rojo SOLO en el rōmaji de la orden. Entrada con pop de 6-9 fotogramas. Sin kanji, sin osu, sin «volver a yoi».
- Un clip por plano: `escenas3d/plano-NN.mp4` + `plano-NN.png` (fotograma central). Render escala 0,5, de 2 en 2. Fotograma de prueba (`--t`) antes del clip. Como mucho un reencuadre por plano.
- Si falta algo, dibújalo dentro de tu plano y anótalo en «Pendiente para la biblioteca».

## API de diccionario.js (import * as D from './diccionario.js')
`crearSensei(esc,{x,z,rumbo})`, `crearAlumnoBlanco(esc,{x,z,rumbo})` -> `Karateka3D` ya en escena (cara base sonriente; usa `k.cara({...})` por fotograma).
`tarjetaDic(ctx, p, { modo:'sensei', orden:'Yoi', traduccion:'preparados', y })` -> «[rojo]Yoi[/rojo] = preparados` · `{ modo:'tu', oyes:'¿yo?' }` -> «Tú: ¿yo?» en tinta · `{ lineas:['…','…'] }` (portada/cierre, 1-2 líneas). `p` 0..1 = entrada con pop (usar `U.prog(t,t0,t0+0.3)`); p=1 fijo.
`bocadillo(ctx, p, { cx, cy, w, h, colaX, colaY, vacio })` -> bocadillo de cómic vacío («…») que apunta con la cola a la cabeza. `vacio: 1` pone tres puntos (planos 1 y 11); sin `vacio` queda en blanco para tu texto.
`CAM` = cámaras probadas: `duo` (los dos, `dist 8.2 fov 42`), `sensei`, `alumno` (`centro [±0.9,1,0] dist 7.2 fov 26`), `fila` (`centro [0,1,-1.5] dist 14 fov 30`), `pareja` (rei lado a lado, `dist 8.5`). `COL` = colores. Uso: `esc.orbita(D.CAM.sensei)`.
Poses (todas existen): `yoi`, `neutra`, `kamae`, `pies-juntos`, `rei`, `sensei-indica`, `encoge-hombros`, `kata-giro`, `tropiezo-atras`; `mezclar`, `espejo`; cara extra `deReojo` (README presentación: `CARAS.deReojo` de `logo3d.js`).
Probado en hoja-jefe.png: dúo con bocadillos y tarjeta (plano 1), sensei en yoi + tarjeta roja (2), alumno encoge-hombros con cara del storyboard (3), cierre.
Colocación de bocadillo: la cabeza del sensei en CAM.sensei está en y≈560-700; poner bocadillo (h 140) en cy 500 y tarjeta en y 330. Con CAM.duo las cabezas están en y≈700-800.

## Plano a plano (30 fps)
| # | Fotogramas (inicio-fin, dur.) | Cámara | Poses/assets | Texto | Tramo |
| --- | --- | --- | --- | --- | --- |
| 1 | 0-60 (60) | `duo` fija; f0 con todo visible | sensei `sensei-indica`, alumno `neutra`, parpadeo con `U.parpadeo`; dos bocadillos vacíos (`vacio`) pop f10 | «Sensei dice… / tú oyes…» (visible en f0) | A |
| 2 | 60-105 (45) | `sensei` | sensei `yoi`, cara serena (sin ceño); bocadillo pop f62 con cola a la cabeza | «Yoi = preparados» (f62) | A |
| 3 | 105-150 (45) | `alumno` | `mezclar(neutra, encoge-hombros, easeBack)`; cabeza gira izq-der (cabeza.giro ±25); cara `cejas .5, sonrisa .15, torcida .4`; pulgar al pecho opcional (omitir si no sale) | «Tú: ¿yo?» (f108) | A |
| 4 | 150-195 (45) | `fila` (abierto) | fila de 4 en `kamae` desde f150, sensei de lado (rumbo 90) con `sensei-indica`; sin golpes | «Hajime = empezad» (f152) | A |
| 5 | 195-240 (45) | `alumno` + fila desenfocada al fondo | alumno en `yoi` inmóvil, mira a ambos lados (cabeza.giro); fila en `kamae` en movimiento leve | «Tú: ¿empiezo… yo?» (f198) | B |
| 6 | 240-285 (45) | `fila` | sensei corta con mano (`sensei-indica` a f245, vuelve a `yoi`); fila pasa de `kamae` a `yoi` en f250-262 (`mezclar`) | «Yame = parad» (f242) | B |
| 7 | 285-330 (45) | `alumno` | `mezclar(yoi, tropiezo-atras, f≤0.5)` con `easeOut` en 6 f, sin `inclinar`, sonrisa; resto quieto | «Tú: ¡un último!» (f288) | B |
| 8 | 330-375 (45) | `sensei` (mismo que 2) | sensei `yoi` de lado (rumbo 70), brazo hacia un costado (`sensei-indica`); bocadillo pop | «Mawatte = girad» (f332) | B |
| 9 | 375-435 (60) | `fila` | fila `mezclar(kamae, kata-giro)` rumbo 90; alumno `espejo` rumbo -90 de cara a la pared, `CARAS.deReojo` a cámara por encima del hombro (cabeza.giro 20) | «Tú: ¿hacia dónde?» (f378) | C |
| 10 | 435-525 (90) | `pareja` | sensei y alumno lado a lado (x ∓0.6, rumbo 0), `mezclar(pies-juntos, rei, f)` f450-465; pausa inclinados f465-495 (medio segundo); vuelven f495-510; sensei sonríe | «Rei = saludo. ¡Bien!» (f438) | C |
| 11 | 525-630 (105) | `duo` | los dos de frente en `neutra`/`pies-juntos`, sonrisa; dos bocadillos vacíos con tres puntos; última pose = f0 del plano 1 para el bucle | «Cada dōjō / lo dice distinto» (f528) | C |

Suma: 60+45+45+45+45+45+45+45+60+90+105 = 630.

## Reparto de tramos
- **A** planos 1-4 (f0-195, 6,5 s): dúo, sensei, alumno ¿yo?, fila kamae. El 1 lo anima el tramo A.
- **B** planos 5-8 (f195-375, 6 s): espera, yame, tropiezo, mawatte.
- **C** planos 9-11 (f375-630, 8,5 s): giro, rei, cierre.
Cada tramo entrega `plano-NN.mp4/png`. Continuidad: mismo dōjō, sensei siempre a la izquierda y alumno a la derecha (los de 5, 7 con cámara `alumno`; 2, 8 con cámara `sensei`). Tarjeta siempre arriba (y 330-380), bocadillo debajo sin tapar la cara.

## Riesgos / observaciones del jefe
- `sensei-indica` apunta al suelo/brazo en diagonal, no es mano abierta: se acepta (storyboard). Si en el plano 6 queda raro, avisar al Sensei (pose `sensei-ordena` opcional al Modelador).
- Plano 1: `duo` (fov 42, dist 8.2) deja a los dos pequeños (≈290 px de ancho de cuerpo). Alternativa: `dist 6.8` si caben (x ±0.9 con brazos). Mirar la prueba antes.
- Fila en planos 4/6/9: coste de render ≈ 3 s/fotograma; usar n 4, `columnas 4` y `sombrasHasta 1`. Niebla: `esc.escena.fog.near = 12; far = 45` para que no se borren.
- `kata-giro` y `tropiezo-atras` no probadas por el jefe con cinturón blanco/fila; revisar pies (anclar con `ancla`) y que el tropiezo no pase de f 0.5.
- `CARAS.deReojo` mueve poco las pupilas: gira también la cabeza.
- Cierre «Cada dōjō lo dice distinto» debe quedar visible ≥3 s (f528-630).

## Pendiente para la biblioteca
Candidatos a `animacion/3d/`: `tarjetaDic`, `bocadillo`, `crearSensei`, `crearAlumnoBlanco` (no modificado por el jefe).
