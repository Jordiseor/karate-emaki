# Storyboard: Funakoshi murió seis meses antes del primer campeonato de la JKA
Duración total: 30 s · Pilar: Historia · Formato: 1080×1920 · 3D con siluetas + capa 2D · 12 planos

- Id: 2026-12-07-campeonato-1957 · Guionista · 2026-12-08. Hueco: lun 28 dic 19:30.
- Idea única: Funakoshi murió (26 abr 1957) casi seis meses antes del primer All Japan de la JKA (20 oct 1957, Tokio).
- Voz: sempai cálido, español de España, arranca a 0,0 s. 69 palabras, frases cortas. Texto en `locucion.txt`.
- Texto en pantalla: una tarjeta por plano, ≤6 palabras, ≥48 px (titulares, fechas y kanji ≥72 px). Tinta #1A1A1A sobre papel #F4EFE6. Rojo #C8102E solo en las fechas clave.
- Personas reales (Funakoshi, Nakayama): SOLO silueta plana #1A1A1A, sin rostro (`crearMaestro({ silueta: '#1A1A1A' })` para Funakoshi, de espaldas o lejos). Nunca decir «campeonato de Japón» a secas: siempre «de la JKA» / «All Japan».
- Tono neutro: sin intriga ni insinuar que esperaron a su muerte (dosier). Sin ganadores, sin marcador, sin reglas de puntuación, sin edad, sin ruptura Shōtōkai.
- Cambio de plano o de cámara cada 1,5–3,4 s.

## Gancho
Segundo 0, sin presentación: silueta del maestro de espaldas en el borde del tatami y la tarjeta «Murió 6 meses antes». Voz y texto a 0,0 s: «Funakoshi murió casi seis meses antes del primer campeonato de la JKA.» (la frase corta en dos planos). Dosier: 5 meses y 24 días, por eso «casi».

## Escenas
| # | Tiempo | Lo que se ve (3D + 2D) | Texto en pantalla | Locución | Nota para el animador |
| --- | --- | --- | --- | --- | --- |
| 1 | 0,0–2,4 | Tatami, silueta del maestro de espaldas en el borde, luz de atardecer; 2D: «1957» en rojo cae sobre el tatami. | «Murió 6 meses antes» | «Funakoshi murió casi seis meses antes» (0,0) | `maestro-manos-atras` (silueta, rumbo 180). Tarjeta visible en t = 0 (`t0 < 0`). `ambiente(esc,'atardecer')`. |
| 2 | 2,4–4,8 | Corte: el karateka (cinturón negro) de frente, mirando a cámara, en el tatami; detrás aparece un rótulo 2D vacío «¿?» que se llena con «JKA». | «Antes del primer campeonato JKA» | «del primer campeonato de la JKA.» (2,5) | Pose `neutra`, cámara frontal fov 26. Rótulo `H2` ≥72 px. |
| 3 | 4,8–6,8 | Línea de tiempo 2D (rollo) desde el borde: 1948 se ilumina; una casa-dōjō pequeña aparece sobre la marca. | «1948: nace la JKA» | «En 1948 nace la JKA.» (4,9) | `lineaTiempo` de `manovacia.js` o `rollo2d.js`; `crearMaqueta()` sin rótulo. 1948 en rojo. |
| 4 | 6,8–9,0 | La silueta del maestro aparece sobre la marca 1948, de espaldas; un cartel de papel «maestro supremo» brota a su lado. | «Funakoshi, maestro supremo» | «Funakoshi es su maestro supremo.» (6,9) | `crearMaestro({silueta:'#1A1A1A'})` con `maestro-manos-atras`; `crearCartel({tipo:'papel'})`, el maestro no lo toca. |
| 5 | 9,0–10,8 | El rollo avanza hasta abril de 1957; la silueta del maestro se atenúa y queda solo su contorno gris. | «Abril de 1957: muere» | «Abril de 1957: muere.» (9,1) | Fundido a `#8A847A`. `lineaTiempo` con 26 abr marcado solo como «Abril 1957». Sin ceremonia ni funeral. |
| 6 | 10,8–13,3 | El rollo salta a octubre de 1957: marca «20 oct» en rojo; la maqueta de un gimnasio (2D/3D simple) se levanta sobre la fecha. | «20 oct 1957: Tokio, All Japan» | «Veinte de octubre, Tokio: primer All Japan.» (10,9) | Edificio genérico (viga + tejado de `crearCasa().construir` o bloque simple), sin nombre real. Rótulo «Tokio» en tinta. |
| 7 | 13,3–15,0 | Plano abierto del gimnasio: filas de siluetas del público llenan las gradas, ola de saludo. | «Gimnasio lleno» | «Gimnasio lleno.» (13,4) | `crearFila` con `k.silueta('#1A1A1A')` por karateka, `pies-juntos` → `rei` en ola. Cámara alta, fov 34. |
| 8 | 15,0–18,0 | Dos mitades: izquierda, karateka haciendo kata (zenkutsu con gedan-barai); derecha, pareja de kumite en guardia. Cuatro iconos 2D se encienden. | «4 pruebas: kata y kumite» | «Cuatro pruebas: kata y kumite, solo hombres.» (15,1) | Kata: `yoi` → `zenkutsu-dachi`. Kumite: pareja de `kumite3d.js` en `kamae` (aka/ao), sin marcador ni árbitro con banderas. Iconos 2D: kata/kumite × individual/equipos. «Solo hombres» a voz, no como tarjeta. |
| 9 | 18,0–20,6 | Silueta genérica de Nakayama (de pie, de lado) junto a un rollo que pasa de «kata» y «kumite» a una casilla «competición». | «Nakayama adapta kata y kumite» | «Nakayama adaptó kata y kumite a la competición.» (18,1) | Silueta plana genérica 2D o `maestro` con `silueta`. NO pone «instructor jefe» (fue 1958). Sin rasgos. |
| 10 | 20,6–24,0 | Tarjeta de papel con «primero con reglas». Corte interior a 22,3: primer plano del karateka en `rei`. | «Según la JKA: el primero» | «La JKA lo llama el primero con reglas de competición.» (20,7) | Atribuir siempre a la JKA («según»): es autodescripción, no hecho independiente. `rei` con `mezclar(P['pies-juntos'], P.rei, f)`. |
| 11 | 24,0–27,0 | Plano medio del karateka de frente; dos caminos 2D en el suelo: uno al gimnasio, otro al dōjō. Sonrisa suave, sin tomar partido. | «¿Competir o seguir el Camino?» | «¿Competir o seguir el Camino?» (24,2) | Pose `neutra`, cejas 0,3. Dos flechas 2D en tinta (no rojas). «Camino» = dō, sin traducción extra (se explica en copy). |
| 12 | 27,0–30,0 | Karateka en `rei` sostenido; tarjeta y logo según `editor.md`. Sin voz; la música sube. | «Cuéntalo en comentarios» | (silencio) | Mantener 2,5 s legible. Logo según `editor.md`. |

## Cierre y llamada a comentar
Pregunta abierta sin tomar partido (marca: respeto a todas las escuelas; el dosier la deja como debate abierto): «¿Competir o seguir el Camino?» El copy invita a contar qué vive cada uno en su dōjō. No citar frases de Funakoshi sobre competir.

## Datos usados (todos deben estar en el dosier)
- Funakoshi murió el 26 abr 1957 (JKA p=5932); casi seis meses antes = 5 meses y 24 días (cálculo del dosier).
- Primer All Japan Karate Championship de la JKA: 20 oct 1957, Tokio, gimnasio lleno (JKA p=5932, p=5917).
- JKA fundada en nov 1948; Funakoshi «maestro supremo» (JKA p=5932).
- 4 divisiones masculinas: kata y kumite, individual y por equipos (JKA p=4180).
- Nakayama adaptó kata y kumite a la competición (JKA p=5917); no decir que fuera jefe en 1957.
- «Primero con reglas de competición»: autodescripción de la JKA (p=4180), siempre «según la JKA».

## Necesidades de sonido
- Voz: 69 palabras; «JKA» como letras (jota-ká-a), «kumite» y «kata» claros. Pausa breve antes de «Abril de 1957: muere.»
- SFX: golpe sordo de tatami al caer «1957», pincel al marcar fechas, murmullo suave de gimnasio en el plano 7. Sin risas grabadas.
- Música: suave y sobria, baja al hablar la voz; sube en el plano 12.

## Poses 3D
- Existentes: `neutra`, `rei`, `pies-juntos`, `yoi`, `zenkutsu-dachi`, `kamae`, `maestro-manos-atras` (esta solo con `crearMaestro`, en silueta).
- Pareja de kumite: poses ya existentes de `kumite3d.js` / `disenar-poses-2026-11b.mjs` (el animador confirma nombres).
- Nuevas (lista cerrada): ninguna.
