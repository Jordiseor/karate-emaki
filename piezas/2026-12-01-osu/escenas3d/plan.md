# Plan de escenas 3D: osu (25 s, 10 planos)

Fuente: `src/plano-NN.html` + `src/comun.js` (helpers comunes; los tramos lo importan y NO lo editan: lo que les falte, lo definen en su plano y lo apuntan abajo en «Faltas»). Storyboard: `../storyboard.md` (textos literales).
Salida por plano: `plano-NN.mp4` (1080x1920, 30 fps) + `plano-NN.png` (fotograma central). Render `escala: 0.5`. Un solo reencuadre de cámara por plano como máximo. PAUSA de publicación vigente: nada se programa.
Render (desde la raíz del repo): `node animacion/render.mjs piezas/2026-12-01-osu/escenas3d/src/plano-NN.html --out plano-NN.mp4 --png plano-NN.png` (~1,5 s/fotograma: lanzarlo en segundo plano, el límite de la herramienta es 2 min). Fotograma de prueba antes del clip. Hoja: `animacion/lib/hoja.sh plano-NN.mp4 hoja-plano-NN.png 6`; mírala antes de entregar.

## Reparto
- Jefe: plano 1 (hecho).
- **Tramo A: planos 2–5** (2,0 + 2,5 + 2,5 + 2,5 = 9,5 s): los cuatro 3D con dos personajes o cambio de fondo.
- **Tramo B: planos 6–10** (3,0 + 3,0 + 2,5 + 2,0 + 2,0 = 12,5 s): tres planos de tipografía/silueta 2D (6, 7, 8) y dos 3D (9, 10).

## Tiempos (duración del clip = `window.DURACION`)
| Plano | Dur. | Cámara | Poses / contenido | Tarjeta (literal) |
| --- | --- | --- | --- | --- |
| 1 | 3,0 | `CAM.cara`, rumbo 0 | neutra → osu-puno-pecho ya activo en t=0; «OSU» rojo con rebote arriba; «?» de tinta al final | «¿Qué significa de verdad "¡osu!"?» |
| 2 | 2,0 | `CAM.general`, dos karatekas en x = ∓1 de frente entre sí (rumbo 90 / −90) | ambos neutra → `rei` y vuelven; «OSU» pasa al lado de cada uno; texto de acento pequeño | «Osu = hola» |
| 3 | 2,5 | `CAM.general` o `lateral`; sensei (`sensei()`) y karateka | sensei: `sensei-indica`; karateka: `asentir` y luego `osu-puno-pecho`; la palabra cambia «OSU» → «¿entendido?» → «OSU» | «Osu = entendido» |
| 4 | 2,5 | `CAM.lateral`; dos karatekas en x = ∓0,9, rumbo 90 / −90 | ambos `kamae` (espera, SIN golpes); uno dice «osu» (cabeceo suave + boca de grito 0,4); destello rojo breve en la palabra | «Osu = ¡ánimo!» + pequeño «kumite: combate» |
| 5 | 2,5 | `CAM.medio` fija; fondo papel liso (`iniciar({fondo:'degradado'})` y/o `fondoPapel`) | neutra → `encoge-hombros`, mira a cámara; «OSU» flotando con «?» alrededor | «¿De dónde viene?» |
| 6 | 3,0 | 2D (tipografía) + karateka pequeño pensativo al lado (`CAM.medio` pequeño, neutra + cabeza ladeada) | «ohayō gozaimasu» → sílabas caen → «ossu»; etiqueta «buenos días» | «¿"Ohayō gozaimasu" abreviado?» + pequeño «se dice» |
| 7 | 3,0 | 2D | dos siluetas sin rostro (marinero, estudiante) pasan la palabra «OSU» como balón; «?» | «¿Jerga de marina y universidades?» + pequeño «hipótesis» |
| 8 | 2,5 | 2D | kanji 押忍 grande en tinta; se separa en «empujar» / «aguantar»; aspa roja sobre flecha «origen»; sello «lectura bonita» | «Empujar y aguantar: lectura bonita» |
| 9 | 2,0 | `CAM.medio`; karateka y sensei | karateka mira al sensei (cabeza girada); sensei `sensei-indica` suave; detrás dos dōjō superpuestos en 2D (uno con «OSU», otro atenuado) | «Cada dōjō, su costumbre» |
| 10 | 2,0 | `CAM.cara` o `medio`, rumbo 0, tatami (`suelo:'tatami'`) | `osu-puno-pecho`, sonríe; pregunta sobre el tatami; «OSU» rojo pequeño cierra; 2 s legibles | «¿En tu dōjō se dice?» |
Total: 3,0 + 9,5 + 12,5 = 25,0 s (tiempos exactos del storyboard). Voz: plano 2 a 3,1 s; 3 a 5,1; 4 a 7,6; 5 a 10,1; 6 a 12,6; 7 a 15,6; 8 a 18,6; 9 a 21,1; 10 a 23,2.

## Convenciones (obligatorias para que unan)
- **Personaje:** `iniciar()` crea el karateka, cinturón `azul` (constante `CINTURON`), mismo en toda la pieza, dōjō de madera (luz de biblioteca; no tocar luces). Sensei: `sensei(esc, x, z, rumbo)` (cinturón negro, mismo diseño). Segundo karateka: `karateka(esc, x, z, rumbo)`.
- **Poses** (todas en `P`, `neutra` incorporada): `osu-puno-pecho`, `asentir`, `sensei-indica`, `rei`, `kamae` (= guardia de kumite), `encoge-hombros`, `neutra`. NO se crean poses nuevas (el storyboard pide `rei-saludo` y `kumite-guardia`: son `rei` y `kamae`). Gestos: `mz(P)('neutra','osu-puno-pecho', f)` con `pulso()`; el gesto debe estar activo ya en t=0 en el plano 1.
- **Pies:** si dos poses con piernas distintas se mezclan, ancla el pie (`k.aplicarPose(pose, {ancla:{pie:'I', x, z}})`); con `rei`/`kamae` comprueba que no resbala en el fotograma de prueba.
- **Texto:** SOLO `tarjeta` / `pequeno` / `palabraOsu` / `interrogacion` (zona segura 250 arriba / 350 abajo; ≥ 48 px, títulos ≥ 72; ≤ 2 líneas, ≤ 7 palabras). Tinta #1A1A1A sobre papel #F4EFE6; rojo #C8102E SOLO para «OSU», aspas, flechas y datos clave. La tarjeta se ve desde t = 0. Textos del storyboard, literales. `[r]OSU[/r]` = rojo dentro de una línea. Con tarjeta arriba, mueve «OSU» a otra altura (y ≥ 250).
- **Origen de «osu»:** solo como hipótesis («se dice», «hipótesis», «¿?»). Nada de etimología afirmada, Funakoshi, Okinawa, estilos, fechas ni cifras. Siluetas (plano 7) sin rostro ni época concreta; sin retratos de personas reales.
- **Sin golpes:** kumite solo en postura de espera (plano 4). Sin burla al sensei.
- **Corte:** cada plano empieza y acaba en pose coherente con el vecino (5 → 6 el karateka vuelve a neutra; 9 → 10 osu-puno-pecho).
- Gancho: gesto y texto desde el fotograma 0; cambio de plano cada 2–3 s.

## Reparto de rutas
- Tramo A escribe `src/plano-02..05.html`, `plano-0N.mp4/png`, `hoja-plano-0N.png`. Tramo B escribe `src/plano-06..10.html`, `plano-NN.mp4/png`, `hoja-plano-NN.png`. Nada fuera de `escenas3d/`.

## Faltas de biblioteca / avisos
- Helpers de `comun.js`: `iniciar({suelo,rumbo,fondo})`, `sensei`, `karateka`, `CAM`, `camara`, `mz`, `pulso`, `palabraOsu`, `interrogacion`, `aspa`, `fondoPapel`, `tarjeta`, `pequeno`.
- Kanji, siluetas, caída de sílabas, sellos y dos dōjō superpuestos: no hay biblioteca; defínelos en el propio plano y apúntalo aquí:
  - (tramo A) Sin faltas de biblioteca. Cámaras ajustadas con fov mayor (34/32) en lugar de distancia (la niebla del dōjō desvanece a >9 m); destello rojo del plano 4 = círculo 2D definido en el plano. Con 4 renders a la vez el plano 4 se cayó (Chrome): renderizar de 2 en 2.
  - (tramo B): definido en cada plano, sin tocar comun.js: caída de sílabas «ohayō gozaimasu → ossu» (6), ventana 3D recortada (6), siluetas marinero/estudiante y balón «OSU» (7), kanji 押忍 con flecha+aspa y sello «lectura bonita» (8), dos tarjetas-dōjō 2D y cabeza girada por mezcla de `neutra` (9). Plano 9 usa cámara propia (distancia 8,5, fov 33) en vez de `CAM.medio` para dejar sitio a las tarjetas; plano 10 usa distancia 6,2/fov 26 para ver el tatami. Fuente CJK del sistema (Noto Serif CJK) para el kanji.
