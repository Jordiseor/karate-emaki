# Plan de animación: Itosu llevó el karate a las aulas
30 s = 900 fotogramas (30 fps), 1080x1920, 11 planos. Jefe: Animador (7 dic). Assets propios: `src/itosu.js` (prueba: `src/prueba-assets.html`, hoja: `hoja-jefe.png`).

## Estilo común (obligatorio en los dos tramos)
- Escenario: `crearEscenario({ escala, fondo: 'degradado' })` + `I.fondoPapel(esc)` (papel #F4EFE6, sin madera; niebla lejana). Sin `Math.random`/`Date`.
- Todas las personas: silueta de tinta #1A1A1A, sin rostro. Maestro = `I.crearMaestroSilueta(esc)` (poses `maestro-manos-atras`, `maestro-pie-escribiendo`, `maestro-seiza-pincel`, `asentir`). Niños = `I.crearNinos`. Prohibido retrato de Itosu.
- Rojo #C8102E solo en «1901», «1905», «1908», el «10», el golpe y el sello. Resto en tinta/papel.
- Texto 2D en canvas tras `esc.dibujar(ctx)`, sans de marca, >= 48 px, máx. 6 palabras, y dentro de la zona segura (y entre 250 y 1570 px). Cada tarjeta entra con pop/golpe de 6-9 fotogramas.
- Cámara: `esc.orbita` (fov vertical: para ver ancho hay que alejar; ver cámaras probadas abajo). Cambio visual interno cada 1,5-3 s.
- Un clip por plano: `escenas3d/escena-NN.mp4` + `escena-NN.png` (fotograma central). Escala 0,5 para pruebas; render final `escala` según el Sensei. Renders de uno en uno.
- Si falta algo, dibújalo dentro de tu plano y anótalo en «Pendiente para la biblioteca».

## API de itosu.js (import * as I from './itosu.js')
`crearNinos(esc,{n:6,origen,separacion:0.5,escala:0.62})` -> `.colocar(x,z,rumbo)`, `.pose(P, g, desfase)` (g 0..1 golpe), `.destello(g)` (rojo del golpe), `.visible(b)` · `crearEdificio('primaria'|'instituto'|'normal')` -> `.colocar(x,z)`, `.entrar(p, lado, dist)` · `crearPergamino10()` -> `.colocar(x,y,z)`, `.abrir(p)` · `crearEmbusen()` -> `.dibujar(p)`, `.colocar`, `.punto(p)` (recorrido para la silueta) · `crearRotulo({a:'Pinan',b:'Heian'})` -> `.colocar`, `.girar(p)` · `crearMaestroSilueta(esc)` · `fondoPapel(esc)`.
Cámaras probadas (esc.orbita): fila + maestro `centro[-0.5,0.8,0.5] dist 13 az 30 el 5 fov 30`; primaria `centro[0,1.8,-4] dist 22 fov 32`; dos edificios `centro[0,2.6,-4] dist 36` (separar a x = -4.6 / +4.6, ahora solapan a 3,6); pergamino `centro[0,1.5,0] dist 11`; embusen cenital `centro[0,0,0.3] dist 15 el 58`; rótulo `centro[0,1,0] dist 9`.

## Plano a plano
| # | Fotogramas (inicio-fin, dur.) | Cámara | Poses/assets | Texto | Tramo |
| --- | --- | --- | --- | --- | --- |
| 1 | 0-90 (90) | Fija, fila + maestro; leve avance. Fotograma 0 = portada con todo visible | maestro `maestro-manos-atras` de espaldas ante 6 niños; a f45 golpe al unísono (g 0->1 en 8 f, vuelta en 10 f) + `destello`; maestro `asentir` a f50 | «Karate en las aulas» f0 | B |
| 2 | 90-165 (75) | Dolly hacia el maestro (dist 13->6) | maestro `maestro-manos-atras` solo; tarjeta cae a f100; detrás rollo2d (trazo de Okinawa, sin fechas) | «Ankō Itosu, Okinawa» | B |
| 3 | 165-255 (90) | Frontal primaria; corte a f210 (7 s) al patio | `crearEdificio('primaria')`; maestro entra por la puerta; niños salen al patio en f210 | «1901: escuela primaria de Shuri» (1901 en rojo, f175) | B |
| 4 | 255-330 (75) | Patio, plano abierto | maestro + niños golpe al unísono (f285) + `destello`; cartel «gimnasia» (silueta pelota/cuerda, 2D) cruza al fondo | «Karate como educación física» | B |
| 5 | 330-435 (105) | Dos edificios entran por los lados (f330-360); corte a f390 (13 s) a pizarra de horario | `instituto` + `normal`; «1905» en rojo; pizarra 2D con silueta golpeando en cada asignatura | «1905: instituto y Escuela Normal» | B |
| 6 | 435-510 (75) | Frontal, medio | 3 siluetas de maestros (colores distintos de tinta) se colocan junto al protagonista (adelantado) y señalan al aula (`sensei-indica`) | «No estaba solo» | B |
| 7 | 510-600 (90) | Medio-cerca de mesa; corte a f555 (18,5 s) al pergamino | maestro `maestro-seiza-pincel` con `escribir`; `crearPergamino10().abrir(p)` f545-575; «1908» en rojo en f555 | «1908: diez preceptos» | C |
| 8 | 600-675 (75) | Pergamino primer plano (desenfocado fondo ligero) | pergamino fijo; detrás aula (`crearNinos` + maestro) golpe f635 | «Defendía el karate escolar» | C |
| 9 | 675-765 (90) | Cenital -> 3/4 (el 58->30); corte a f720 (24 s) al sello | silueta con cinturón (Karateka3D `silueta`, `kata-giro`/`zenkutsu-dachi`, lenta, sin técnica peligrosa) recorre `emb.punto(p)`; `emb.dibujar` f680-715; rótulo «Pinan»; sello rojo 2D «escuela» f720 | «Pinan: pensadas para la escuela» | C |
| 10 | 765-840 (75) | Rótulo frontal, `dist 9` | `crearRotulo().girar` f775-800 (sonido de golpe suave en el giro) -> «Heian»; silueta repite el gesto | «Hoy las llamamos Heian» | C |
| 11 | 840-900 (60) | Frontal a cámara | silueta con cinturón de color a cámara; niños del plano 1 detrás, de pie (`pies-juntos`); última pose = fotograma 0 del plano 1 para el bucle | «¿Tu primera Heian?» | C |

Suma: 90+75+90+75+105+75+90+75+90+75+60 = 900 fotogramas (locución ≈ 70 palabras a ≈ 2,3 pal/s; el plano 2 es el más justo: si Sonido lo pide, quitar «Maestro okinawense»).

## Reparto de tramos
- **B** (planos 1-6; el 1 lo anima otro agente, no el jefe): fotogramas 0-510 (17 s). Usa niños, edificios, rollo2d y maestros de fondo.
- **C** (planos 7-11): fotogramas 510-900 (13 s). Usa pergamino, embusen, rótulo.
Cada tramo entrega `escena-NN.mp4/png`; el Editor concatena. Continuidad: en el corte 6->7 el protagonista pasa de tinta de pie a seiza (corte seco con la tarjeta); mismo fondo papel y misma cámara de luz.

## Datos permitidos (solo dosier/locución)
1901, 1905, 1908, «10» preceptos, Pinan -> Heian. Sin destinatario de la carta, sin fechas vitales, sin nº/edad de alumnos, sin «Jinjō», sin Hanashiro/Yabu en pantalla.

## Riesgos / observaciones del jefe
- Los niños llevan `silueta` pero la cabeza deja ver un leve trazo de flequillo/ojos cerrados bajo contraluz: si molesta, usar `verRostro(false)` (ya probado en el maestro).
- La pose de golpe (`choku-zuki-kiai`) se ve de frente como brazo al vientre; se lee mejor con azimut >= 30 o de perfil.
- Edificios: instituto/normal solapan a x=±3,6 (usar ±4,6). Las fachadas son planas por diseño.
- Rojo del golpe: esfera plana; si queda pobre, cambiar por anillo 2D proyectado con `esc.proyectar`.
- «Silueta con cinturón» del plano 9/11: no hay asset específico; usar `new Karateka3D({cinturon}).silueta('#1A1A1A')` (en la prueba) y definir color de cinturón en plano 11 (solo ahí, rojo reservado, usar tinta + banda de papel).
- Pizarra de horario, cartel «gimnasia», sello «escuela» y tres maestros extra no están en itosu.js (2D/duplicados del maestro): los dibuja el tramo.

## Pendiente para la biblioteca
Candidato a `animacion/3d/`: `crearEdificio`, `crearPergamino10` (generalizar el texto), `crearEmbusen`, `crearRotulo`, `fondoPapel`. (No modificado por el jefe.)
