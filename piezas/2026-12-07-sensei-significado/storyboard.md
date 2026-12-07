# Storyboard: Sensei: «nacido antes»
Duración total: 25 s · Pilar: Curiosidades · Formato: 1080×1920 · 3D + capa 2D · 11 planos

- Id: 2026-12-07-sensei-significado · Guionista · 2026-12-07. Hueco: mié 23 dic 19:30.
- Idea única: sensei (先生) viene de «nacido antes»; sempai comparte el 先 y todos somos sempai de alguien y kōhai de otro.
- Voz: sempai cálido, español de España, arranca a 0,0 s. 66 palabras, frases cortas. Texto en `locucion.txt`.
- Texto en pantalla: una tarjeta por plano, ≤6 palabras, ≥48 px (titulares y kanji ≥72 px). Tinta #1A1A1A sobre papel #F4EFE6. Rojo #C8102E solo en el 先 compartido y el dato clave.
- Personaje: el karateka de la cuenta, cinturón negro para «sensei» y alumnos de cinturones distintos para la fila. Vista frontal salvo indicación. Cambio de plano o de cámara cada 1,5–2,7 s.
- Matiz del dosier: «nacido antes» es el sentido ORIGINAL; hoy sensei = quien enseña. Siempre «literalmente / en origen», nunca «solo significa».
- Fuera: dōjō de Jorge, grados de dan, shihan, «siempre / en todos los dōjō», políticos y abogados, origen shosei, retratos de personas reales.

## Gancho
Segundo 0, sin presentación: el karateka señala a cámara en `sensei-indica` y la tarjeta lanza la pregunta. Voz y texto a 0,0 s: «¿Sabes qué significa sensei de verdad?»

## Escenas
| # | Tiempo | Lo que se ve (3D + 2D) | Texto en pantalla | Locución | Nota para el animador |
| --- | --- | --- | --- | --- | --- |
| 1 | 0,0–2,0 | Frontal. El karateka (negro) señala a cámara; arriba, signo de interrogación 2D que rebota. | «¿Qué significa sensei?» | «¿Sabes qué significa sensei de verdad?» (0,0) | Pose `sensei-indica`. Cámara frontal, fov 26. Tarjeta ya visible en t = 0 (`t0 < 0`). |
| 2 | 2,0–4,2 | Primer plano: el karateka se aparta y 先生 se escribe a pincel en grande sobre el papel. | «Literalmente: nacido antes» | «Literalmente: "nacido antes".» (2,1) | `H2.kanji` 先生, ≥200 px, en tinta. Karateka a un lado en `neutra`. |
| 3 | 4,2–6,0 | Los dos kanji se separan; 先 sube flotando y aparece su lectura. | «先 = antes» | «Sen: antes.» (4,3) | Kanji 先 en rojo, 生 atenuado. |
| 4 | 6,0–7,8 | 生 pasa al centro y flota; el 先 baja al fondo. | «生 = nacer» | «Sei: nacer.» (6,1) | 生 en tinta. Debe leerse «nacer», no «vida» (dosier). |
| 5 | 7,8–10,5 | Los dos kanji vuelven a unirse; una segunda tarjeta desliza «Hoy: quien enseña» junto al karateka que asiente. | «Hoy: quien enseña» | «Ese es el sentido original. Hoy, es quien enseña.» (7,9) | Pose `asentir`. Mantener 先生 visible, pequeño, arriba. |
| 6 | 10,5–13,0 | Dos siluetas planas (#1A1A1A) con rótulos «médico» y «profesor» aparecen junto al karateka. | «Médicos y profesores» | «Y también se lo dicen a médicos y profesores.» (10,6) | Siluetas genéricas 2D, sin rostro; bata y pizarra como iconos 2D. `sensei-indica` hacia ellos. |
| 7 | 13,0–15,5 | Aparece 先輩; el 先 se ilumina en rojo y se enlaza con el 先 de 先生 con un trazo. | «Sempai: llegó antes» | «Sempai lleva el mismo "antes": el que llegó primero.» (13,1) | Rótulo ≥72 px, rōmaji con traducción en el mismo rótulo. Trazo rojo 2D. |
| 8 | 15,5–18,0 | Fila lateral: karateka de cinturón verde delante y otro blanco detrás, que mira hacia delante; 後輩 aparece sobre el segundo. | «Kōhai: llegó después» | «Su pareja es kōhai: el que llegó después.» (15,6) | `crearFila` o dos `Karateka3D` en `pies-juntos`; cintas de color distinto. 後輩 en tinta. |
| 9 | 18,0–20,0 | Un tercer karateka (cinturón naranja) se mete al final de la fila: el de blanco pasa a tener a alguien detrás. | «Depende de quién entró» | «Y es relativo: depende de quién entró antes.» (18,1) | Entrada con paso corto, `kamae` → `pies-juntos`. Flecha roja 2D del recién llegado al anterior. |
| 10 | 20,0–22,5 | Plano abierto de la fila de cuatro; una línea 2D conecta cada uno con el siguiente, formando una cadena. Todos hacen `rei` en ola. | «Sempai de uno, kōhai de otro» | «Todos somos sempai de alguien… y kōhai de otro.» (20,1) | `mezclar(P['pies-juntos'], P.rei, f)` en ola (`crearFila`). Cadena como metáfora, no como dato. |
| 11 | 22,5–25,0 | Plano medio del karateka de frente, sonriendo, con la pregunta sobre el tatami. | «¿Quién fue tu primer sempai?» | «¿Quién fue tu primer sempai?» (22,6) | Pose `asentir` o `neutra`, sonrisa 0,6. Mantener 2 s legible. Logo según `editor.md`. |

## Cierre y llamada a comentar
Cierre: «¿Quién fue tu primer sempai?» (plano 11). El copy invita a contar quién les enseñó o recibió primero en el dōjō, sin citar el de Jorge.

## Necesidades de sonido
- Voz: 66 palabras. Pronunciar «sen-sei», «sem-pai» y «kō-hai»; «literalmente» marcado en el plano 2.
- SFX: trazo de pincel al escribir cada kanji, tic al separarse/unirse, roce de tela en el saludo. Sin risas grabadas.
- Música: muy suave; bajar al hablar la voz.

## Poses 3D
- Existentes: `sensei-indica`, `asentir`, `neutra`, `pies-juntos`, `rei`, `kamae` (según el encargo del Sensei; no he podido listar `animacion/3d/poses/`, el animador debe confirmar los dos primeros, no figuran en el README).
- Nuevas (lista cerrada): ninguna.

## Datos usados (todos deben estar en el dosier)
| Dato en el reel | Dónde está en `dosier.md` |
| --- | --- |
| 先 = antes, 生 = nacer; 先生 = «nacido antes» (en origen) | «Qué puede salir en pantalla» (SÍ); «Datos verificados» |
| Es el sentido original; hoy = quien enseña | «Datos verificados» (Daijisen, alta) |
| También se usa con médicos y profesores | «Qué puede salir en pantalla» (SÍ) |
| Sempai (先輩) comparte el 先; kōhai (後輩) es el opuesto | «Datos verificados» (Kotobank 先輩, alta) |
| Sempai/kōhai es relativo | «Qué puede salir en pantalla» (SÍ) |
| «Cadena»: metáfora | «Lo que NO se puede afirmar» (remate poético, sin atribuir a tradición) |

## Pendiente para el Sensei
- Confirmar que `sensei-indica` y `asentir` existen en `animacion/3d/poses/` (no pude listarla).
- Jorge no ha contestado sobre cómo se dice en su dōjō (sensei/sempai/shihan): no aparece; shihan queda fuera.
- El plano 6 usa siluetas genéricas de médico y profesor (iconos 2D): confirmar con el Animador que no requiere pose nueva.
- La tarjeta del plano 5 ya matiza el sentido original; el copy de Marketing debe mantener «literalmente / en origen».
