# Plan de animación: Sensei, «nacido antes»
25 s = 750 fotogramas (30 fps), 1080x1920, 11 planos. Jefe: Animador (8 dic). Assets propios: `src/sensei.js` (prueba: `src/prueba-assets.html`, hoja: `hoja-jefe.png`). Sin poses nuevas.

## Estilo común (obligatorio en los tres tramos)
- Escenario: `crearEscenario({ escala: 0.5, fondo: 'degradado' })` + `S.fondoPapel(esc)` (papel #F4EFE6, sin madera). Sin `Math.random`/`Date`. Personajes con rostro (karateka de la cuenta, NO siluetas); solo médico/profesor van en silueta 2D de tinta.
- Sensei = `S.crearSensei(esc)` (cinturón negro). Alumnos = `S.crearAlumnos(esc, { cinturones, origen, separacion, rumbo })` (cinturones distintos; k[0] delante). Nada del dōjō de Jorge, ni retratos reales.
- Rojo #C8102E SOLO en el 先 compartido (先生, 先輩), el trazo/flecha que los enlaza y el «?» del plano 1. Resto en tinta #1A1A1A.
- Texto 2D tras `esc.dibujar(ctx)`: sans de marca >= 48 px (tarjetas, `overlay.tarjeta`/`titulo`), kanji >= 200 px; máx. 6 palabras; y entre 250 y 1570 px. Tarjeta ya visible en f0 (`t0 < 0`) en el plano 1; en el resto entra con pop de 6-9 f.
- Cámara: `esc.orbita`. Cambio visual cada 1,5-2,7 s. Un clip por plano: `escenas3d/escena-NN.mp4` + `escena-NN.png` (fotograma central). Escala 0,5, render de 2 en 2 como mucho; fotograma de prueba (`--t`) antes del clip.
- Si falta algo, dibújalo en tu plano y anótalo abajo. Rutas: `import * as S from './sensei.js'` y `../../../../animacion/3d/...`; `<script src="../../../../animacion/marca.js">` antes del módulo.
- Aviso: el primer `--t` tras un arranque en frío puede salir con una imagen basura (pasó en la hoja); si ocurre, repetir.

## API de sensei.js
- 3D: `fondoPapel(esc)` · `crearSensei(esc)` -> Karateka3D negro · `crearAlumnos(esc,{cinturones:['verde','blanco','naranja','amarillo'], origen:[x,z], separacion:[dx,dz], rumbo})` -> `.k[i]`, `.fila(n)` (recoloca/visibilidad de los n primeros), `.colocar(i,x,z,rumbo)`, `.pose(i,pose,op)`, `.todos(pose)`, `.visible(i,b)`.
- 2D (ctx, px): `palabra(ctx,'先生',x,y,size,{p,sep,dy1,dy2,alfa1,alfa2,k1,k2})` (先 rojo, 生 tinta; x,y = centro del par; `sep` = distancia entre centros; trazado a pincel con p 0..1) · `sempai(ctx,x,y,size,p)` (先輩, 先 rojo) · `kohai(ctx,x,y,size,p)` (後輩 todo tinta) · `interrogacion(ctx,t,x,y,size)` (rebota) · `trazoRojo(ctx,[x0,y0],[x1,y1],p,{curva})` · `flechaRoja(ctx,a,b,p)` · `cadena(ctx,[[x,y],…],p)` (línea discontinua) · `silueta2D(ctx,'medico'|'profesor',x_pies,y_pies,alto,p)`.
- Kanji sueltos: `H2.kanji(ctx,'先',x,y,size,{prog,color})` (historia2d). 先 solo = `palabra(ctx,'先',…)` o `H2.kanji` con `color: S.ROJO`; 生 en tinta con `S.TINTA`.
- Poses (existen en `animacion/3d/poses/`): `sensei-indica` (brazo derecho al frente-abajo, palma arriba, izquierdo a la espalda; mira hacia delante: girar rumbo 20-30 para que parezca señalar), `asentir` (`mezclar(P.neutra,P.asentir,f)`, f 0->1->0 en 0,35 s), `neutra`, `pies-juntos`, `rei`, `kamae`.

## Cámaras probadas (esc.orbita, comprobadas en la hoja)
- Sensei frontal cuerpo entero: `centro[0.1,0.95,0] dist 7 az 0 el 3 fov 26` (plano 1; ? a (540, 420) queda sobre la cabeza).
- Sensei a un lado (planos 2-5): `colocar(-2.2,0,0)` con la misma cámara; los kanji ocupan el resto (x 450-900).
- Fila lateral (planos 8-9): alumnos `rumbo 90`, `separacion[-1.15,0]`, `origen[1.7,0]`; cámara `centro[-0.2,0.95,0] dist 10 az 0 el 3 fov 26` (para ver 3 alumnos: dist 12-13).
- Fila frontal de 4 (plano 10): `colocar(-2.4+i*1.6,0,0)` rumbo 0, `centro[0,0.95,0] dist 11 az 0 el 3 fov 28`. Cadena 2D entre los pechos con `esc.proyectar(k.punto('pecho'))`.

## Plano a plano (30 fps)
| # | Fotogramas (inicio-fin, dur.) | Cámara | Poses/assets | Texto | Tramo |
| --- | --- | --- | --- | --- | --- |
| 1 | 0-60 (60) | Frontal sensei, empuje lento dist 7->6,4 | sensei negro, `sensei-indica` (entra de `neutra` en f0-6); `interrogacion` rebota desde f0 | «¿Qué significa sensei?» (visible en f0) | A |
| 2 | 60-126 (66) | Frontal, sensei se aparta a x=-2,2 en f60-80 | `neutra`; `palabra('先生')` 300 px p 0->1 f70-110 en tinta/rojo 先 | «Literalmente: nacido antes» | A |
| 3 | 126-180 (54) | Fija | `palabra` con `sep` 330->450 y 先 `dy1` 0->-200 (flota); 先 rojo, 生 `alfa2` 0,35; lectura «sen» pequeña bajo 先 | «先 = antes» | A |
| 4 | 180-234 (54) | Fija | 生 pasa al centro (x 540), 先 baja y se apaga (`alfa1` 0,35); lectura «sei» | «生 = nacer» | A |
| 5 | 234-315 (81) | Sensei x=-2,2 | par 先生 se une (sep 450->300) y se reduce a 130 px arriba (y 400); sensei `asentir` f255-270 | «Hoy: quien enseña» (tarjeta desliza f240) | B |
| 6 | 315-390 (75) | Frontal, sensei a x=-1,6 | `silueta2D` médico y profesor pop f325/335 a la derecha (x 560/850), `sensei-indica` rumbo 25 | «Médicos y profesores» | B |
| 7 | 390-465 (75) | Frontal sin personaje o sensei pequeño al fondo | `sempai` 260 px p 0->1 f395-425; 先生 debajo (y 1100, 200 px); `trazoRojo` entre los 先 f430-455 | «Sempai: llegó antes» (con 先輩 en rótulo) | B |
| 8 | 465-540 (75) | Fila lateral (3 alumnos visibles: verde delante, blanco detrás) | `crearAlumnos`, `pies-juntos`; blanco gira cabeza al frente; `kohai` 220 px sobre el blanco f480-510 | «Kōhai: llegó después» | C |
| 9 | 540-600 (60) | Misma cámara, dist 12 | naranja entra desde la izquierda con `kamae`->`pies-juntos` (paso corto con `ancla`), se coloca tras el blanco; `flechaRoja` del naranja al blanco f570-590 | «Depende de quién entró» | C |
| 10 | 600-675 (75) | Frontal abierta, 4 alumnos | `crearAlumnos` colocados en línea; `cadena` entre pechos f610-640; `rei` en ola: `mezclar(pies-juntos, rei, f)` con retardo 0,07 s por alumno desde f640 | «Sempai de uno, kōhai de otro» | C |
| 11 | 675-750 (75) | Plano medio frontal del sensei (`dist 4.2, centro[0,1.2,0]`) | `asentir`/`neutra` con `cara({sonrisa:0.6})`; tarjeta fija >= 2 s (f690-750), logo según `editor.md` | «¿Quién fue tu primer sempai?» | C |

Suma: 60+66+54+54+81+75+75+75+60+75+75 = 750 fotogramas = 25 s. Los tiempos siguen la locución (plano 2 = 2,0 s, 3 = 4,2 s, etc.); si Sonido mueve la voz, ajustar solo dentro del plano.

## Reparto de tramos
- **A** (planos 1-4, f0-234, 7,8 s): sensei, interrogación y kanji 先/生. El 1 va aquí.
- **B** (planos 5-7, f234-465, 7,7 s): 先生 unido, siluetas 2D, 先輩 y trazo rojo.
- **C** (planos 8-11, f465-750, 9,5 s): fila de alumnos, cadena, saludo y cierre.
Continuidad: sensei en x=-2,2 y 先生 centrado en (540, 800) del plano 2 al 5; kanji de tinta con el 先 rojo; plano 7 -> 8 corte seco (fondo papel común, misma luz).

## Datos permitidos
Solo los de locución/dosier: 先 antes, 生 nacer, «nacido antes» (en origen / literalmente), hoy = quien enseña, médicos y profesores, 先輩 llegó antes, 後輩 llegó después, relativo. Sin dōjō de Jorge, dan, shihan ni «siempre».

## Riesgos / observaciones del jefe
- `sensei-indica` señala al suelo/delante, no a cámara: girar `rumbo` 20-30 o aceptar el gesto de «te pregunto». En el plano 6 señala hacia las siluetas con rumbo -25.
- Karateka con rostro y 4 alumnos: coste ≈ 2,3-3 s/fotograma; tramo C ≈ 285 f -> ≈ 12 min: dividir en 2 renders.
- 先 aparece 4 veces: asegurar que siempre es el mismo tono rojo y que 生 se lee «nacer» (no «vida»).
- El kanji se traza por zonas, no por orden real de trazos (límite conocido). 辈 en 先輩 sale con la fuente Noto Serif CJK (comprobado en la hoja).
- La cadena de la prueba usa coordenadas fijas; en el plano 10 calcularlas con `esc.proyectar`.

## Pendiente para la biblioteca
Candidatos a `animacion/3d/`: `palabra`/`sempai`/`kohai`, `interrogacion`, `trazoRojo`/`flechaRoja`, `cadena`, `silueta2D`, `crearAlumnos`, `fondoPapel` (ya en itosu.js: unificar). No modificado por el jefe.
