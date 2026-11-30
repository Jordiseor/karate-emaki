# Plan de escenas 3D: tatami-helado

## Planos 1–3 (animador de tramo 1)

Entregado: `plano-01.mp4` (1,5 s), `plano-02.mp4` (1,5 s), `plano-03.mp4` (2,0 s) + PNG central; fuente en `src/plano-0N.html` y `src/comun13.js`. 1080×1920, 30 fps. Escenario `suelo: 'tatami'`, karateka cinturón blanco.

### CONTRATO DE BUCLE (fotograma 0 del plano 1 = último del plano 6)
- Karateka en `k.colocar(0, 0, 0)` (rumbo 0), pose `ponerPose(k, poseAire(P))` sin temblor. `poseAire` (en `src/comun13.js`) = `pie-en-el-aire` con muslo derecho 62° y rodilla 95° (con la pose a secas el pie parece apoyado desde cámara baja; con esto se ve en el aire). Pie derecho en el aire, apoyo izquierdo.
- Cámara: `esc.mirar([-2.5, 0.9, 6.0], [0, 1.0, 0], 30)` (= `CAM0` / `camBucle(esc)`). Es 3/4 baja y lejana: personaje entero con cabeza (reencuadre pedido por el Sensei).
- Cara: `caraFrio(k)` = `{ cejas: -0.6, sonrisa: 0.2, ojos: 0.6 }`.
- Escarcha (2D, blanco hueso con trazo de tinta, sin azul): una mancha de r = 38 px en el punto medio de `talonD`–`puntaD` al 100 % (`escarcha(ctx, esc, k, [['talonD','puntaD']], 1, t, { r: 38 })`).
- Termómetro: en el plano 6 debe acabar en el estado inicial del plano 1: **no se dibuja en el fotograma 0** (el plano 1 no lo lleva; entra en el 2). Plano 6: apagarlo antes del final.
- Tarjeta del plano 1 «Diciembre.» (96 px, y 330) visible en t = 0; en el plano 6 la pregunta se retira antes del final.

### Resto
- Plano 1: pie en el aire 0–0,8 s (temblor), baja y toca 0,8–1,15 s (`poseAire(P, f)` → neutra), cara de congelado 1,1–1,35 s; vaho y «brrr». Rayitas 2D de tinta.
- Plano 2: frontal `orbita` centro [0,1,0] dist. 7, fov 26, elev. 2; `encoge-hombros` + temblor creciente, `ojos 1, cejas 1, sonrisa 0`; termómetro (tinta, sin cifras) de 100 % a 70 %; tarjeta «Tú, sin calcetines.».
- Plano 3: `orbita` azimut 25, dist. 7, fov 26; saltitos alternando `pie-en-el-aire` (muslo 55°, rodilla 90°) y `espejo` cada 0,25 s con `mezclar`, rebote de cadera 5 cm, avanza 0,9 m hacia el fondo; escarcha en ambas plantas (45 → 100 %), termómetro 70 % → 30 %; tarjeta «Brrr.». **Plano 4 debe empezar con el termómetro en 30 %** (`termometro(ctx, 0.3, …)` de `comun13.js`).

### Faltas de biblioteca (para el jefe de animación)
- Pose «pie-en-el-aire alto» (muslo 62°, rodilla 95°) y su versión de saltito (55°/90°): derivadas en `comun13.js`; el Modelador podría subir la pose original.
- Escarcha 2D, vaho, «brrr» y termómetro de tinta: en `comun13.js` (`escarcha`, `vaho`, `brrr`, `termometro`).

## Planos 4–6 (animador de tramo 4–6)

Entregado: `plano-04.mp4` (1,4 s), `plano-05.mp4` (2,0 s), `plano-06.mp4` (1,6 s) + PNG central; fuente en `src/plano-0N.html` y `src/comun-4-6.js`. Total 1–6 = 10,0 s.
- Plano 4: perfil (`orbita` centro [0,1.2,0], dist. 7,2, elev. 3, fov 26, rumbo 90); `puntillas` con marcha ±8° (4 medios pasos, x −0,46 → 0,46, sin deslizar); escarcha 2D en ambas plantas; termómetro 30 % → 10 %; tarjeta «De puntillas.».
- Plano 5: frontal `orbita` centro [0,1.3,0], dist. 7, elev. 2, fov 26; camina z −1,7 → 0 (0,9 s) y mezcla a `yoi`; zapatos (2 volúmenes, propios) en x 0,85, z −2,0; destello de tinta al llegar; tarjeta «Descalzo: la calle se queda [r]fuera[/r].» desde 0 s (legible 2,0 s).
- Plano 6: arranca igual que el 5 (frontal, z −1,7), camina hasta el origen, sube el pie (`poseAire`) y la cámara baja de la frontal a `CAM0` (único reencuadre, 0,55–1,5 s). Termómetro 10 % → 100 % y se apaga 1,3–1,5 s; pregunta desde 0,1 s, se funde 1,4–1,6 s (el Editor puede mantenerla hasta 9,8 s = 1,4 s del plano).
- **Cámara y pose finales (bucle):** `CAM0` = `esc.mirar([-2.5,0.9,6.0],[0,1.0,0],30)`; pose `poseAire(P)` + `temblar` (amp 0,7) con fase 0 en el último fotograma; escarcha 2D r = 38 en talonD–puntaD al 100 %; vaho como el plano 1. Comprobado: último fotograma del plano 6 vs fotograma 0 del plano 1 → 0,4 % de píxeles distintos bajo y 600 px (solo la tarjeta «Diciembre.», que entra a 0,0 s en el plano 1).
- Faltas de biblioteca: `marcha()` (ciclo de paso sin deslizar: integral de |cos|), `crearZapatos`, `crearEscarcha` 3D (no usada) en `comun-4-6.js`.
