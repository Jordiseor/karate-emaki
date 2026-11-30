# Storyboard: Tatami helado: el baile del descalzo
Duración total: 10 s (bucle) · Pilar: Anécdotas y humor del dōjō · Formato: 1080×1920 · 3D · 6 planos

- Id: 2026-11-30-tatami-helado · Guionista · 2026-11-30 · Publicación prevista sáb 5 dic 19:30 (PAUSA: nada se programa sin que Jorge lo diga).
- Idea única: el frío del tatami en diciembre hace bailar al descalzo; el remate serio y verificable es que se entra descalzo para que la calle se quede fuera.
- Fuera: beneficios médicos, «agarre», «el pie siente el suelo» (solo opinión, no sale), cifras de temperatura, Funakoshi/JKA/WKF, calentamiento, kanji y términos japoneses (solo «tatami», sin traducción necesaria).
- Voz: cálida, de sempai que ya lo ha sufrido. **18 palabras**: 6 (0,0 s) + 8 (6,4 s) + 4 (8,5 s). Los planos 3 y 4 van sin voz: solo SFX (ritmo cómico).
- Texto en pantalla: una tarjeta cada vez, ≤7 palabras, ≥72 px (nunca <48 px), tinta #1A1A1A sobre papel #F4EFE6, zona segura. Rojo #C8102E solo en la tarjeta de dato clave del plano 5 (palabra «fuera»).
- Personaje: un karateka con cinturón **blanco** (solo contexto), el mismo en todos los planos. Dōjō cálido con `suelo: 'tatami'`, misma luz.
- Escarcha y termómetro: gag visual de licencia cómica, sin cifras ni escala. Escarcha azul pálida solo en las plantas de los pies (pedida en el encargo; ver duda). Termómetro 2D de diseño propio, en tinta.

## Gancho (0,0–3,0 s)
Fotograma 0, sin presentación: pie descalzo a punto de pisar el tatami, con escarcha en la planta. Voz y texto a 0,0 s: «Diciembre. El tatami. Tú, sin calcetines.» El pie toca el suelo y el karateka pone cara de congelado antes del segundo 2.

## Plano a plano

| # | Tiempo | Lo que se ve (3D + 2D) | Texto en pantalla | Locución | Nota para el animador |
| --- | --- | --- | --- | --- | --- |
| 1 | 0,0–1,5 s | 3D: primer plano bajo de los pies descalzos en el umbral del dōjō, un pie en el aire sobre el tatami, escarcha azul pálida en las plantas. Baja el pie y toca: tatami en `suelo: 'tatami'`. 2D: vaho y 3 rayitas de tinta de «brrr». | «Diciembre.» | «Diciembre. El tatami.» (0,0 s) | Cámara baja `mirar` casi a ras de suelo, fov 30. Pie en el aire: `pie-en-el-aire` (NUEVA, ver lista) y, al apoyar, `neutra`. La tarjeta ya visible en t = 0 (`t0 < 0`). |
| 2 | 1,5–3,0 s | 3D: corte a plano medio frontal. Karateka en el umbral con `encoge-hombros`, ojos muy abiertos (`ojos`), cejas alzadas, sonrisa 0; temblor leve. 2D: aparece el termómetro (tinta, sin cifras) a un lado con el mercurio empezando a bajar. | «Tú, sin calcetines.» | «Tú, sin calcetines.» (1,5 s) | Cámara frontal `orbita` distancia 7, fov 26, centro [0, 1, 0]. `encoge-hombros` (existe, 2026-11-18). Cara con `k.cara({ ojos: 1, cejas: 1 })`. |
| 3 | 3,0–5,0 s | 3D: saltitos alternando pies sobre el tatami, avanzando un poco; un pie siempre en el aire. 2D: escarcha creciendo en las plantas, termómetro bajando, «brrr» en tinta. Sin impacto ni caída. | «Brrr.» | (sin voz) | Alternar `pie-en-el-aire` y su `espejo(...)` cada 0,25 s con `mezclar`; apoyo con `ancla`. Cámara de 3/4 `azimut 25`, distancia 7, fov 26. SFX en cada apoyo. |
| 4 | 5,0–6,4 s | 3D: mismo plano que 3 pero ahora camina de **puntillas** hacia el fondo del tatami, brazos algo abiertos para el equilibrio, cara de concentración y alivio a medias. 2D: termómetro casi abajo. | «De puntillas.» | (sin voz) | `puntillas` (NUEVA). Cámara lateral, perfil, `rumbo 90`, la figura cruza la pantalla despacio. Pasos cortos y cómicos, sin riesgo de caída. |
| 5 | 6,4–8,4 s | 3D: plano medio frontal; el karateka llega a su sitio y se pone en `yoi`, cara tranquila y sonrisa leve. Al fondo, en el umbral, un par de zapatos. 2D: la tarjeta de dato, con «fuera» en rojo. | «Descalzo: la calle se queda [r]fuera[/r].» (5 palabras) | «Se entra descalzo: la calle se queda fuera.» (6,4 s) | `yoi` (existe). Zapatos simples (dos volúmenes de diseño propio) cerca de la puerta. Tarjeta legible ≥1,5 s. Sin decir que sea norma en todos los dōjō ni dar origen histórico. |
| 6 | 8,4–10,0 s | 3D: el karateka, aún sonriendo, vuelve caminando al umbral y se coloca exactamente como en el fotograma 0 (pie en el aire sobre el tatami). 2D: la tarjeta de pregunta; el termómetro vuelve a subir al estado inicial. | «¿Cuál es tu truco contra el frío?» (7 palabras) | «¿Cuál es tu truco?» (8,5 s) | **Bucle:** el último fotograma = el 0 (misma cámara, pose `pie-en-el-aire`, escarcha). La pregunta se funde fuera en los últimos 0,2 s; el Editor la mantiene hasta 9,8 s. |

## Bucle
El fotograma final repite el encuadre del plano 1 (pie a punto de pisar, escarcha). La pregunta se retira justo antes del corte para que el reinicio sea limpio y el gancho vuelva a entrar a 0,0 s.

## Cierre y llamada a comentar
Cierre: «¿Cuál es tu truco contra el frío?» (plano 6). El copy puede repetir la pregunta y animar a contar cómo se calienta cada uno los pies en el dōjō (humor, sin consejos médicos).

## Necesidades de sonido
- Voz: 18 palabras, ritmo hablado, cálido. Dos bloques de voz y silencio en los planos 3-4.
- SFX: «brrr» cómico (plano 2), pasos sobre tatami en seco, pasitos rápidos (plano 3), pasitos suaves (plano 4), pequeño «tilín» al llegar a yoi (plano 5). Sin risas grabadas. Música muy suave o ninguna; el bucle no debe tener cola de música.

## Datos usados (todos deben estar en el dosier)

| Dato en el reel | Dónde está en `dosier.md` |
| --- | --- |
| En el dōjō se entra descalzo y la suciedad de la calle se queda fuera (plano 5) | «Datos verificados»: Wikipedia «Dojo» (sin zapatos; limpieza y respeto), Shuriway «Shoes» (suelo «puro»), Budo Journeyman («la suciedad de fuera se queda fuera»); «Ángulo recomendado» (tarjeta «El dōjō es sagrado: la calle se queda fuera») |
| Tatami = esterilla japonesa (solo se nombra; sin traducción ni medidas en pantalla) | «Datos verificados»: Britannica «tatami» |
| Tatami «helado», saltitos, puntillas, escarcha, termómetro | Licencia cómica; dosier «Lo que NO se puede afirmar» (no se afirma dato térmico, ni que todos los dōjō usen tatami) |
| Pregunta final | Interacción, no es dato |

No sale: «agarre», «el pie siente el suelo», beneficios médicos, términos japoneses, calentamiento.

## Poses y assets en `animacion/3d/`
Existentes: `neutra`, `encoge-hombros`, `yoi`, `espejo`, `mezclar`, caras con `ojos`/`cejas`. `suelo: 'tatami'` ya existe en `crearEscenario`.
**Poses nuevas pedidas al Modelador 3D (lista cerrada, 2):**
1. `pie-en-el-aire`: de pie, una rodilla subida ~40°, el otro pie plano, hombros encogidos, brazos pegados al pecho (el espejo cubre el otro pie).
2. `puntillas`: ambos talones levantados, piernas estiradas, brazos algo abiertos para el equilibrio.
Assets 2D/3D no pose (los hace el Animador, no el Modelador): termómetro 2D, escarcha en las plantas, «brrr», zapatos en la puerta.

## Pendiente para el Sensei
- Ningún dato nuevo necesario.
- Duda: el encargo pide escarcha «azul»; la marca no define azul. La dejo pálida y solo en las plantas; si Jorge prefiere cumplir la paleta, hacerla en tinta/blanco.
- Duda: el texto final del encargo («el pie siente el suelo») se ha sustituido por el del dosier («la calle se queda fuera»), porque lo otro es opinión sin estudios.
