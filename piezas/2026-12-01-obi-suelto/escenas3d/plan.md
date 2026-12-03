# Plan de escenas 3D: obi-suelto (12 s, bucle, 6 planos)

Fuente: `src/plano-NN.html` + `src/comun.js` (helpers; el tramo lo importa y NO lo edita: lo que le falte, lo define en su plano y lo apunta abajo en «Faltas»).
Salida por plano: `plano-NN.mp4` (1080x1920, 30 fps) + `plano-NN.png` (fotograma central). Render `escala: 0.5`.
Render (desde la raíz; 1,5 s/fotograma: en segundo plano, límite de la herramienta 2 min): `node animacion/render.mjs piezas/2026-12-01-obi-suelto/escenas3d/src/plano-NN.html --out piezas/2026-12-01-obi-suelto/escenas3d/plano-NN.mp4 --png piezas/2026-12-01-obi-suelto/escenas3d/plano-NN.png`. Prueba de un fotograma: `--t 1.0 --png prueba.png`. Hoja: `animacion/lib/hoja.sh plano-NN.mp4 hoja-NN.png 6`.

## Reparto
- Jefe: planos 1–2 (hechos).
- **Tramo A: planos 3–6** (1,8 + 1,8 + 1,6 + 3,8 = 9,0 s).

## Tiempos (`window.DURACION` = duración del plano; `t` local, global = inicio + t)
| Plano | Global | Dur. | Cámara (`C.CAM`) | Pose | p obi (inicio → fin) |
| --- | --- | --- | --- | --- | --- |
| 1 | 0,0–1,5 | 1,5 | `general` (frontal, dist. 9, fov 28, centro [0,1,0]) | `rei` en t=0 (= final del 6), mantiene 0,45 s, se incorpora a `pies-juntos` (`C.saludoInicial`) | 0 → 0,02 |
| 2 | 1,5–3,0 | 1,5 | `nudo` dist. 3,0 → 2,5 (dolly lento) | `pies-juntos`; lazo se afloja en 0,85–1,45 s locales | 0,02 → 0,33 |
| 3 | 3,0–4,8 | 1,8 | `tres4` (azimut 25, dist. 7, fov 26) | `mezclar(P['pies-juntos'] o kamae, P['kata-giro'], f)` primer giro; mirada de reojo abajo (`k.cara({mirada:[0,-0.8]})`, cara seria) | 0,33 → 0,45 |
| 4 | 4,8–6,6 | 1,8 | `nudo` (más cerca: dist. 2,2 → 1,9) | kata a medias (la misma pose final del 3, segundo giro sobrio); flecha roja 2D sigue el extremo que baja | 0,45 → 0,66 |
| 5 | 6,6–8,2 | 1,6 | `medio` (frontal, dist. 7, fov 26) | `lio-cinturon` (mano al vientre) + piernas de kata a medias; ojos muy abiertos (`ojos: 1`), gota 2D | 0,66 fijo (balanceo con `{ t }`) |
| 6 | 8,2–12,0 | 3,8 | `general` (idéntica al 1) | `rei` frontal: pies-juntos → rei; el obi cae a t global 8,5 s (0,3 s local) | 0,66 hasta 0,3 s local; 0,3–0,7 s: 0,66 → 1 (0,4 s); luego 1; opacidad 1 → 0 en los últimos 0,3 s (11,7–12,0) |
Total: 1,5 + 1,5 + 9,0 = 12,0 s.

## Continuidad (obligatoria)
- **Obi:** `obi.poner(p, { t: global })`. Cada plano empieza con el p en que acaba el anterior (tabla). `p` solo sube, salvo el desvanecido final.
- **Cuerpo:** 2 → 3 corte de detalle a medio (pies-juntos → kata-giro); 4 → 5 el kata continúa; 5 → 6 acaba en pie (`pies-juntos`) para pasar a `rei`.
- **Bucle:** el último fotograma del plano 6 = `P.rei`, cámara `general`, obi con `opacity` 0 (obi.mat.transparent = true) y tarjeta ya retirada. El fotograma 0 del plano 1 = `P.rei`, mismo encuadre, obi p=0 (ya comprobado). El karateka debe llegar a `rei` completo antes de 11,7 s.
- Tarjeta de cierre del 6: «Mándaselo al del último segundo.» (2 líneas, ≥72 px), se funde fuera en los últimos 0,2 s.

## Convenciones
- **Personaje:** `iniciar()` crea un karateka, cinturón `blanco` (`CINTURON`), rumbo 0 (de frente), dōjō de madera, luz de biblioteca, escala 0,5. Niebla ajustada en `iniciar` (near 14, far 40) para que no lave al karateka a 9 m.
- Poses: `P.rei`, `P['pies-juntos']`, `P['kata-giro']`, `P['lio-cinturon']`, `P.neutra`, `P.kamae`. Mezclas con `C.mz(P)(a, b, f)`. `kata-giro` lleva `piernasFijas`; mezcla `kamae → kata-giro`.
- **Cara:** seria (`cejas -0,25`, `sonrisa 0`) en 1–4; plano 3 mirada abajo; plano 5 `ojos` 1; plano 6 impasible.
- **Texto:** solo `C.tarjeta` / `C.pequeno` (zona segura, ≥72 px, una tarjeta cada vez, ≤7 palabras). Tinta sobre papel; rojo solo en «adiós» (hecho) y en la flecha del nudo del plano 4. Tarjeta visible desde t = 0 (`t0: -1`). Textos literales del storyboard. En el plano 3 sin tarjeta, solo 2 rayitas de tinta «uy». Plano 5: gota de sudor en tinta.
- **Fuera:** nombre del nudo, reglas de examen, vueltas del obi, términos japoneses salvo «obi».
- Un solo reencuadre de cámara por plano como máximo.

## Faltas de biblioteca / avisos
- Obi blanco sobre karategi blanco: contraste bajo pero legible en 3D; no cambiar el color en ningún plano.
- Al caer, el aro atraviesa las piernas 0,4 s (límite de la biblioteca): el plano 6 es de frente y lejano, no se nota.
- (tramo A) `src/tramo-a.js`: `caraSeria` (sonrisa 0 no basta: aplana `k.bocaArco.scale.y = 0.12`; el plano 1 y el fotograma 0 del bucle aún tienen la boca curvada: aplicarlo también al plano 1/2), `rayitas`, `gota`, `flechaRoja` (2D, posición a ojo). Plano 5 = brazos de `lio-cinturon` + piernas de `kata-giro` mezcladas a mano. Plano 6: sin ruido, el último fotograma es `rei`, obi opacidad 0, sin tarjeta.
