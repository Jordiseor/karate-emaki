# Storyboard: ¿Quién es quién alrededor del tatami?
Duración total: carrusel de 6 diapositivas (la 4 es un vídeo de 4 s) · Pilar: Competición · Formato: 1080×1350 (4:5) · Publicación: lun 25 ene 2027, 18:00

**Antes de programar:** abrir el boletín WKF 2027 (CRC Bulletin DEC 03 2026). Todo lo de aquí sale del reglamento 2026.01.

## Gancho
Portada legible desde el segundo 0: «¿Quién decide el punto?», con todos alrededor del área. La respuesta llega en la diapositiva 4.

## Escena base (se reutiliza en las 6)
- Dōjō 3D visto desde arriba en ángulo (elevación ≈ 60°, no a plomo: a 90° solo se ven cabezas). Área cuadrada, borde exterior de otro color y zona de seguridad alrededor. Sin cifras de medidas.
- Plano en pantalla, con la mesa arriba:
  - Arriba, fuera del área: mesa oficial.
  - Arriba, a cada lado: un entrenador, fuera de la zona de seguridad, en el lado de su competidor, mirando hacia la mesa.
  - Centro: AO a la izquierda y AKA a la derecha, frente a frente, cada uno delante de su pieza.
  - Abajo del centro: árbitro, mirando hacia los competidores y la mesa.
  - Cuatro jueces sentados junto a las esquinas, en la zona de seguridad: 1 y 2 a la izquierda del árbitro (izquierda de pantalla), 3 y 4 a su derecha.
- Diapositivas 2–6: la cámara se acerca a la persona protagonista; los demás quedan atenuados (≈ 40 %). En una esquina, miniatura del plano completo con un punto rojo donde está.
- Texto en tinta sobre tarjeta papel, arriba. Principal ≥ 84 px; secundario y rótulos ≥ 48 px. Margen lateral ≥ 60 px. Contador «1/6» discreto.

## Escenas
| # | Tiempo | Lo que se ve (animación) | Texto en pantalla | Locución | Nota para el animador |
| --- | --- | --- | --- | --- | --- |
| 1 | Imagen | Plano completo, todos iluminados. AKA y AO en guardia en el centro. Signo «?» rojo grande sobre el área. | Grande: «¿Quién decide el punto?» · Debajo: «Más gente de la que crees» | — | Es la portada y la miniatura: la pregunta manda. Sin términos japoneses. Si las figuras salen diminutas, encuadrar más cerrado aunque los entrenadores queden al borde. |
| 2 | Imagen | Acercamiento a los dos competidores en guardia. Cinturón, guantines y protecciones de pies y espinillas rojos en uno y azules en el otro. | «Rojo o azul: sorteo» · Rótulos: «AKA (rojo)», «AO (azul)» · Pie: «Sin cinturón de grado» | — | `crearPareja` de `kumite3d.js`. Faltan guantines y protecciones. |
| 3 | Imagen | Árbitro de pie, centrado entre las dos piezas del suelo, mirando a los competidores, con un brazo extendido. Flecha roja corta: puede moverse. | «El árbitro dirige» · Debajo: «Para el combate y puntúa» · Rótulo: «shushin (árbitro)» | — | Gesto genérico de dirigir: no imitar una señal oficial concreta (no está en el dosier). |
| 4 | Vídeo 4 s, en bucle | 0,0 s: los cuatro jueces sentados, banderas bajadas, texto ya visible. 1,0 s: el juez 1 levanta la roja; aparece «1» gris. 1,8 s: el juez 2 levanta la roja; el contador pasa a «2» en rojo. 2,4 s: sello «PUNTO» sobre AKA y el árbitro extiende el brazo hacia AKA. 2,4–4,0 s: se mantiene. | Fijo: «Dos jueces hacen punto» · Rótulo: «4 fukushin (jueces)» · Desde 2,4 s: «PUNTO» · Pie: «Sistema WKF de cuatro jueces» | — | Se entiende sin sonido. Cada juez tiene una bandera roja y otra azul (existe también mando electrónico: no se dibuja). La mano y la posición exacta de la bandera están sin verificar. Si no hay vídeo 4:5, imagen fija con el fotograma de 3 s. |
| 5 | Imagen | Acercamiento a la mesa: kansa con silbato (destacado en rojo); a su lado, supervisor de puntuación, anotador y cronometrador con papel y reloj. | «El kansa vigila las reglas» · Rótulos: «kansa (supervisor)», «silbato», «La mesa: puntos y tiempo» | — | El kansa va en la mesa, nunca detrás del árbitro. No dibujar aquí el juez de vídeo como fijo. |
| 6 | Imagen | Entrenador de AKA sentado fuera de la zona de seguridad, levantando su tarjeta. Junto a la mesa, pantalla pequeña con el juez de vídeo. | «¿Punto sin marcar? Pide vídeo» · Franja roja grande: «No en todas las competiciones» · Cierre abajo: «Guárdalo. ¿Quién te faltaba?» | — | La franja se lee tan bien como el título. Tarjeta en color crema, sin inventar su diseño. El juez de vídeo se sienta en la mesa de puntuación. |

## Cierre y llamada a comentar
En la diapositiva 6: «Guárdalo. ¿Quién te faltaba?».

Para el copy (Marketing): el vídeo es obligatorio en Mundiales, Premier League, Juegos Olímpicos y de la Juventud, campeonatos continentales y juegos multideportivos; en el resto, recomendado si se puede. El entrenador pide revisión cuando cree que no se ha marcado un punto de su competidor; si no prospera, pierde el derecho a pedir más en ese combate. Posiciones y reglas: WKF 2026.01, kumite (la RFEK usa las mismas posiciones, cinturones y regla de vídeo).

## Falta en `animacion/3d/` (para el Modelador 3D)
Según su README no están:
- Banderas roja y azul.
- Mesa oficial, sillas y pose de sentado en silla (juez, kansa, entrenador, mesa); seiza no sirve.
- Poses: árbitro con brazo extendido, juez levantando bandera, kansa con silbato, entrenador levantando tarjeta.
- Silbato, tarjeta, pantalla de vídeo, reloj y papel de mesa.
- Guantines y protecciones de pies y espinillas en rojo y azul.
- Árbitro y jueces con ropa distinta del karategi (el diseño del uniforme no está en el dosier: confirmarlo antes de modelarlo).
- Dos piezas del suelo delante de los competidores, borde de otro color y área completa en 4:5 cenital (revisar `crearAreaWKF`).
- Vídeo 4:5: `render.mjs` fuerza 1080×1920, y `formato45` está preparado para 780×900, no 1080×1350.

## Por confirmar (no verificado en el dosier)
- AKA a la derecha del árbitro (es lo habitual, falta ver el diagrama del apéndice). Si es al revés, intercambiar competidores y entrenadores.
- Mesa enfrente del árbitro (deducción del Investigador).
- Mano y posición de las banderas al señalar un punto.
- Cambios del boletín 2027.

## Datos usados (todos deben estar en el dosier)
| Dato | Diapositiva | Fuente |
| --- | --- | --- |
| Área cuadrada, borde de otro color y zona de seguridad | Todas | WKF 1.1 |
| Árbitro centrado entre las dos piezas, mirando a los competidores; puede moverse | 1, 3 | WKF 1.6 |
| Cuatro jueces junto a las esquinas; 1 y 2 a su izquierda, 3 y 4 a su derecha | 1, 4 | WKF 1.6 y 4.4.1 |
| Bandera roja y azul, o mando electrónico | 4 | WKF 1.7 |
| Punto cuando lo señalan dos o más jueces (o lo concede el juez de vídeo); el árbitro lo otorga | 3, 4 | WKF 8.1 y 15.3.1(3) |
| Existe un sistema alternativo de dos jueces | 4 (por eso «sistema de cuatro jueces») | WKF, apéndice 5 |
| Kansa en la mesa oficial, con silbato, si una decisión no cumple el reglamento | 5 | WKF 1.8 y 15.5.1 |
| Supervisor de puntuación, anotador y cronometrador | 5 | WKF 1.9 y art. 15 |
| Juez de vídeo en la mesa de puntuación, solo si hay vídeo | 6 | WKF 1.9 y 15.2.1 |
| Entrenadores sentados fuera de la zona de seguridad, en su lado, hacia la mesa | 1, 6 | WKF 1.10 |
| Tarjeta si cree que no se ha marcado un punto; si no prospera, la pierde | 6 y copy | WKF 14.2 y 14.11 |
| Vídeo obligatorio solo en grandes competiciones; en el resto, recomendado | 6 y copy | WKF 14.1; RFEK 14.1 |
| AKA o AO por sorteo; sin cinturón de grado; guantines y protecciones del mismo color | 2 | WKF 2.2.1c y 2.2.7 |
| La RFEK adapta WKF 2026.01 con las mismas posiciones, cinturones y regla de vídeo | Copy | RFEK, kumite 2026 |
