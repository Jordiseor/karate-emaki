# Storyboard: Kokutsu-dachi: el peso atrás y la rodilla que se cierra
Duración total: 25 s · Pilar: Técnica · Formato: 1080×1920 · 3D + 2D · 9 planos

- Id: 2026-12-07-kokutsu-dachi · Guionista · 2026-12-08. Publicación prevista: mié 30 dic 19:30.
- Idea única: en kokutsu-dachi (posición trasera) va más peso atrás; el fallo típico es dejar que la rodilla trasera se cierre hacia dentro.
- Gancho del dosier (no el de la ficha: el «torso inclinado hacia delante» no tiene fuente y el «fallo de la rodilla delantera» tampoco).
- Voz de sempai, cálida y tranquila, español de España. **60 palabras**, ~2,4 palabras/s. Arranca a 0,0 s (fotograma 0 ya con la pregunta y la figura en pose).
- Texto en pantalla: una tarjeta a la vez, ≤6 palabras, ≥48 px (titulares 84 px). Tinta #1A1A1A sobre papel #F4EFE6. Rojo #C8102E solo en flechas, el cruce del error y la barra de peso.
- Personaje: un único karateka, cinturón verde (contexto, sin significado), mismo en todos los planos. Dōjō cálido, misma luz.
- Cambio de plano cada 2,5–3,5 s, con movimiento de cámara o de pose dentro de cada plano.
- Reparto del peso: SIEMPRE «suele enseñarse», «una guía». Nunca como dato medido ni como norma JKA. Se evita mostrar un número fijo único: la barra se asienta en torno a 70/30 y la tarjeta dice «guía».
- Fuera: 75/25 o 80 %, grados de rodilla, ángulo del pie delantero, «torso hacia delante», comparaciones con otros estilos, «protege de un barrido».

## Gancho (0,0–2,5 s)
Fotograma 0 sin presentación: karateka de perfil ya en kokutsu-dachi, con una barra de peso 2D bajo los pies que oscila. Texto y voz a 0,0 s: «¿Cuánto peso llevas atrás en kokutsu-dachi?»

## Plano a plano

| # | Tiempo | Lo que se ve (3D + 2D) | Texto en pantalla | Locución | Nota para el animador |
| --- | --- | --- | --- | --- | --- |
| 1 | 0,0–2,5 s | Perfil (mira a la derecha), cuerpo entero. Pose ya hecha; debajo, barra horizontal de dos tramos (delante/atrás) que oscila de un lado a otro. Cara de duda, ceja alzada. Etiqueta breve «kokutsu-dachi: posición trasera» solo esta vez. | «¿Cuánto peso va atrás?» (4) | «¿Cuánto peso llevas atrás en kokutsu-dachi?» (0,0 s) | Pose **NUEVA** `kokutsu-dachi`. `k.colocar(0,0,90)`, cámara perfil del README. Barra 2D con `overlay`; marcador rojo oscilando. Empieza ya oscilando en t=0. |
| 2 | 2,5–5,5 s | Misma vista; la barra se asienta con la mayor parte atrás (≈ 70/30) y el CdM (`d`) se marca sobre la pierna trasera. | «Suele enseñarse 70/30» (4) | «En Shotokan suele enseñarse unos setenta por ciento atrás.» (2,5 s) | Misma pose. Cámara se acerca un poco a las piernas (`distancia` 7,2 → 5,5). Barra con `U.easeOut` y un pequeño rebote. El «70/30» solo en la tarjeta, no en la barra. |
| 3 | 5,5–8,0 s | La barra tiembla un instante entre ~65 y ~80 y se queda en gris; sello 2D «guía». Cara tranquila, asiente. | «Una guía, no una medida» (5) | «Pero es una guía, no una medida.» (5,5 s) | Mismo plano. La oscilación enseña que las fuentes varían (dosier: 66–80 %) sin dar esas cifras. Tinta/gris, sin rojo. |
| 4 | 8,0–10,5 s | Cenital (elevación ≈ 85°). Dos pies como siluetas: el delantero al frente, el trasero perpendicular, formando una «L». Arco rojo de 90° en el pie trasero. | «Pie trasero a 90°» (4) | «Pie de atrás a noventa grados.» (8,0 s) | Cámara sube desde el perfil con `esc.orbita` animando `elevacion`. Pose `kokutsu-dachi`. Arco con `d.arco` (el 90° es del pie, dato del dosier). |
| 5 | 10,5–13,0 s | Frontal 3/4, plano medio de piernas. Línea vertical discontinua desde la rodilla trasera hasta el suelo, que cae sobre los dedos del pie; marca roja en el suelo. | «Rodilla sobre los dedos» (4) | «Rodilla sobre los dedos del pie.» (10,5 s) | Pose `kokutsu-dachi`, `k.colocar(0,0,35)`. `d.linea(k.punto('rodillaX'), suelo, {discontinua:true})` (rodilla trasera). Cámara `orbita({centro:[0,0.6,0], distancia:5, fov:26})`. |
| 6 | 13,0–16,0 s | Misma toma. La rodilla trasera cae hacia dentro: la flecha de la rodilla se cruza con la del pie; aspa roja y cuadro «No alineado». Fantasma gris de la rodilla correcta. | «Error: rodilla trasera cerrada» (4) | «El fallo típico: la rodilla de atrás se cierra.» (13,0 s) | Mezcla `kokutsu-dachi` → **NUEVA** `kokutsu-dachi-rodilla-cerrada` (f 0→1 en 1 s). Después vuelve a la correcta en los últimos 0,8 s, sin abrir la rodilla de más. |
| 7 | 16,0–18,5 s | Perfil. Línea vertical por la espalda (tinta); el tronco recto. Un fantasma gris se echa hacia atrás y una flecha roja lo tacha. | «Tronco recto, sin echarte atrás» (5) | «Tronco recto, sin echarte atrás.» (16,0 s) | `kokutsu-dachi`; el fantasma con `k.inclinar(-8)` en gris `#8A847A` (o suprimirlo si no queda limpio). Sin pose nueva. |
| 8 | 18,5–22,0 s | Frontal, plano medio. El karateka sube un poco y se lleva la mano a la rodilla trasera con cara de atención; gesto de «con calma» con la palma. Etiqueta 2D de seguridad. | «Si te molesta, no fuerces» (5) · «Consulta a tu profesor» (4) | «Si te molesta, no fuerces: sube un poco.» (18,5 s) | Aviso de seguridad suave (obligatorio). Subida con `mezclar(kokutsu-dachi, neutra, 0.3)` + `brazoD` a la rodilla; sin afirmar que cause lesiones ni mostrar rodilla forzada. Tarjeta ≥2 s. |
| 9 | 22,0–25,0 s | Perfil, karateka en `kokutsu-dachi` estable, sonriendo a cámara. Barra de peso mínima de fondo, asentada. Cuadro final con la pregunta; visto rojo discreto. | «¿Cuánto peso pones tú?» (5) | «¿Cuánto peso pones tú?» (22,0 s) | Cámara casi estática, leve `respirar`. Mantener 2 s legible. El último fotograma puede repetir el plano 1 (bucle). |

## Cierre y llamada a comentar
Pregunta final (plano 9): «¿Cuánto peso pones tú?». El copy (Marketing) invita a contar qué reparto les enseñaron en su dōjō. Prueba casera segura (solo en el copy): comprobar que la rodilla trasera queda sobre el pie, sin forzar.

## Necesidades de sonido
- Voz: 60 palabras. Pronunciar «kokutsu-dachi» (ko-kut-su da-chi).
- SFX: «tap» suave al plano 1, «tic» de barra al asentarse (plano 2), «whoosh» corto de cámara (plano 4), «ding» al volver a alineado (plano 6), «clic» de visto (plano 9). Sin risas. Música muy suave o ninguna.

## Poses (lista cerrada)
Existentes usadas: `neutra` (mezcla de entrada y de subida del plano 8). Resto del reel con las nuevas.
**NUEVAS, a pedir al Modelador 3D en una tanda** (kokutsu-dachi no existe):
1. `kokutsu-dachi` (hidari: pie izquierdo delante): pie trasero (derecho) a 90° respecto al delantero, plano en el suelo; pie delantero al frente; peso mayoritario atrás (pierna trasera muy flexionada, rodilla trasera sobre los dedos del pie y algo abierta hacia fuera; pierna delantera ligeramente flexionada, rodilla algo rodada hacia fuera); cadera a 3/4 (~45°, no de perfil total) y baja pero sin exagerar; tronco vertical; puños en hikite. Pies en línea, separación aprox. dos anchos de hombros (Martial Way, media-baja: orientativo).
2. `kokutsu-dachi-rodilla-cerrada`: mismas piernas, tronco y pies que la anterior, pero la rodilla TRASERA colapsa hacia dentro (ya no sigue la dirección del pie). Debe poder mezclarse con la anterior con `mezclar`.

## Datos usados (todos deben estar en el dosier)
- «En Shotokan suele enseñarse 70/30» (Bertel; Club UV 70–80 %; Martial Way 66 %), como guía, no como norma ni medida.
- Pie trasero a 90°, delantero al frente (Bertel, Martial Way).
- Rodilla trasera sobre los dedos / en la dirección del pie (Martial Way, Shotokan Fitness).
- Error: rodilla trasera colapsada hacia dentro (Martial Way, Shotokan Fitness); echarse atrás (Martial Way).
- Cadera a 3/4 o ~45° (Shotokan Fitness, Martial Way, Club UV); espalda recta.
- Seguridad: bajar menos si molesta (criterio del dosier de no forzar; no se afirma lesión).
