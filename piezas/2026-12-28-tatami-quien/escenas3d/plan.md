# Plan de animación · tatami-quien (6 diapositivas 1080×1350; la 4, vídeo de 4 s)

## Base común (hecha): `src/tatami.js`
- `S = montar()` crea dōjō cenital (elevación 60°), área con borde y zona de seguridad, dos piezas, 4 jueces con banderas en sillas, mesa (cronometrador, anotador, kansa con silbato, supervisor, juez de vídeo), entrenadores, árbitro y AKA/AO con protecciones. Figuras escaladas ×1,3 en `S.G.<nombre>`: `ao aka arbitro j1 j2 j3 j4 entAo entAka kansa sup anot crono video` (`.poner(POSE.x)`, `.punto('cabeza')`, `.grupo`).
- `POSE`: guardia, sentado, juezRoja, arbitroDirige, arbitroPunto, silbato, tarjeta. `mezclar(a, b, f)` para transiciones.
- `S.camara({ centro, distancia, elevacion, fov, bajar })` (por defecto, plano completo), `S.dibujar(activos|null)` (resto al 40 %), `S.miniatura(nombre)` devuelve función que pinta la miniatura abajo a la derecha (llamarla ANTES de camara/dibujar; pintar el resultado al final), `S.conVideo(true)` (solo diap. 6), `S.tarjetaVideo.visible`, `S.proy(v3)`, `S.alzaRoja('j1', f)` (bandera roja grande en alto, tras `poner`).
- Texto: `tarjeta`, `chip` (`a` = punto al que señala; `ajustar:false` si hay transformación), `contador`.
- Salida 4:5: no hace falta tocar `render.mjs`; manda el tamaño del `<canvas>` (también en vídeo).

## Estilo
Tarjeta papel arriba, texto tinta (principal 88–90 px, rótulos ≥ 48 px), margen 60 px. Rojo de marca solo en «?», «2», «PUNTO», silbato, flechas y franja. Contador abajo a la izquierda. Sin cifras de medidas. Cada `src/dN.html` define `window.render(t)` y `window.DURACION`. En los prototipos `window.ESCALA = 0.5`: **poner 1 en el render final**. Salida: `escena-0N.png` (y `escena-04.mp4`) en `piezas/2026-12-28-tatami-quien/escenas/`. No tocar `animacion/`; si cambia `tatami.js`, que sea por opciones nuevas y sin alterar el otro tramo (hacer los ajustes en el propio HTML).

Orden: `node animacion/render.mjs <src/dN.html> --t 0 --png <salida>`; vídeo: `--out escena-04.mp4 --png escena-04.png`. Los avisos «GPU stall» y accounts.google.com del navegador se ignoran.

## Tramo A: diapositivas 1–3
- **1 (portada)**: `src/d1.html` ya funciona (`prueba-d1.png`). Repasar a escala 1: figuras grandes (se puede cerrar el encuadre, entrenadores al borde), contador sin tapar al juez.
- **2**: crear `d2.html` (copiar `d5.html`). `miniatura(['aka','ao'])`, cámara ≈ `centro [0,1,0], distancia 13`, `dibujar(['aka','ao'])`. Tarjeta «Rojo o azul: sorteo»; chips «AKA (rojo)» (derecha) y «AO (azul)» (izquierda); pie «Sin cinturón de grado». Revisar que guantines, espinilleras y pies se lean de cerca.
- **3**: `d3.html`. Protagonista `arbitro` (pose `arbitroDirige`), encuadre que incluya a los dos competidores (atenuados) y las piezas; flecha roja corta curva en el suelo junto a sus pies. «El árbitro dirige» · «Para el combate y puntúa» · «shushin (árbitro)». Comprobar que el brazo extendido se ve (de espaldas).

## Tramo B: diapositivas 4–6
- **4 (vídeo 4 s)**: `src/d4.html` ya tiene la línea de tiempo (1,0 j1; 1,8 j2; 2,4 PUNTO y brazo a AKA). Comprobar fotogramas 0, 1,4, 2,2 y 3 s: banderas rojas en alto bien legibles (si no, ajustar `S.alzaRoja` / `POSE.juezRoja`), contador «1» gris/«2» rojo sin tapar nada importante, «PUNTO» sobre AKA. Bucle 4 s. Captura de reserva a t = 3.
- **5**: `src/d5.html` es un prototipo (`prueba-d5.png`). Faltan «silbato» (chip señalando `G.kansa`, silbato más grande/destacado) y «La mesa: puntos y tiempo». Que se vean papel y reloj. Sin juez de vídeo (queda oculto).
- **6**: `d6.html`. `S.conVideo(true)`, `S.tarjetaVideo.visible = true`, `G.entAka.poner(POSE.tarjeta)`; protagonistas `entAka` y `video` (cámara que abarque ambos, x 2–4, z ≈ −6); miniatura con `'entAka'` sin tapar el cierre. «¿Punto sin marcar? Pide vídeo» · franja roja grande «No en todas las competiciones» (≥ 84 px si cabe en dos líneas) · abajo «Guárdalo. ¿Quién te faltaba?».

## Sin verificar (no presentarlo como dato)
AKA a la derecha del árbitro; mesa frente al árbitro; mano y posición de las banderas (roja en la derecha por convenio propio); ropa de árbitro, jueces, mesa (chaqueta oscura y pantalón gris genéricos) y entrenadores (chándal del color de su lado); orden numérico de los jueces (no numerarlos en pantalla: el «1/2» es un recuento). Boletín WKF 2027 antes de programar.

## Para incorporar a `animacion/3d/` más adelante
Banderas, silla, mesa, pose sentado, protecciones, ropa no karategi y atenuado en dos pasadas (todo en `src/tatami.js`).
