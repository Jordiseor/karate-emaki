# Plan de animación: Tu puño llegó y no hay punto
30 s = 900 fotogramas (30 fps), 1080x1920, 12 planos, 3 tramos. Jefe: Animador (7 dic). Assets propios: `src/punto.js`. Prueba: `src/prueba-assets.html` (`--t 0..7`), hoja: `hoja-jefe.png` (0 pareja+rótulo pincel · 1 puño 2 cm · 2 patada 5 cm · 3 ojo · 4 flecha de giro · 5 casillas · 6 sello+marcador · 7 aspa+flecha freno+marcador sin cifra). Cada tramo: copia `prueba-assets.html` (monta pareja, área, cámaras) y renderiza un clip por plano: `escenas3d/escena-NN.mp4` + `escena-NN.png` (fotograma central). Renders de uno en uno.

## Estilo común (obligatorio)
- `crearEscenario({ escala, suelo:'tatami' })`, niebla `near 16 / far 60`, `crearPareja(esc,{distancia:1.6})` + `crearAreaWKF(esc)`. aka = cinturón rojo (`aka.cinturon('rojo')` = marca; en la prueba va así) a la izquierda con `azimut -90` (README dice 90 en el storyboard: -90 es la vista probada con aka a la izquierda, mirando a la derecha). ao = azul, kamae, rumbo 180.
- Poses (todas existen): kumite-guardia = `kamae` · gyaku-zuki-fin = `gyaku-zuki-jodan` (prep `gyaku-zuki-hanmi`; ao en `kamae`) · zanshin-guardia = `kamae` con aka mirando al rival · giro-espalda = `espalda-tras-puno` (desde `gyaku-zuki-kiai`) · patada = `mae-geri-prep` → `mae-geri-jodan-freno` (única NUEVA, ya hecha el 7 dic).
- **Seguridad (obligatoria):** el golpe termina a 2 cm (mano) o 5 cm (pie) de la superficie de la cabeza de ao, nunca solapa. Mano: `par.alinear('gyaku-zuki-jodan',{hueco:0.02})`. Pie: `Q.alinearCabeza(aka, ao, 'pie', 0.05, r=>r.aplicarPose(P.kamae))` (llamar cada fotograma con la patada puesta). Comprobar con `Q.distanciaCabeza(aka, ao, 'mano'|'pie')` = 0,02 / 0,05. La regla mide esos mismos puntos (`Q.puntosRegla`); nada de contacto, ni roce. Sin casco ni sanciones.
- Golpe lento (plano 1): `crearTecnica(par,P,'gyaku-zuki-jodan',{hueco:0.02})`; `X.poner(tt)` con tt de 0 a **0,95** como máximo (a partir de 1,0 s la técnica vuelve a kamae). Cámara lenta: mapear con `U.easeOut`.
- Rojo #C8102E solo en regla, flechas, aspa, ojo, sello, marcador, rótulo con pincel. Texto 2D tras `esc.dibujar(ctx)`; tarjetas con `overlay.tarjeta` (≥72 px titular, ≥48 px resto; zona segura 250 arriba / 350 abajo ya aplicada). Entrada pop 6-9 fotogramas. Máx. 6 palabras.
- Cifra siempre pegada a la regla: `Q.regla(ctx, esc, a, b, {texto:'2 cm', etiqueta:'cabeza', p})`. La regla es una «lupa»: se ensancha a ≥300 px y se une con líneas punteadas a los dos puntos medidos (2 cm reales ≈ 40 px). `p` 0→1 la traza con tick. Cámara de regla: puño `orbita({centro:[0,1.38,z+0.12], distancia 2.7, azimut -90, elevacion 2, fov 26})`; patada `centro y 1.3, distancia 4.2, dz 0.15` (z = `par.centro()[1]`).
- Marcador: lo pone el plano que lo necesita. Valores: «0» en plano 1-4; plano 9 entra «1» al marcar; plano 10 baja a «0» (decisión de jefe: el storyboard dice «baja a 0», así que antes debe haber un 1; el Sensei puede cambiarlo); plano 11 barra sin cifra.
- Cámara con cambio visual interno cada 1,5-3 s (empuje suave, dolly o paso a otra pose).
- Si falta algo, dibújalo en tu plano y anótalo abajo en «Pendiente para la biblioteca».

## API de punto.js (`import * as Q from './punto.js'`; todo determinista, p 0..1)
`marcador(ctx,{valor:'0'|'1'|null, nivel, x, y:340, p, golpe})` · `regla(ctx,esc,a,b,{texto,etiqueta,etiquetaDy,cota:-130,p,minPx:300})` → `{cm,px}` · `puntosRegla(aka,ao,'mano'|'pie')` → [a,b] · `distanciaCabeza` · `alinearCabeza` · `ojo(ctx,x,y,{tam,p,mirada:[1,0],rayos})` (ojo rojo: ponerlo ~260 px sobre `esc.proyectar(aka.punto('cabeza'))`, en y ≥ 250) · `flechaGiro(ctx,esc,{x,z},{y:1.15,radio:0.8,desde:-80,barrido:220,p})` · `aspa(ctx,x,y,size,p)` · `sello(ctx,{y,p,atenuado:0..1})` · `casillas(ctx,{marcadas 0..6,ojoIdx:3,p,pOjo})` (sobre `EMAKI.fondoPapel`) · `flechaFreno(ctx,x1,y1,x2,y2,p)` · `rotuloPincel(ctx,{lineas,y,tam:84,p,pTexto})`.
Cámaras probadas: pareja `orbita({centro:[0,1.0,z],distancia:10.5,azimut:-90,elevacion:3,fov:26})`; aka solo girando `centro y 1.0, distancia 6.5, elevacion 6-20, dz -0.2…-0.7` (aka queda a la izquierda). Cenital (plano 3): `elevacion 70-80`, `distancia 5` (no probada).

## Plano a plano (fotogramas inicio-fin, duración)
| # | Fotogramas | Locución (inicio) | Cámara | Poses / assets | Texto | Tramo |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 0-60 (60) | «Tu puño llegó. Y no hay punto.» (f 0) | Lateral `-90`, empuje de d 10,5 a ≈6 hacia el puño | `crearTecnica gyaku-zuki-jodan` lento hasta 0,95 y se queda a 2 cm; ao `kamae`; `marcador '0'` pop f 0 | «¿Llegó y no hay punto?» (en f 0) | A |
| 2 | 60-135 (75) | «Llegar no basta.» (f 66) | Primer plano cara+puño (`dist 2,7 el 2 dz 0,12`), empuje suave 2,7→2,3 | Mismo golpe congelado; ao parpadea (`ao.cara({parpadeo})` con `U.parpadeo`) sin burla; `aspa` sobre el puño (p 0,3 s desde f 75) | «Llegar no basta» | A |
| 3 | 135-210 (75) | «Primero, el control.» (f 138) | Cenital corto (el 75) y vuelta a lateral al final | Golpe → parada seca (mezclar jodan con ligero retroceso del puño 3 cm); `flechaFreno` sobre el brazo (proyectar `codoD`→`manoD`) | «Primero, el control» | A |
| 4 | 210-285 (75) | «Mano: frena a dos centímetros.» (f 213) | Cámara de regla puño | Puño llega y frena en la marca; `regla` texto «2 cm», etiqueta «cabeza», trazada f 228-240 (tick) | «Adultos. Mano: 2 cm» | A |
| 5 | 285-360 (75) | «Patada: a cinco.» (f 288) | Cámara de regla patada (d 4,2) | `kamae → mae-geri-prep → mae-geri-jodan-freno` (ancla pie `I`), `alinearCabeza 0.05` cada fotograma; regla se alarga a «5 cm» | «Adultos. Patada: 5 cm» | B |
| 6 | 360-435 (75) | «Y hay más: seis criterios a la vez.» (f 363) | Pantalla 2D papel (`EMAKI.fondoPapel`) sin 3D | `casillas`: marcadas 0→6 una cada ≈7 fotogramas, destaca la 4.ª con ojo (pOjo f 405-415) | «Todo a la vez» (arriba, ≥72 px, y ≈300) | B |
| 7 | 435-510 (75) | «Uno: conciencia del rival, siempre.» (f 438) | Plano medio (d 4,5, y 1,3), lateral | `gyaku-zuki-jodan` a 2 cm → `kamae` en 0,6 s (mezclar + `easeInOut`); cabeza hacia ao; `ojo` rojo sobre la cara con `rayos` (entra f 460); `marcador '0'` | «Conciencia del rival» | B |
| 8 | 510-585 (75) | «En karate lo llamamos zanshin.» (f 513) | Pareja d 10,5, fija con leve empuje | `kamae` quieto (respiración mínima), ao `kamae`; `rotuloPincel` ['Conciencia del rival','(zanshin)'] p f 520-535 | Rótulo ≥72 px | B |
| 9 | 585-660 (75) | «Marcas… y le das la espalda.» (f 588) | Aka a la izq., `el 6→20`, d 6,5, dz -0,5 | `gyaku-zuki-kiai`→`espalda-tras-puno` (aka manteniendo pie de apoyo); golpe a ≈ f 600; `flechaGiro` p f 615-640; `marcador '1'` pop en f 600 | «¿Y si das la espalda?» | C |
| 10 | 660-735 (75) | «El punto no vale.» (f 663) | Mismo plano 9 congelado en el giro, leve empuje | `espalda-tras-puno` quieto; `sello ANULADO` cae f 668-680 (tick seco); `marcador` baja 1→0 (`golpe` 0→1) | «Punto anulado» | C |
| 11 | 735-810 (75) | «Remata mirando al rival.» (f 738) | Pantalla partida 2×540 px: se renderiza 2 veces la escena y se recorta el centro de cada una (cámara más lejos, d ≈ 15) | Izq.: giro + `sello` atenuado; der.: `kamae` mirando a ao + `marcador` barra `nivel` 0→1 (sin cifra) + `ojo` pequeño | «Mirada al rival: punto» | C |
| 12 | 810-900 (90) | «¿Te anularon alguno así?» (f 816) | Pareja d 10,5, leve empuje lento; llega a plano fijo | `kamae` quieto y ao `kamae`; pregunta 2D sobre el tatami (y ≈ 1250, ≥72 px) entra f 820, legible ≥ 60 fotogramas (2 s), sin cola de música | «¿Te anularon alguno así?» | C |

Reparto: **A = planos 1-4 (f 0-285)**, **B = planos 5-8 (f 285-585)**, **C = planos 9-12 (f 585-900)**. Corte entre tramos en reposo (pareja en `kamae`) para que el Editor una sin salto; B y C empiezan con ambos en `kamae` a 1,6 m.

## Riesgos
- Regla 2 cm / 5 cm: a la escala real apenas se ven; por eso la lupa ensanchada (si Sensei prefiere regla a escala real, hay que cerrar la cámara a d≈1,2 y se corta la cara). Distancia comprobada por código, no a ojo.
- Patada alta: el pie con `ancla` puede deslizar al mezclar y la pierna atraviesa el brazo guardia de ao (ver hoja, 3.ª vista: el pie queda bien, pero revisar fotograma a fotograma). Punta del pie en la hoja = suela hacia la cara; revisar que no tape el rostro.
- Plano 11 (dos pasadas de render ≈ 4 s/fotograma) y plano 3 cenital sin probar. Plano 9: el giro entre `gyaku-zuki-kiai` y `espalda-tras-puno` no está probado en vídeo (pies pueden deslizar).
- Cifras 2/5 cm vienen del dosier (PDF 2026 no releído el 7 dic); animar el 4 y el 5 con el aviso del Sensei. Rótulo del 8 dice «Conciencia del rival (zanshin)», sin afirmar que «zanshin» figure en el reglamento.
- Tiempos: ≈2 s/fotograma pareja escala 0,5 (≈10 min por tramo; plano 11 más). Para el final con `escala 1` x3-4.

## Pendiente para la biblioteca (rellenan los tramos)
(vacío)
