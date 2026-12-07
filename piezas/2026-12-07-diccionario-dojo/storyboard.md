# Storyboard: Diccionario del dōjō: lo que dice el sensei y lo que oyes
Duración total: 21 s · Pilar: Anécdotas y humor del dōjō · Formato: 1080×1920 · 3D · 11 planos

- Id: 2026-12-07-diccionario-dojo · Guionista · 2026-12-07 · Hueco sáb 26 dic 19:30.
- Idea única: cuatro órdenes del dōjō, cada una con su traducción y con lo que oye quien empieza. El cinturón blanco es el protagonista y acaba acertando.
- Estructura: gancho 0-2 s; pares «sensei / tú» (traducción en rojo, luego el gag) 2-14,5 s; remate con rei 14,5-17,5 s; cierre 17,5-21 s. Cambio de plano cada 1,5-3 s.
- Personajes: sensei con cinturón negro (`k.cinturon('negro')`) y alumno con cinturón blanco. Sensei a la izquierda del encuadre, alumno a la derecha; fondo de dōjō; fila de 3-4 compañeros de fondo en los planos 4 y 6 (`crearFila`).
- Texto: una tarjeta cada vez, ≤5 palabras, ≥72 px (nunca <48). Tinta #1A1A1A sobre papel #F4EFE6. Rojo #C8102E solo en el rōmaji de la orden. Sin kanji en pantalla.
- Estructura de tarjetas: en planos «sensei» sale la orden en rojo con su traducción; en planos «tú» sale lo que oye el cinturón blanco, en tinta, entre signos.
- Humor: de situación, el que se ríe es quien reconoce el momento. Nadie se burla del karate, del sensei ni del alumno: el compañero y el sensei sonríen, nadie regaña.
- Voz: sempai cálido con guiño. 47 palabras en 21 s.

## Gancho
Segundo 0, sin presentación: plano frontal, sensei de negro a la izquierda, cinturón blanco a la derecha, ya en pantalla en t = 0. Tarjeta visible en t = 0 y voz a 0,0 s: «Lo que dice el sensei. Lo que oyes tú.»

## Escenas
| # | Tiempo | Lo que se ve (animación) | Texto en pantalla | Locución | Nota para el animador |
| --- | --- | --- | --- | --- | --- |
| 1 | 0,0-2,0 | 3D frontal: sensei (negro) a la izquierda con `sensei-indica` (brazo extendido), alumno blanco a la derecha en `neutra`, mirada atenta. Corte de bocadillo. | «Sensei dice… tú oyes…» (4) | «Lo que dice el sensei. Lo que oyes tú.» (0,0 s) | Tarjeta ya visible en t = 0. Cámara fija, pequeño parpadeo del alumno. |
| 2 | 2,0-3,5 | Plano medio del sensei en `yoi`, firme, tranquilo; el bocadillo suelta la orden. | «[r]Yoi[/r] = preparados» (2) | «Yoi: preparados.» (2,0 s) | `overlay.tarjeta`, rōmaji en rojo. Sensei con cara serena, sin ceño. |
| 3 | 3,5-5,0 | Plano del alumno: gira la cabeza a un lado y a otro, señala con el pulgar a sí mismo; `encoge-hombros`. | «Tú: ¿yo?» (2) | «Y tú oyes: ¿yo?» (3,5 s) | `mezclar(P.neutra, P['encoge-hombros'], f)` con `easeBack`. Cara `cejas: 0.5, sonrisa: 0.15, torcida: 0.4`. |
| 4 | 5,0-6,5 | Plano abierto: fila de compañeros de fondo arrancan ya en `kamae`; sensei de lado, mano al frente. | «[r]Hajime[/r] = empezad» (2) | «Hajime: empezad.» (5,0 s) | Dosier: «empezad» es la traducción más segura. Compañeros en `kamae`, sin golpes. |
| 5 | 6,5-8,0 | Plano del alumno en `yoi`, inmóvil mientras los de fondo se mueven a su alrededor; mira a ambos lados. | «Tú: ¿empiezo… yo?» (3) | «Tú: ¿empiezo yo? ¿Ya?» (6,5 s) | Tiempo de espera cómico, sin parar el plano. Los compañeros desenfocados al fondo. |
| 6 | 8,0-9,5 | Sensei corta con la mano abierta; los de la fila quedan parados en `yoi`. | «[r]Yame[/r] = parad» (2) | «Yame: parad.» (8,0 s) | Solo traducción «parad»; no mostrar «volver a yoi» (depende del dōjō, ver dosier). |
| 7 | 9,5-11,0 | Alumno blanco se frena en seco con `tropiezo-atras` (solo hasta el medio del tropiezo, sin caída); el resto, quieto. | «Tú: ¡un último!» (3) | «Tú: un último, ¿no?» (9,5 s) | `mezclar(P.yoi, P['tropiezo-atras'], f)` con `f ≤ 0,5`, sin `inclinar` extra. Sonrisa, sin golpe ni caída. |
| 8 | 11,0-12,5 | Sensei en `yoi`, de lado, mano abierta hacia un costado. Bocadillo con la orden. | «[r]Mawatte[/r] = girad» (2) | «Mawatte: girad.» (11,0 s) | Rōmaji en rojo. Mismo plano que 2 para que se lea como serie. |
| 9 | 12,5-14,5 | Fila de compañeros gira con `kata-giro` (rumbo 90°); el alumno blanco gira hacia el otro lado (rumbo −90°) y queda de cara a la pared del dōjō, y mira a cámara por encima del hombro. | «Tú: ¿hacia dónde?» (3) | «Tú: ¿hacia dónde?» (12,5 s) | `mezclar(P.kamae, P['kata-giro'], f)`; el alumno usa `espejo`. Gag: el giro contrario, sin caída. Cara `deReojo`. |
| 10 | 14,5-17,5 | Sensei en `rei` y alumno blanco a su lado en `rei`, los dos a la vez y bien. El sensei sonríe. | «[r]Rei[/r] = saludo. ¡Bien!» (3) | «Y rei: saludo. Esta vez, bien.» (14,5 s) | `mezclar(P['pies-juntos'], P.rei, f)`. Pausa de medio segundo con los dos inclinados. Sin osu (fuera de alcance, pieza del 9 dic). |
| 11 | 17,5-21,0 | Alumno y sensei de frente, sonrisa; cada uno con el bocadillo vacío. Tarjeta de cierre sobre papel. | «Cada dōjō lo dice distinto» (4) | «Cada dōjō lo dice un poco distinto. ¿Qué te pasó a ti?» (17,5 s) | Tarjeta del dosier para proteger de la variación. La pregunta va en la voz y en el copy, no en pantalla. |

## Cierre y llamada a comentar
Cierre: «Cada dōjō lo dice distinto» (plano 11). Copy sugerido (para Marketing): «¿Qué orden te sonó distinta tu primer día?» y etiquetar a quien aún se gira al revés. Sin cifras.

## Necesidades de sonido
- Voz: 47 palabras, sempai que sonríe, ritmo vivo. Bloques en 0,0 · 2,0 · 3,5 · 5,0 · 6,5 · 8,0 · 9,5 · 11,0 · 12,5 · 14,5 · 17,5 s. Texto en `locucion.txt`.
- SFX: «ta» de tela al inclinarse (10), pasos de fila (4, 9), «ding» suave al salir cada bocadillo (2, 4, 6, 8, 10), pisada de freno (7), «mmm» de duda breve (3, 5). Sin risas grabadas.
- Pronunciación (Sonido): yoi = «yoi», hajime = «ha-yi-me», yame = «ya-me», mawatte = «ma-ua-tte», rei = «rei».

## Datos usados (todos deben estar en el dosier)

| Dato en el reel | Dónde está en `dosier.md` |
| --- | --- |
| Yoi = «preparados» (planos 2-3), sin «atención» | «Datos verificados» (Wadokai, Stanford, UNC) y «Seguras para pantalla» nº 4 |
| Hajime = «empezad» (planos 4-5) | «Seguras para pantalla» nº 1 (4 fuentes y glosario olímpico) |
| Yame = «parad» (planos 6-7), sin «volver a yoi» | «Seguras para pantalla» nº 2; «Lo que NO se puede afirmar» |
| Mawatte = «girad» (planos 8-9) | «Seguras para pantalla» nº 3 |
| Rei = «saludo» (plano 10) | «Datos verificados» y «Seguras para pantalla» nº 5 |
| «Cada dōjō lo dice distinto» (plano 11) | «Ángulo recomendado»; variación entre fuentes |
| Lo que oye el alumno («¿yo?», «¿empiezo yo?», «¿hacia dónde?», «un último») | Gag, no dato |
| Fuera: kiotsuke, naore, mokusō, osu, kanji, secuencia exacta de un dōjō, uso en kata o kumite | Dosier: «Lo que NO se puede afirmar» |

## Poses y assets en `animacion/3d/`
Existentes (no se tocan): `yoi`, `neutra`, `kamae`, `pies-juntos`, `rei`, `sensei-indica`, `encoge-hombros`, `kata-giro`, `tropiezo-atras`, `espejo()` y `mezclar()`. Cinturones blanco y negro (`k.cinturon`). `crearFila` para compañeros de fondo. Caras `CARAS.deReojo`. Overlay 2D: tarjetas y bocadillos con `overlay.tarjeta`.
**Nuevos (lista cerrada, 0):** ninguno. Si el Animador no consigue la mano abierta del sensei en 4, 6 y 8, `sensei-indica` basta.
Assets 2D del Animador: bocadillo de cómic (papel, borde tinta), rojo solo en el rōmaji.

## Pendiente para el Sensei
- Ningún dato nuevo necesario.
- Dudas: (1) confirmar con Jorge el gag «¿yo?» en el plano 3; (2) `sensei-indica` apunta al suelo, no es una mano abierta al frente; si queda raro, pedir al Modelador una pose `sensei-ordena` (opcional, NUEVA); (3) la secuencia yoi, hajime, yame, mawatte es de humor, no la de un dōjō concreto: el cierre del plano 11 lo advierte; (4) 21 s: dentro del rango 20-25 s, hueco del 26 dic.
