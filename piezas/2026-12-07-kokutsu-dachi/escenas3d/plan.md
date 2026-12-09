# Plan de animación: Kokutsu-dachi, el peso atrás y la rodilla que se cierra
25 s = 750 fotogramas (30 fps), 1080x1920, 9 planos. Jefe: Animador (9 dic). Assets propios: `src/kokutsu.js` (prueba: `src/prueba-assets.html`, hoja: `hoja-jefe.png`). Salida: `escenas3d/plano-NN.mp4` + `plano-NN.png` (fotograma central).

## Estilo común
- `C.iniciar({rumbo:90})` de `src/kokutsu.js`: `crearEscenario({escala:0.5})`, `cargarPoses(['kokutsu-dachi','kokutsu-dachi-rodilla-cerrada'])` (añade `'neutra'` en el plano 8), un `Karateka3D` cinturón VERDE, dōjō de madera cálido. Perfil = `k.colocar(0,0,90)` (mira a la derecha; pie trasero = derecho, `rodillaD`/`puntaD`/`tobilloD`).
- Texto: `C.tarjeta(ctx, t, [líneas])` (84 px, y=290, tinta con halo), pequeño ≥48 px, todo entre 250 y 1570 px. Rojo #C8102E solo en barra de peso, flechas, arco y cruce. Sin Math.random/Date. Render a escala 0,5, de 2 en 2; fotograma de prueba `--t` antes del clip.
- Peso: siempre «suele enseñarse / guía»; la barra no lleva cifras, el «70/30» solo en la tarjeta del plano 2.

## API de `src/kokutsu.js` (import * as C from './kokutsu.js')
| Función | Uso |
| --- | --- |
| `C.iniciar({rumbo})` | `{ctx, esc, P, k}` con karateka verde y las 2 poses |
| `C.kokutsu(P, f)` | Pose con f = cierre de rodilla trasera (0 correcta, 1 error) |
| `C.PERFIL`, `C.CENITAL`, `C.FRONTAL34` | Cámaras; `C.camara(esc, a, b, f)` interpola entre dos |
| `C.barraPeso(ctx, p, {y=1540,w,alfa,gris,etiquetas})` | Barra «atrás (izq.) / delante (der.)»; p = fracción atrás; rojo, o gris con `gris:true` (plano 3) |
| `C.oscila(t, a, b, T)` | p oscilante determinista (plano 1, ya en movimiento en t=0) |
| `C.selloGuia(ctx, p)` | Sello «guía» (planos 3 y 9) |
| `C.cruce(ctx, x, y, r, p)` | Aspa roja animada |
| `C.flechasRodilla(ctx, esc, k, f, {dx})` | Flecha del pie + flecha de rodilla que se cruza; devuelve `{r, pie}` en píxeles |
| `C.fantasmaRodilla(ctx, x, y)` | Círculo gris discontinuo (rodilla correcta) |
| `C.cuadro(ctx, estado)` | Cuadro «No alineado»/«Alineado» (y 1330-1500) |
| `C.flecha2D`, `C.punteada`, `C.pxP(esc,k,'rodillaD',y)`, `C.pequeno` | De kiba-dachi |

## Cámaras probadas
- Perfil: `C.PERFIL` (7,2) y zoom a 5,5 (plano 2): con 5,5 la cabeza choca con el titular de dos líneas; subir `centro[1]` a 1,05 o usar 6,0.
- Frontal 3/4 (planos 5-6): `C.FRONTAL34` = centro [0,0.75,0], distancia 6,2, azimut 35 (prueba con 6,2: el titular aún pisa la cabeza y el cuadro tapa los pies; para el plano 6 usar distancia 7,2, centro [0,0.9,0], y mover `cuadro` a y=1420 con h=130 o titular sobre fondo papel).
- Cenital plano 4: `C.CENITAL` elevación 85 (README avisa de que tapa pies: probar 70-75; no probada).

## Plano a plano (30 fps)
| # | Fotogramas (dur.) | Cámara | Poses / assets | Texto | Tramo |
| --- | --- | --- | --- | --- | --- |
| 1 | 0-75 (75) | Perfil fija, leve avance; f0 ya con todo | `kokutsu-dachi`; `barraPeso(oscila(t))`; cara ceja alzada; etiqueta «kokutsu-dachi: posición trasera» (56 px) f14-65 | «¿Cuánto peso va atrás?» | A |
| 2 | 75-165 (90) | Perfil, distancia 7,2 a 6,0 | Misma; barra easeOut a 0,70 con rebote; CdM sobre pierna trasera | «Suele enseñarse 70/30» | A |
| 3 | 165-240 (75) | Perfil | Barra tiembla 0,65-0,80 y pasa a gris; `selloGuia` | «Una guía, no una medida» | A |
| 4 | 240-315 (75) | Perfil a cenital (elevación 3 a 75-85, whoosh) | Pie trasero «L»; `d.arco` 90° rojo en el pie trasero | «Pie trasero a 90°» | A |
| 5 | 315-390 (75) | Frontal 3/4 `FRONTAL34`, `colocar(0,0,35)` | Línea discontinua rodillaD a suelo (`punteada`), marca roja sobre los dedos | «Rodilla sobre los dedos» | A |
| 6 | 390-480 (90) | Misma | `C.kokutsu(P,f)`: f 0 a 1 en 30 f, mantiene, vuelve a 0 en los últimos 24 f; `flechasRodilla`, `cruce`, `cuadro`, `fantasmaRodilla`; «ding» al volver | «Error: rodilla trasera cerrada» | B |
| 7 | 480-555 (75) | Perfil | `kokutsu-dachi`; línea vertical tinta por la espalda; fantasma gris `k.inclinar(-8)` (suprimir si no limpio) con flecha roja y cruce | «Tronco recto, sin echarte atrás» | B |
| 8 | 555-660 (105) | Frontal, plano medio | `mezclar(kokutsu-dachi, neutra, 0.3)` + `brazoD` a rodilla; sin rodilla forzada; tarjeta ≥2 s | «Si te molesta, no fuerces» + «Consulta a tu profesor» | B |
| 9 | 660-750 (90) | Perfil casi estática, `respirar` | `kokutsu-dachi` sonriendo; barra mínima asentada (alfa 0,6); visto rojo; mantener 2 s; final puede repetir plano 1 | «¿Cuánto peso pones tú?» | B |
Suma: 75+90+75+75+75+90+75+105+90 = 750.

## Reparto de tramos
- **A** (planos 1-5, f0-390, 13 s): gancho, barra, guía, pie, rodilla. Tramo de perfil/cenital con barra.
- **B** (planos 6-9, f390-750, 12 s): error con cruce, tronco, seguridad, cierre. Más cargado de 2D (el tramo A es más ligero en cámara pero con 5 planos).
Continuidad: mismo cinturón y luz; el plano 6 empieza igual que acaba el 5 (misma cámara y rumbo 35); el plano 7 vuelve a perfil (rumbo 90).

## Riesgos / observaciones
- Hoja `hoja-jefe.png`: la pose se lee bien, barra y cruce funcionan. En la prueba la barra a y=1500 tapaba los pies del perfil: ahora y=1540 (límite 1570); si aún pisa los pies, subir cámara `centro[1]` o bajar `distancia`.
- Cruce y flecha de rodilla: sentido «hacia dentro» (`dx`) por comprobar en el plano 6; la flecha del pie sale pequeña (`largo` 150-220).
- Plano 4 cenital sin probar; alternativa: elevación 70 o cenital 2D de dos siluetas de pie.
- Cara en frontal 3/4 cerca de cámara: el titular se solapa con la cabeza; usa titular de 1 línea o baja la cámara.
- Datos: solo los del storyboard (70/30 guía, 90°, rodilla sobre dedos). Sin números de grados de rodilla.

## Pendiente para la biblioteca
Candidatos a `animacion/3d/`: `barraPeso`, `oscila`, `selloGuia`, `cruce`, `flechasRodilla`, `fantasmaRodilla`, `cuadro`; y registrar `kokutsu-dachi` y `kokutsu-dachi-rodilla-cerrada` en el README.
