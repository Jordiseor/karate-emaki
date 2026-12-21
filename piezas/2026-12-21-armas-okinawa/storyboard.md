# Storyboard: ¿Prohibieron las armas en Okinawa? Dato o leyenda
Duración total: 35 s · Pilar: Historia · Formato: 1080×1920 · 3D con siluetas + capa 2D (rollo emaki) · 13 planos

- Id: 2026-12-21-armas-okinawa · Guionista · 2026-12-21. Hueco: sáb 16 ene 2027 19:30.
- Idea única: la historia de que el karate nació porque prohibieron las armas, tal como se cuenta, es más leyenda que dato. Se cuenta como debate en tres niveles (dosier): lo que se cuenta (planos 2-5), lo que dicen los documentos (7-11) y lo que no está claro (12).
- Voz: sempai cálido, español de España, arranca a 0,0 s. 99 palabras, frases cortas (≈2,8 palabras/s, ritmo vivo). Texto en `locucion.txt`.
- Texto en pantalla: una tarjeta por plano, ≤6 palabras, ≥48 px (titulares y años ≥72 px). Tinta #1A1A1A sobre papel #F4EFE6. Rojo #C8102E solo en años clave y en el sello.
- Personas históricas (rey, invasores, Funakoshi): SOLO silueta plana #1A1A1A sin rostro. Nada de retratos. El rey no lleva nombre.
- Tono: debate, sin sentenciar más que el dosier. «Más leyenda que dato» es la respuesta corta del dosier; no se dice «nunca hubo restricciones» ni que Funakoshi mintiera.
- Cambio de plano o de cámara cada 2,4-3,8 s.

## Gancho
Segundo 0, pregunta clara sin nombres ni términos japoneses: «¿Nació el karate por prohibir las armas?». Voz y tarjeta a 0,0 s; se entiende entera hacia los 2,2 s. Karateka de arcilla de frente, cejas alzadas.

## Escenas
| # | Tiempo | Lo que se ve (animación) | Texto en pantalla | Locución | Nota para el animador |
| --- | --- | --- | --- | --- | --- |
| 1 | 0,0-2,4 | Dōjō cálido. El karateka (cinturón naranja) de frente mira a cámara, cejas alzadas, ladea la cabeza. Tarjeta ya visible. | «¿Karate por prohibir las armas?» | «¿Nació el karate por prohibir las armas?» (0,0) | Pose `neutra`, cámara frontal fov 26. `k.cara({ cejas: 0.6 })`. `overlay.titulo` con `t0 < 0`. |
| 2 | 2,4-5,0 | Atardecer, colina. Casa-dōjō al fondo y, en primer término, una silueta de pie de frente con un cartel de papel «Rey» brotando a su lado. El pergamino «Cuentan que…» se desenrolla arriba. | «Un rey prohíbe las armas» | «Cuentan que un rey las prohibió.» (2,5) | `ambiente(esc,'atardecer')`, `crearColina`, `crearCasa`. Silueta: `Karateka3D` + `k.silueta('#1A1A1A')`, pose `neutra`. `crearCartel({tipo:'papel', texto:'Rey'})`. `H2.pergamino` con «Cuentan que…» (es el aviso de leyenda). |
| 3 | 5,0-7,6 | Fila de seis siluetas llegan desde el fondo hacia la casa; «1609» cae en rojo sobre el suelo. | «1609: otra prohibición» | «En 1609, los invasores de Satsuma, igual.» (5,1) | `crearFila({n:6, columnas:3, iguales:true})` con `silueta('#1A1A1A')`, rumbo 180 (hacia la casa). Cámara 3/4 alta. «1609» rojo `H2` ≥72 px. Sin armas ni violencia. |
| 4 | 7,6-10,6 | Noche. Casa-dōjō con luz tras el shōji; dentro, tres alumnos de arcilla entrenan un puño suave. Un dedo en los labios 2D («chis») brota arriba. | «Entrenaban en secreto» | «Y la gente entrenaba en secreto, a mano limpia.» (7,7) | `ambiente(esc,'noche')`, `casa.luzInterior(1)`. `crearAlumno(i)` x3 con `mezclar(P.yoi, P['choku-zuki-kiai'], f)`, sin kiai. Cámara baja de lado, fov 34. |
| 5 | 10,6-13,2 | Colina al atardecer. Silueta de maestro de espaldas, manos atrás, mirando la casa; una vitela de rollo cerrado asoma abajo. | «Lo contaron grandes maestros» | «Lo contaron maestros respetados, como Funakoshi.» (10,7) | `crearMaestro({silueta:'#1A1A1A'})`, `maestro-manos-atras`, rumbo 180, lejos. Nunca de cara. Sin cartel con su nombre (se dice a voz). |
| 6 | 13,2-15,2 | El sello rojo «¿LEYENDA?» cae sobre la escena de la colina con golpe seco; el rollo emaki sube del suelo y se desata. | «¿Y los documentos?» | «Pero, ¿qué dicen los documentos?» (13,3) | `T.sello(ctx, p, 540, 900, 190, {texto:'¿LEYENDA?'})` de `tigre2d.js` (size ≥180). `rollo.cerrado(ctx,{atado:1→0})` y `abierto` 0→1 al final. |
| 7 | 15,2-19,0 | Rollo, viñeta 1: maqueta de la casa-dōjō como almacén con una espada y un arco 2D dentro; «1509» rojo en una piedra-inscripción 2D. | «1509: armas para defender» | «Una inscripción de 1509 habla de guardar armas para defender el país.» (15,3) | `crearRollo`, viñeta función con `crearMaqueta()` + iconos 2D espada y arco (nuevos). Etiqueta `rollo.etiqueta('Documentos')`. La traducción es discutida: se recoge en el plano 12, no aquí. |
| 8 | 19,0-21,6 | Rollo avanza (0,25 s): viñeta 2, la silueta del rey con su cartel y detrás la fila de siluetas crece de 3 a 6. | «Según un historiador: reforzó el ejército» | «Un historiador dice: el rey reforzó el ejército.» (19,1) | Fila `n` animado 3→6 con `U.prog`. Atribución en la propia tarjeta («Según un historiador»). Sin cifras de soldados. |
| 9 | 21,6-24,2 | Viñeta 3: un icono de espada 2D en una vaina; «1879» se estampa en rojo sobre un calendario-hoja 2D. | «Espadas sin prohibir hasta 1879» | «Y las espadas no se prohibieron hasta 1879.» (21,7) | 1879 rojo ≥72 px. Icono de espada sobrio, sin filo ni sangre. |
| 10 | 24,2-26,8 | Viñeta 4: un mosquete 2D con una pequeña cadena atándolo al suelo; «1613» y «1657» aparecen en dos sellos. | «Armas de fuego: 1613 y 1657» | «Sí hubo límites a las armas de fuego.» (24,3) | Icono mosquete 2D (nuevo), sin disparo ni humo. Fechas rojas. Las dos fechas vienen de Quast (secundaria): ver «Datos usados». |
| 11 | 26,8-29,6 | Viñeta 5: pergamino con el rótulo «Desarme total» y una casilla vacía donde faltaría el sello; la tinta del pincel no llega a escribir. | «Desarme total: sin pruebas» | «Un desarme total no aparece en los documentos.» (26,9) | Casilla vacía a pincel (`{marco}` del rollo o `H2.kanji` no necesario). Sin tachón rojo agresivo: casilla vacía en tinta. |
| 12 | 29,6-32,2 | Viñeta 6: marco vacío con «¿?» que se traza a pincel; dos manitas 2D (una con una traducción, otra con otra) sostienen cada una un papel distinto. | «El origen sigue en debate» | «De dónde viene el karate, sigue en debate.» (29,7) | `{marco: p}` del rollo + `H2.kanji`-like «¿?» en tinta. Cubre «no está claro»: traducciones enfrentadas de 1509 y origen del karate. Sin nombres. |
| 13 | 32,2-35,0 | Fuera del rollo (se enrolla): el karateka de frente se encoge de hombros, sonrisa suave; luego rei. Logo según `editor.md`. | «Más leyenda que dato. ¿Y tú?» | «Más leyenda que dato. ¿Tú qué crees?» (32,3) | `mezclar(P.neutra, P['encoge-hombros'], U.easeBack(f))`, cara `{cejas:0.5, sonrisa:0.15, torcida:0.4}`; al final `rei`. `overlay.letraPequena('Fuentes: Smits 2010 · Quast 2017')` ≥48 px. |

## Cierre y llamada a comentar
Respuesta corta del dosier («más leyenda que dato») sin cerrar el debate de origen, y pregunta para comentarios («¿Tú qué crees?»). El copy puede invitar a contar qué les enseñaron a ellos en su dōjō. No atacar a ningún estilo ni escuela: la leyenda la difundieron de buena fe maestros respetados.

## Datos usados (todos deben estar en el dosier)
- Versión popular: un rey prohibió las armas, los invasores de Satsuma las prohibieron tras 1609 y la gente entrenó en secreto (dosier A; Smits 2010).
- La difundieron autores de principios del siglo XX, incluido Funakoshi (dosier A y respuesta corta; Funakoshi, vía transcripción, media-baja; no se dice nada más de él).
- Inscripción de 1509: armas guardadas «para defender el país» (dosier B; Quast 2017, media-alta; traducción discutida, dosier C).
- Shō Shin buscó reforzar el ejército, no abolirlo (dosier B; Smits 2010, alta). Sin año de reinado, sin cifras de soldados.
- Armas blancas no prohibidas hasta 1879 a los ryukyuanos (dosier B; Quast, media-alta).
- Armas de fuego restringidas en 1613 (plebeyos) y 1657 (todos) (dosier B; Quast, media-alta, secundaria, sin cotejar con el original).
- No se encuentra un desarme general en los documentos (dosier, respuesta corta).
- Debate abierto: traducción del artículo de 1509 y origen del karate (dosier C).

## Necesidades de sonido
- Voz: 99 palabras; «Satsuma» y «Funakoshi» claros. Pausa breve antes de «Pero, ¿qué dicen los documentos?». Si la voz pasa de 34,5 s, recortar «a mano limpia» (plano 4) y «habla de» (plano 7).
- SFX: golpe seco en el sello (13,2), pincel al marcar años, pasos suaves de fila (plano 3), susurro en el plano 4, papel al desenrollar. Sin risas grabadas.
- Música: sobria, baja al hablar la voz; sube en el plano 13.

## Poses y assets 3D
- Existentes: `neutra`, `yoi`, `choku-zuki-kiai`, `encoge-hombros`, `rei`, `maestro-manos-atras` (solo `crearMaestro`, silueta). Escenario: `crearColina`, `crearCasa`/`crearMaqueta`, `ambiente`, `crearFila`, `crearAlumno`, `crearCartel`, `crearRollo`, `H2.pergamino`, `T.sello`.
- Nuevos (lista cerrada): ninguna pose. Tres iconos 2D sencillos (espada en vaina, arco, mosquete) y el dedo en los labios; los hace el animador como dibujo plano en tinta.
