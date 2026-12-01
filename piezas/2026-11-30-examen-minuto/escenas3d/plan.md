# Plan de escenas 3D: examen-minuto (18 s, 7 planos, 1080×1920, 30 fps, sin audio)

Estado: jefe de animación hecho (plano 1 entregado). Pendiente: tramo A (planos 2–4), tramo B (planos 5–7).
Estructura: `src/plano-NN.html` + `plano-NN.mp4` + `plano-NN.png` (central). Render: `cd escenas3d && node ../../../animacion/render.mjs src/plano-NN.html --dur D --out plano-NN.mp4 --png plano-NN.png`. Hoja: `../../../animacion/lib/hoja.sh plano-NN.mp4 hoja-plano-NN.png 6`. Prueba antes: `--t X --png`.

## Convenciones comunes (importar `src/comun.js`; no editarlo: si falta algo, ponlo en tu plano y anótalo abajo)
- `C.iniciar()` → `{ ctx, esc, P, k }`: escenario dōjō por defecto, `escala: 0.5`, karateka **cinturón verde** (`CINTURON`) en TODOS los planos, sin sombra extra ni cambios de luz. Un solo karateka; sin rival ni público.
- Texto: tarjetas ≥72 px (84 por defecto), tinta sobre papel, zona segura (overlay lo recoloca). Burbujas ≥48 px (56–60). Rojo #C8102E solo en burbujas (y rastro del puño en el 5 si se pone). Tarjeta arriba en y≈262 (2 líneas de 84 px).
- Burbujas: `C.burbuja(ctx, t, {...})` de `src/burbujas.js` (cabecera con la API: `t0`, `escala0`, `tiembla`, `flota`, `encoger`, `apagar:{t0,dur}`, `vacia`, `cola`, `dim`, `semilla`). Llamar tras `esc.dibujar`. `medir()` da el tamaño. Probada en `src/prueba-burbujas.html`.
- Cámara seiza/frontal: `C.camSeiza(esc, zoom, {centro, azimut})` (centro [0,0.92,0], dist. 5,6, elev. 3, fov 26). Plano entero de pie: `esc.orbita({centro:[0,1.0,0], distancia:7, elevacion:3, fov:26})`. Como mucho **un reencuadre por plano**.
- Seiza: `C.ponerPose(k, P.seiza)` (a secas flota). Respiración: tronco.inclina ±0,8 con `sin(2π·0,45t)`. Cara base: `ojos 0.8, cejas 0.7`; parpadeo `U.parpadeo(t,[...])`.
- Gota de sudor: `C.gotaSudor(ctx, h.x+120, h.y-40, t, {size:70, t0:-0.6})` con `h = esc.proyectar(k.punto('cabeza'))` (cabeza proyectada: ≈ (540, 940) a zoom 1).
- Cada plano debe poder cortarse a la duración indicada (`window.DURACION`); los cortes entre planos son secos (el Editor pone el audio).

## Reparto
| Plano | Tiempo | Tramo | Cámara | Contenido clave |
| --- | --- | --- | --- | --- |
| 1 | 0,0–3,0 | jefe (HECHO) | `camSeiza(esc,1)` fija | seiza, burbuja 1 (aparece con `escala0 0.9`), gota, tarjeta «Tu cabeza, un minuto antes del examen» |
| 2 | 3,0–6,0 | A | `camSeiza(esc, 1→1.15)` (el único reencuadre; easeInOut) | burbujas 2 y 3 entran a 4,2 s y 5,4 s (t local 1,2 y 2,4) con `tiembla`; la 1 sigue (misma posición y `semilla 1`); mirada [x,y] alternando, `ojos`, tragar (cuello/cabeza −1 cm); la tarjeta del 1 ya no está |
| 3 | 6,0–8,0 | A | `camSeiza(esc,1.15)` y, al levantarse, sigue la cabeza sin cambiar de plano (centro y 0,92 → 1,0 como mucho) | `encoger` 0→1 en las 3 burbujas en 0,1–0,4 s, quietas; tarjeta «Suena tu nombre.»; `levantarse(k,P,f,{t})` de 0,5 a 1,9 s; termina de pie en `neutra` con pies apoyados |
| 4 | 8,0–10,5 | A | entero fija (centro [0,1.0,0], dist. 7) | `pies-juntos`→`rei`→`pies-juntos` en 1,2 s (empieza 0,2 s); las 3 burbujas con `apagar` escalonadas (0,3 / 0,8 / 1,3 s locales; la última al volver a erguirse); etiqueta «Rei (礼): el saludo» con kanji (≥48 px) |
| 5 | 10,5–13,0 | B | `orbita` azimut 0→25 (reencuadre único), centro [0,1.0,0] | sin burbujas, sin texto; cara serena; secuencia genérica `yoi`→`gyaku-zuki-hanmi`→`gyaku-zuki-kiai`…; `CARAS.kiai` a 1,1 s locales (=11,6 s); halo cálido en el suelo; sin kata concreta |
| 6 | 13,0–15,5 | B | frontal entero fija (misma que 4) | `yoi`, rei corto 0,9 s (empieza ≈0,3 s), sonrisa `sonrisa 0.4, cejas 0.3`; tarjeta «Mil veces, para que el cuerpo sepa» (84, 3 líneas máx.) desde 0,0 s; palabra 13,2 s |
| 7 | 15,5–18,0 | B | primer plano de la figura (centro y ≈1,45, dist. 3,2–3,6, fov 26), único reencuadre opcional hacia 3/4 leve | de pie, cabeza ladeada, `guino`; burbuja **vacía** con cursor desde 0,2 s (`vacia:true`); tarjeta «¿Qué piensas tú antes del examen?» legible ≥2 s (desde ≈0,2 s, sin salir) |

## Contrato de bucle 7 → 1
- Último fotograma del 7: burbuja vacía con cursor en la **misma posición, tamaño y cola que la del plano 1**: `C.burbuja(ctx, t, { ...C.BURBUJA1, vacia: true, dim: C.medir(ctx, {lineas: C.BURBUJA1.lineas, size: C.BURBUJA1.size}), escala0: 0.9, ... })` (en el 7 la cola apunta a la cabeza de la figura de pie: pon `cola` según su cabeza proyectada; x, y, dim, tamaño idénticos). El plano 1 entra con la burbuja ya visible a escala 0,9 con rebote: el Editor encadena el cursor con el texto.
- Figura sonriendo (7) → figura seiza (1) es un corte; no hace falta casar pose.

## Tiempos de render (referencia)
Plano 1 (3 s, escala 0,5): 67 s. Estima ≈ 0,75 s/fotograma; planos 5 y 7 con orbita igual.

## Entregado
- Plano 1: `plano-01.mp4` (3,0 s), `plano-01.png`, `hoja-plano-01.png`; fuente `src/plano-01.html`, `src/comun.js`, `src/burbujas.js`.
- Poses comprobadas en `animacion/3d/poses` o integradas: `seiza`, `seiza-alto`, `levantarse-vacilando`, `rei`, `pies-juntos`, `yoi`, `gyaku-zuki-hanmi`, `gyaku-zuki-kiai`, `neutra` (integrada). No falta ninguna; `levantarse()` gestiona `seiza-alto`/`levantarse-vacilando`.

## Faltas de biblioteca (los de tramo las apuntan aquí)
- (jefe) Burbujas 2D: en `src/burbujas.js` de la pieza (no en `animacion/3d/`). Si se reutiliza, el Modelador/Sensei decide moverlas a `overlay2d.js`.
