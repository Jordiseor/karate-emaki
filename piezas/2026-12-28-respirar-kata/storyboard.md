# Storyboard: ¿Has respirado en todo el kata?
Duración total: 25 s · Pilar: Técnica · Formato: 1080×1920
Estilo: 3D cercano (karateka de arcilla/vinilo, gi blanco, cinturón marrón), dōjō cálido. Tarjetas en papel #F4EFE6 con tinta #1A1A1A, sans-serif gruesa, mínimo 48 px (tarjetas principales a 84 px) y dentro de la zona segura. Rojo #C8102E solo para golpes y datos clave.
Recurso fijo (escenas 1–7 y 10): barra 2D vertical con el rótulo «AIRE», a un lado. Es un recurso de humor, sin cifras, porcentajes ni explicación médica.
La secuencia (gedan-barai, oi-zuki, age-uke, gyaku-zuki) es un ejemplo: no se presenta como un kata concreto.

## Gancho
0–3 s. El karateka termina doblado, manos en las rodillas, con la cara roja amoratada de dibujo animado. Voz: «Fin del kata. Estás morado. ¿Has respirado?»

## Escenas
| # | Tiempo | Lo que se ve (animación) | Texto en pantalla | Locución | Nota para el animador |
| --- | --- | --- | --- | --- | --- |
| 1 | 0–3 | Plano 3/4 cercano. Karateka doblado, manos en las rodillas, cara encendida, ojos muy abiertos y boca torcida. Levanta la vista a cámara. | Fin del kata. ¿Has respirado? | «Fin del kata. Estás morado. ¿Has respirado?» | Texto en el fotograma 0. Pose `manos-rodillas` (`ponerPose`). Cara `aguantando` o `ojos` + `torcida`; gota de sudor (`gotaSudor`). Tinte rojo-morado en la cara: ver «Poses y recursos nuevos». Sin desmayo ni gesto de ahogo. |
| 2 | 3–5 | Perfil. Rótulo «ANTES». Gedan-barai en zenkutsu-dachi, mofletes apretados. La barra de aire está llena y quieta. | Antes: aguantas el aire | «Antes: aguantas el aire...» | `gedan-barai-prep` → `zenkutsu-dachi`. Desde yoi los pies deslizan: corte seco o `ancla`. La barra no se mueve. |
| 3 | 5–7,5 | Misma vista. Paso con oi-zuki, paso con age-uke, cada vez más rojo. Acaba doblado, manos en las rodillas. | Y no lo sueltas | «...de principio a fin. Y acabas así.» | `oi-zuki-migi` (≈5–5,8) → `age-uke-final` (≈5,8–6,6) → `manos-rodillas` (≈6,6–7,5). `ancla` en el pie de apoyo. La barra sigue inmóvil. |
| 4 | 7,5–10,5 | Barrido de papel. Rótulo «DESPUÉS». El karateka, fresco, en yoi. Dos iconos (puño y soplo de aire) se juntan a su lado. | JKA: técnica y respiración, juntas | «La JKA enseña a unir técnica y respiración.» | Pose `yoi`, sonrisa 0,5. Iconos 2D en tinta. Letra pequeña a 48 px: «Manual de instructor de la JKA». |
| 5 | 10,5–12,5 | Perfil. Gedan-barai. Líneas de aire entran hacia la boca y la barra se llena. | Bloqueas: coge aire | «Al bloquear, coge aire.» | `gedan-barai-prep` → `zenkutsu-dachi`. Pecho algo abierto (retoque de `tronco.inclina` hacia atrás), boca entreabierta. Líneas 2D en tinta hacia dentro. |
| 6 | 12,5–14,5 | Oi-zuki. Soplo corto hacia fuera a la vez que llega el puño; la barra baja. Destello rojo en el puño. | Golpeas: suéltalo | «Al rematar, suéltalo.» | `oi-zuki-migi`, cara `grito` 0,3 (sin kiai). El soplo y el final del golpe coinciden en el mismo fotograma. |
| 7 | 14,5–17 | Age-uke y gyaku-zuki seguidos: la barra se llena en el bloqueo y se vacía en el golpe, un solo ciclo. Cara normal. | Encadenas: un solo aliento | «Bloqueo y remate: un solo aliento.» | `age-uke-final` → `gyaku-zuki-kiai` (mismas piernas, no deslizan). Sin pausa entre ambas y una sola curva en la barra. |
| 8 | 17–20 | Plano abierto: karateka en zanshin, tres jueces en silueta sentados delante. Sobre el karateka aparece una marca de verificación. | Competición WKF: la respiración se valora | «En competición, la WKF valora la respiración correcta.» | Jueces: siluetas en `seiza` o sentadas, sin logos. Sin marcador ni puntos. Letra pequeña: «WKF Kata 2026, art. 5.6». |
| 9 | 20–22,5 | El karateka exagera: saca pecho y bufa una nube enorme que mueve el flequillo del juez más cercano. Sello rojo. | Resoplar para lucirte: falta muy grave | «Pero resoplar para lucirte: falta muy grave.» | `gyaku-zuki-kiai` + `CARAS.gallo`, nube 2D grande. Sin descalificación, tarjetas ni expulsión. Letra pequeña: «WKF Kata 2026, art. 5.7: exhalación inapropiada». |
| 10 | 22,5–25 | Pantalla partida arriba/abajo: ANTES (rojo, doblado) y DESPUÉS (tranquilo, en yoi, barra moviéndose). El de arriba mira al de abajo. | ¿En qué kata no respiras? | «¿Y tú? ¿En qué kata se te olvida?» | Arriba `manos-rodillas`, abajo `yoi`. Último 1 s estable para leer la pregunta, con logo pequeño. |

## Cierre y llamada a comentar
Pantalla partida antes/después con la pregunta «¿En qué kata no respiras?». Invita a escribir el nombre de su kata. Sin pedir «sígueme»: eso va en el copy de Marketing.

## Poses y recursos nuevos (animacion/3d/)
- Existen y bastan: `yoi`, `gedan-barai-prep`, `zenkutsu-dachi`, `oi-zuki-migi`, `age-uke-final`, `gyaku-zuki-kiai`, `manos-rodillas`, `seiza`.
- Falta (Modelador 3D): cara que se va poniendo roja de forma gradual (p. ej. `k.rubor(0..1)`). La biblioteca no lo documenta; alternativa del animador, una mancha 2D anclada a `k.punto('cabeza')`, menos limpia.
- Opcional (Modelador 3D): poses `inspirar` (pecho abierto) y `bufido-teatral` (pecho fuera, brazos abiertos). Sin ellas se usa lo indicado en las escenas 5 y 9.
- Animador, en 2D: barra de aire, líneas de inspiración, soplo, nube y marca de verificación.

## Datos usados (todos deben estar en el dosier)
- JKA, manual de instructor: la técnica y la respiración deben coincidir; las técnicas continuas, en un solo aliento (escenas 4 y 7).
- JKA, mismo manual, kumite: bloquear y rematar en un solo aliento (escena 7).
- Nakayama, *Best Karate: Comprehensive* (citado de segunda mano): se inspira al bloquear y se espira al ejecutar la técnica final (escenas 5 y 6; no se nombra en pantalla).
- WKF Kata 2026, art. 5.6: la respiración correcta es uno de los criterios de ejecución (escena 8).
- WKF Kata 2026, art. 5.7: la exhalación inapropiada, dentro de la teatralidad, es falta muy grave (escena 9).
- La cara morada y la barra de aire son humor, no un dato.
- Antes de publicar (18 ene 2027): comprobar si hay versión WKF 2027.
