# Storyboard: ¿A quién saludas cuando entras al dōjō?
Duración total: 30 s · Pilar: Curiosidades · Formato: 1080×1920
Estilo: 3D cercano (arcilla/vinilo), dōjō cálido de madera. Textos en tinta #1A1A1A sobre tarjeta papel #F4EFE6, sans-serif gruesa, mínimo 48 px; rojo #C8102E solo para las líneas de saludo y la palabra clave.
Salida: mié 20 ene 2027, 19:30. Voz de sempai, cálida y ágil. Cambio de plano cada 2–3 s.
Personajes: el karateka (cinturón verde), el sensei (cinturón negro) y compañeros de la biblioteca.

## Gancho
Segundo 0: la puerta shōji se abre a un dōjō vacío. El karateka, en el umbral, se inclina ante la sala. Voz y tarjeta arrancan en el primer fotograma: «Entras al dōjō. No hay nadie. Y aun así te inclinas. ¿A quién saludas?». Sin el término rei.

## Escenas
| # | Tiempo | Lo que se ve (animación) | Texto en pantalla | Locución | Nota para el animador |
| --- | --- | --- | --- | --- | --- |
| 1 | 0–2,5 s | Desde detrás del karateka: la puerta corredera se abre y aparece el dōjō vacío. Él se detiene en el umbral. | «Entras. No hay nadie.» (pequeño: «dōjō = sala de entrenamiento») | «Entras al dōjō. No hay nadie.» | Puerta ya en movimiento en el fotograma 0. Reutilizar la puerta shōji de `2026-12-21-fila-dojo`. |
| 2 | 2,5–5,5 s | Plano de perfil: se inclina hacia la sala vacía. La cámara gira despacio a 3/4 y en el centro de la sala late un «?» rojo. | «¿A quién saludas?» | «Y aun así te inclinas. ¿A quién saludas?» | `mezclar(P['pies-juntos'], P.rei, f)`. El saludo termina abajo hacia los 4 s y se mantiene. |
| 3 | 5,5–8 s | La cámara sube. Una línea roja sale del karateka y recorre suelo y paredes hasta contornear toda la sala. | «Saludas al dōjō» | «Al lugar. Saludas al dōjō.» | La sala es la protagonista: nadie más en escena. «dōjō» en rojo. La línea se traza en 1 s. |
| 4 | 8–11 s | El karateka entra, se coloca en mitad de la sala y pasa a `yoi`. Luz cálida sobre la tarima. | «Aquí vienes a aprender» | «El sitio donde vienes a aprender.» | Entrada andando o por corte, sin deslizar los pies. |
| 5 | 11–13,5 s | Plano desde dentro: tras la puerta, la calle con luz fría y una mochila en el suelo, fuera. La puerta se cierra; dentro, el karateka lanza un `gyaku-zuki`. | «Fuera, el día. Dentro, entrenar.» | «Fuera queda el día. Dentro, a entrenar.» | Cierre de puerta a los 12 s y golpe justo después. La mochila es opcional (ver «Qué falta»). |
| 6 | 13,5–16,5 s | Corte: la misma sala, ya llena. Compañeros formados y el sensei delante. La línea roja ha desaparecido. | «Luego, en clase, más saludos» | «Luego, en clase, hay otros saludos.» | El corte y la sala llena dejan claro que es otro momento. Usar `crearFila` (6–8 alumnos). |
| 7 | 16,5–19,5 s | La fila se inclina hacia el frente. Después, el sensei se gira hacia la clase y ambos se saludan. | «Al frente. Al sensei.» (pequeño: «sensei = maestro») | «Al frente. A tu sensei.» | Dos saludos separados, con 1,5 s cada uno. El frente es una pared lisa: sin retrato, altar, rótulo ni pergamino. |
| 8 | 19,5–22,5 s | Dos karatekas cara a cara se saludan. Línea roja corta entre los dos. | «Y a tus compañeros» | «Y a quien tienes al lado.» | `P.rei` en ambos, enfrentados (rumbo 90 y −90). |
| 9 | 22,5–25 s | Pantalla partida: dos salas con la misma fila, que saludan de forma distinta: una de pie, otra en seiza (sentados sobre los talones). | «Cada dōjō, a su manera» | «Y en cada dōjō, a su manera.» | `P.rei` de pie y `P.seiza` con `ponerPose`. Seiza sin animar la reverencia: basta con la postura. Ninguna mitad se marca como correcta. |
| 10 | 25–28 s | Vuelta a la puerta, sala vacía. El karateka, ya de salida, se gira hacia dentro y saluda. Tarjeta sobre papel. | «Empieza y acaba con rei» (pequeño: «rei = respeto» y «Funakoshi, primer precepto») | «El karate empieza y acaba con rei: respeto.» | Rima visual con las escenas 1–2. Sin retrato ni silueta de Funakoshi. «rei» en rojo. |
| 11 | 28–30 s | Se yergue, mira a cámara y sonríe. La puerta empieza a cerrarse. | «¿Cómo saludáis en tu dōjō?» | «¿Cómo saludáis en el tuyo?» | Tarjeta quieta al menos 1,5 s. |

## Cierre y llamada a comentar
Escenas 10 y 11: el karateka sale saludando, como entró, y la voz cierra con el precepto. Llamada a comentar: «¿Cómo saludáis en tu dōjō?». Copy y hashtags: Marketing.

## Datos usados (todos deben estar en el dosier)
- Se saluda hacia la sala al entrar y al salir; la sala se considera dōjō (Nippon Budokan, Karatedo-05, contexto escolar).
- El dōjō es lugar de entrenamiento (Carta del Budō, art. 4).
- El saludo de puerta marca el paso de lo cotidiano al lugar de entrenamiento: idea del material de kendō del Nippon Budokan (Kendo-01), dicha sin atribuirla al karate. No se usa la palabra «puro».
- En clase hay saludos al frente y entre compañeros (shōmen ni rei, otagai ni rei); el saludo al sensei consta en The Martial Way (media-baja) y en la respuesta corta del dosier.
- La forma cambia según la escuela.
- «El karate empieza con rei y acaba con rei», primer precepto de los Veinte Preceptos de Funakoshi (JKA).
- Rei = cortesía o respeto, representado con la reverencia (JKA; Kotobank).
- No se dice qué representa el frente ni se presenta nada como religioso.
