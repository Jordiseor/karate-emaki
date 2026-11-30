# Storyboard: El minuto antes de que te llamen al examen
Duración total: 18 s · Pilar: Anécdotas y humor del dōjō · Formato: 1080×1920 · 3D · 7 planos · publicación prevista sáb 19 dic 19:30 (pausa de publicación: nada se programa sin que Jorge lo diga)

- Id: 2026-11-30-examen-minuto · Guionista · 2026-11-30.
- Idea única: la cabeza va a mil antes de que te llamen, pero al saludar el cuerpo se pone solo. Se ríe de la situación (el nervio), nunca del karate ni del examen.
- Personaje: un único karateka 3D, cinturón de color neutro (se elige uno que no sea negro; sin decir qué grado se examina), mismo en todos los planos. Dōjō cálido, misma luz.
- Texto: tarjetas ≤7 palabras, ≥72 px (burbujas ≥48 px), tinta #1A1A1A sobre papel #F4EFE6. Burbujas de pensamiento en rojo #C8102E (decisión del encargo y del dosier; el rojo queda para ellas y su explosión).
- Fuera: kata concreta, grado, federación, orden «llaman → rei → kata», cifras de aprobados, «Naore/Kiritsu», cuánto se espera, que se espere en seiza como norma.
- Voz: cálida, de sempai que ya pasó por ahí. **34 palabras**, arranca a 0,0 s. Silencio total entre 6,0 y 8,0 s y entre 10,5 y 13,0 s salvo el kiai.

## Gancho (0,0–3,0 s)
Fotograma 0, sin presentación: karateka sentado en seiza, mirada al frente, una gota de sudor 2D. Ya visible la tarjeta «Tu cabeza, un minuto antes del examen» y asoma la primera burbuja roja con «¿Cuál era el primer paso?». Voz y texto a 0,0 s.

## Plano a plano

| # | Tiempo | Lo que se ve (3D + 2D) | Texto en pantalla | Locución | Nota para el animador |
| --- | --- | --- | --- | --- | --- |
| 1 | 0,0–3,0 s | Plano medio frontal del karateka en seiza, quieto salvo parpadeo y respiración leve. Sobre su cabeza (2D) aparece la burbuja roja 1 con rebote. Gota de sudor. | «Tu cabeza, un minuto antes del examen» (7) · burbuja «¿Cuál era el primer paso?» (5) | «Tu cabeza, un minuto antes del examen.» (0,0 s) | Pose `seiza` de la biblioteca (`seiza3d.js`). Cámara frontal, `fov 26`. Tarjeta arriba; burbujas en el tercio medio, dentro de zona segura. Cara: ojos muy abiertos (`ojos`), cejas alzadas. |
| 2 | 3,0–6,0 s | Zoom suave a la cara (empuje 1,0 → 1,15). Entran dos burbujas más, una cada 1,2 s, y se apilan alrededor: «¿Y si me olvido del kiai?» y «Tengo sed». El karateka mira de reojo a una y a otra, traga saliva. Las tres burbujas tiemblan un poco. | Burbujas «¿Y si me olvido del kiai?» (6) · «Tengo sed» (2). La tarjeta del plano 1 sale. | «¿El primer paso? ¿El kiai? Y sed.» (3,0 s) | `seiza` con `cara` (mirada [x,y] alternando, `ojos`). Burbujas con tamaño distinto para el caos; sin solaparse con el texto de la cara. Gesto de tragar: cuello/cabeza bajan 1 cm y vuelven. |
| 3 | 6,0–8,0 s | Silencio de voz. Un «ding» suave fuera de cuadro y una tarjeta. Las burbujas se quedan quietas y encogidas. El karateka levanta la cabeza de golpe, se pone de pie con un pequeño vacilar (rodillas, un gesto de «ya voy»). | «Suena tu nombre.» (3) | Sin voz. | Sin nombre real ni palabra de protocolo: solo el «ding» (o murmullo ininteligible). Poses `seiza-alto` → `levantarse-vacilando` → `neutra` (están en la biblioteca, README). Pies apoyados al llegar de pie. |
| 4 | 8,0–10,5 s | Plano entero. De pie, junta los pies y hace el saludo: `pies-juntos` → `rei` y vuelve. A la vez, las burbujas se apagan **una a una** (se desinflan y se desvanecen, sin explosión fuerte). Etiqueta pequeña con el kanji. | «Rei (礼): el saludo» (4) | «Rei. Y el cuerpo arranca.» (8,2 s) | `mezclar(P['pies-juntos'], P.rei, f)` ida y vuelta, 1,2 s. Etiqueta ≥48 px, solo aquí. No decir «antes de la kata» como regla de examen. Última burbuja se apaga al volver a erguirse. |
| 5 | 10,5–13,0 s | Sin burbujas: nada en la cabeza. Cara serena. Movimientos fluidos y seguidos (la «kata sale sola») en el centro del dōjō; cámara orbita despacio, `azimut` 0 → 25. Una vez, `CARAS.kiai`. Detrás, en el suelo, un halo cálido suave. | Sin texto | Silencio total salvo el kiai (11,6 s) | `yoi` → `gyaku-zuki-hanmi` → `gyaku-zuki-kiai`, con `mezclar` y `ancla` de pie. Es una secuencia genérica de técnicas, **sin nombrar ni sugerir kata concreta**. Rojo solo en el rastro del puño si se pone. El silencio vale más que la música. |
| 6 | 13,0–15,5 s | Vuelve a `yoi`, mira al frente, y repite el rei de despedida, más corto. Respira. Las burbujas ya no están; en su lugar, una pequeña sonrisa. Tarjeta grande. | «Mil veces, para que el cuerpo sepa» (7) | «Mil veces, para que el cuerpo sepa.» (13,2 s) | `mezclar(P['pies-juntos'], P.rei, f)` más corta (0,9 s). El rei final cierra el círculo con el del plano 4. Sonrisa de alivio (`sonrisa 0.4`, `cejas 0.3`), sin exagerar. |
| 7 | 15,5–18,0 s | Primer plano de la figura sonriendo hacia cámara. Reaparece una burbuja pequeña **vacía** y un cursor que parpadea; de ella sale la pregunta. | «¿Qué piensas tú antes del examen?» (6) | «¿Qué te pasa a ti por la cabeza justo antes?» (15,7 s) | Mantener la tarjeta 2 s legible, sin cola de música. Cabeza ladeada, guiño leve (`guino`). El último fotograma enlaza con el 0 (seiza, burbuja vacía) para el bucle. |

## Bucle
El último fotograma deja la burbuja vacía con cursor sobre la figura; el Editor puede encadenar con la entrada del plano 1 (seiza, primera burbuja).

## Cierre y llamada a comentar
Cierre: remate «Mil veces, para que el cuerpo sepa» (plano 6) y pregunta «¿Qué piensas tú antes del examen?» (plano 7). El copy pide contar el pensamiento más absurdo que han tenido en ese minuto (la sed, el primer paso, el kiai).

## Necesidades de sonido
- Voz: 34 palabras, tono sempai amable. Pronunciar «kiai» (ki-ai) y «rei» (rei, como «ley»).
- SFX: pop suave en cada burbuja que sale, un «ding» (plano 3), desinflado suave al apagarse, kiai firme (plano 5, solo ese sonido), respiración leve. Sin risas grabadas. Música muy suave o ninguna; silencio total en el plano 5.

## Datos usados (todos deben estar en el dosier)

| Dato en el reel | Dónde está en `dosier.md` |
| --- | --- |
| Rei (礼) = el saludo, inclinar la cabeza en señal de respeto | «Datos verificados» (Kotobank, 礼; Columbia JKA) |
| Se saluda al empezar y al terminar la kata (rei antes y después), dicho como hecho general, no como protocolo de examen | «Datos verificados» (WKF Kata Competition Rules 2024, 5.3.1, 5.9.1; clase Shotokan/JKA) |
| Seiza = postura de rodillas sobre los talones | «Datos verificados» (gojuryu.net) |
| Burbujas («primer paso», «kiai», «sed»), que suene el nombre, la kata que «sale sola», «mil veces para que el cuerpo sepa» | Licencia de humor del encargo y del dosier («Lo que NO se puede afirmar»): no se presentan como regla, norma de examen ni dato demostrado |

Respetado: sin reglas de examen, kata, grado ni federación; sin cifras; sin «Naore/Kiritsu»; seiza de espera solo como gag, no como norma; sin burlas al karate.

## Faltan en animacion/3d/
1. Burbujas de pensamiento 2D rojas (aparecer, temblar, apagarse): crear en `overlay2d.js` o `seiza2d.js`.
2. Comprobar que existen `seiza`, `seiza-alto`, `levantarse-vacilando`, `rei`, `pies-juntos`, `yoi`, `gyaku-zuki-hanmi` y `gyaku-zuki-kiai` en `poses/`. Si falta `seiza` base, pedirla al Modelador 3D.
3. Opcional: gota de sudor y cursor (ya existen en `seiza2d.js` según README).

## Pendiente para el Sensei
- Ningún dato nuevo necesario.
- Cinturón de la figura: a elegir (no negro). El remate «Mil veces, para que el cuerpo sepa» condensa el texto del encargo (≤7 palabras).
