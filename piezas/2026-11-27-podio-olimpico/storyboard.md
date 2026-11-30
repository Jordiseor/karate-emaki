# Storyboard: Dos españoles en el podio olímpico
Duración total: 35 s · Pilar: Competición · Formato: 1080×1920 · 3D con siluetas · 9 planos · Publicación prevista: mié 9 dic 2026, 19:30

- Id: 2026-11-27-podio-olimpico · Guionista · 2026-11-30.
- Idea única: en Tokio (agosto de 2021) el karate debutó en los Juegos y España ganó oro (Sandra Sánchez) y plata (Damián Quintero) en kata; después, el karate no volvió. Cierra con «¿volverá?».
- Personas reales (Sánchez, Quintero, Shimizu, Kiyuna): SOLO siluetas sin rostro (`k.silueta('#1A1A1A')` + `k.verRostro(false)`), todas del mismo molde, sin rasgos ni parecido. Ninguna bandera lleva escudo. Nada de logos, aros, mascotas ni emblemas olímpicos o de Tokio 2020; el podio y las medallas son genéricos.
- Voz: sempai tranquilo, **73 palabras** (10+8+5+8+8+8+7+11+8), unos 2,1 palabras/s. Arranca a 0,0 s. Números en voz como se hablan.
- Texto en pantalla: una tarjeta a la vez, ≤7 palabras, ≥72 px (letra pequeña ≥48 px). Tinta #1A1A1A sobre papel #F4EFE6; rojo #C8102E solo en el dato clave (cifra ganadora, medalla de oro, «sin karate»).
- Fuera de pantalla (dudas del dosier): día de la final femenina, nombre de las katas, edades, «récord», Brisbane 2032 y causas de la exclusión.
- Ritmo: cambio de plano o de tarjeta cada 1,5–3 s dentro de cada plano (marcado con «a/b»).

## Gancho (0,0–4,0 s)
Fotograma 0, sin presentación: silueta negra sobre el escalón alto de un podio con los brazos arriba (`brazos-arriba`) y una medalla de oro 2D que gira sobre ella. Tarjeta y voz a 0,0 s. Es el plano 1.

## Plano a plano

| # | Tiempo | Lo que se ve (3D + 2D) | Texto en pantalla | Locución | Nota para el animador |
| --- | --- | --- | --- | --- | --- |
| 1 | 0,0–4,0 s | 3D: silueta en `brazos-arriba` sobre el escalón 1 del podio, destello cálido tras ella. 2D: medalla de oro girando, bandera de España estilizada (bandas rojo-amarillo-rojo, sin escudo) ondeando al lado. Empuje lento de cámara hacia ella. | «Primer oro olímpico del karate» (5 palabras) | «El primer oro olímpico del karate fue de una española.» (0,0 s) | Cámara frontal, `fov 26`, empuje 1,0→1,12. Entrada a 0,0 s sin fundido. Silueta sin rostro. Mezcla `neutra`→`brazos-arriba` en 0,0–0,6 s. Rojo solo en la medalla. |
| 2 | 4,0–8,0 s | 3D: a) silueta del edificio estilizado (tejado de pagoda genérico, sin parecido literal) con un cartel 2D sobre un fondo de cielo cálido. b) Corte al interior: tatami cuadrado vacío bajo focos suaves. | a) «Tokio, agosto de 2021» (4) · b) «Nippon Budokan» (2) | «Tokio, agosto de 2021. En el Nippon Budokan.» (4,0 s) | a) 4,0–5,8 s; b) 5,8–8,0 s con empuje suave. Sin logos ni aros. Escenario de `escenario.js` (suelo tatami, fondo degradado) más asset nuevo `fachada-budokan-silueta`. |
| 3 | 8,0–11,5 s | 2D+3D: ocho fichas con silueta de karateka entran en dos filas: dos con kata (silueta de `zenkutsu-dachi`) y seis con kumite (silueta de `kamae`). Se encienden de una en una. | a) «Su debut olímpico» (3) · b) «2 de kata, 6 de kumite» (5) · letra pequeña ≥48 px: «kata: formas · kumite: combate» | «Su debut olímpico: ocho pruebas.» (8,0 s) | a) 8,0–9,3 s; b) 9,3–11,5 s. La letra pequeña se explica la primera vez que salen las dos palabras. Fichas con rebote suave (`easeBack`). |
| 4 | 11,5–15,0 s | 3D: tatami de kata, dos siluetas en `zenkutsu-dachi` a cada lado, una con bandera de España estilizada y otra con la de Japón (disco rojo sobre blanco, estilizada). Se turnan: una hace el gesto de `gyaku-zuki-kiai`, luego la otra. | a) «Sandra Sánchez · España» (3) · b) «Kiyou Shimizu · Japón» (3) | «Sandra Sánchez ganó a la japonesa Kiyou Shimizu.» (11,5 s) | Cámara en 3/4 (rumbo 35–60), `fov 26`. Una silueta por vez; la otra en `yoi`. No se nombra la kata ni se imita una concreta: solo guardia y un gyaku-zuki genérico. a) 11,5–13,2 s; b) 13,2–15,0 s. |
| 5 | 15,0–19,0 s | 2D: marcador de diseño propio (sin tipografía ni formato de ninguna retransmisión): dos columnas con una barra que crece. A la izquierda 28,06 en rojo (ganadora), a la derecha 27,88 en tinta. Debajo, las dos banderas estilizadas. | a) «28,06 contra 27,88» (3) · b) «Oro para España» (3) | «Veintiocho cero seis a veintisiete ochenta y ocho.» (15,0 s) | Cifras ≥120 px, contador que sube de 0 a la cifra en 1,2 s. El rojo solo en 28,06. b) entra a 17,3 s con la medalla de oro cayendo. Dejar 1 s sin nada tras la cifra. |
| 6 | 19,0–23,5 s | 3D: dos siluetas en `yoi` frente a frente, una con bandera de Japón, otra con la de España; la de Japón hace `rei`. 2D: marcador de diseño propio con 28,72 y 27,66. | a) «Kata masculino: Quintero, plata» (4) · b) «Kiyuna 28,72 · Quintero 27,66» (4) | «En kata masculino, Damián Quintero logró la plata.» (19,0 s) | a) 19,0–21,0 s; b) 21,0–23,5 s. `mezclar(P['pies-juntos'], P.rei, f)` para el saludo. Medalla de plata 2D grisácea (#8A847A), no roja. Los apellidos solo en texto; la voz no repite a Kiyuna (ya sale en pantalla). |
| 7 | 23,5–27,0 s | 3D: podio completo, vista frontal. Silueta de España en el escalón 1 (`brazos-arriba`, oro) y otra de España en el escalón 2 (`neutra` mezclada con `brazos-arriba` a medias, plata). Banderas de España a ambos lados. Confeti 2D de papel (tinta y rojo). | «Oro y plata para España» (5) | «Oro y plata. Las dos, para España.» (23,5 s) | Cámara con giro suave de `azimut` 0→20. El escalón 3 queda vacío o con silueta en tinta clara, sin banderas ni nombres (no se citan los bronces). Sin la frase «récord» ni «único». |
| 8 | 27,0–31,5 s | 3D: el podio, con las luces bajando a oscuro. 2D: dos tarjetas-calendario de diseño propio que se tachan con una cruz roja. | a) «París 2024: sin karate» (4) · b) «Los Ángeles 2028: sin karate» (5) | «Después: sin karate en París 2024 ni en Los Ángeles 2028.» (27,0 s) | a) 27,0–29,2 s; b) 29,2–31,5 s. Tachón rojo solo en las cruces. No decir por qué ni insinuar un regreso. Sin logos de ciudades ni de comités. Luz baja gradual, no apagón brusco. |
| 9 | 31,5–35,0 s | 3D: silueta sola en `yoi` en el tatami, mirando a cámara; el podio queda detrás a oscuras. 2D: signo de interrogación grande de tinta con un pequeño trazo rojo bajo él. | «¿Volverá el karate a los Juegos?» (6) | «¿Volverá el karate a los Juegos? Cuéntamelo.» (31,5 s) | Mantener la pregunta legible 3 s, sin cola de música. Mezcla `yoi`→`rei` al final para un saludo breve. Cierre sin respuesta ni promesa. |

## Cierre y llamada a comentar
Pregunta: «¿Volverá el karate a los Juegos?» (plano 9). El copy de Marketing la repite y pide opinión, sin afirmar que vaya a volver ni que no.

## Necesidades de sonido
- Voz: 73 palabras. Pronunciar «Nippon Budokan» (nipón budokán), «Shimizu» (shimizu), «Quintero», «Kiyuna» (en pantalla, sin voz). Cifras en letra, como en la locución.
- Música: pulso suave y cálido, con un acento ascendente en el plano 1 y el podio del plano 7; baja y desaparece en el plano 8. Sin música en la pregunta final. Pista libre de derechos de `audio/`.
- SFX: «shing» breve de medalla (plano 1), golpe suave de tatami en pasos (plano 4), contador de marcador (planos 5 y 6), campana corta de saludo (plano 6), confeti (plano 7), apagón suave de luz (plano 8). Sin himnos ni aplausos grabados identificables.

## Assets 3D/2D que faltan (lista cerrada, sin poses nuevas)
Poses: todas existentes (`brazos-arriba`, `neutra`, `yoi`, `rei`, `pies-juntos`, `zenkutsu-dachi`, `gyaku-zuki-kiai`, `kamae`). Se pide al Modelador: `podio-3-escalones`, `medalla-oro`, `medalla-plata`, `bandera-esp-estilizada`, `bandera-jpn-estilizada`, `fachada-budokan-silueta`, `marcador-2d`, `fichas-8-pruebas`. Si alguna se complica, pasar a 2D plana.

## Datos usados (todos deben estar en el dosier)

| Dato en el reel | Dónde está en `dosier.md` |
| --- | --- |
| Primer oro olímpico de la historia del karate fue de Sandra Sánchez (ESP) | «Datos verificados», fila «Sánchez, primera medallista de oro olímpica» (Olympedia, Reuters); «Ángulo recomendado» |
| Tokio, agosto de 2021 (sin día) | «Datos verificados», fila «Competición del 5 al 7 de agosto de 2021»; «Lo que NO se puede afirmar» (solo «agosto de 2021») |
| Nippon Budokan | «Datos verificados», fila «Sede: Nippon Budokan» |
| Debut olímpico; 8 pruebas, 2 de kata y 6 de kumite | «Datos verificados», primera fila |
| Final femenina: Sánchez ganó a Kiyou Shimizu (JPN), 28,06 a 27,88 | «Datos verificados», filas «Kata femenino» y «Final femenina: Sánchez 28,06 – Shimizu 27,88» |
| Quintero (ESP), plata en kata masculino; Kiyuna (JPN) oro, 28,72 a 27,66 | «Datos verificados», filas «Kata masculino» y «Final masculina» |
| Oro y plata para España | Las dos filas anteriores (sin la idea de récord) |
| Karate no estuvo en París 2024 ni en Los Ángeles 2028 | «Datos verificados», fila «Karate no estuvo en París 2024 ni en Los Ángeles 2028» (fiabilidad media; sin causas) |
| Pregunta «¿volverá?» | «Ángulo recomendado» (sin prometer nada) |
