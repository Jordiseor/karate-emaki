# Plan de escenas 3D: mae-geri (30 s, 11 planos)

Fuente: `src/plano-NN.html` + `src/comun.js` (helpers comunes; los tramos lo importan y NO lo editan: lo que les falte, lo definen en su plano y lo apuntan abajo en «Faltas»).
Salida por plano: `plano-NN.mp4` (1080x1920, 30 fps) + `plano-NN.png` (fotograma central). Render `escala: 0.5`. Un solo reencuadre de cámara por plano como máximo.
Render: `node animacion/render.mjs piezas/2026-11-30-mae-geri/escenas3d/src/plano-NN.html --out plano-NN.mp4 --png plano-NN.png` (1,5 s/fotograma: lanzarlo en segundo plano, el límite de la herramienta es 2 min). Hoja: `animacion/lib/hoja.sh plano-NN.mp4 hoja-plano-NN.png 6`.

## Reparto
- Jefe: plano 1 (hecho).
- **Tramo A: planos 2–6** (3,5 + 2,5×4 = 13,5 s).
- **Tramo B: planos 7–11** (2,5×3 + 3,0×2 = 13,5 s).

## Tiempos (duración del clip = `window.DURACION`)
| Plano | Dur. | Cámara | Poses |
| --- | --- | --- | --- |
| 1 | 3,0 | `CAM.lateral` | neutra → rodilla-baja (hecho) |
| 2 | 3,5 | `lateral` → `CAM.pierna` (reencuadre único 0,3–1,0 s) | neutra → rodilla-baja → chudan «apagado» (mezcla máx. 0,35 hacia chudan, el pie no llega a la cintura); cámara lenta suave |
| 3 | 2,5 | `CAM.medio`, fija | rodilla-baja → recoge hacia neutra; cadera quieta; flecha roja abajo en la cintura + «cadera ausente» sin números |
| 4 | 2,5 | `CAM.partida` (2 karatekas en x = ∓`PARTIDA_X`) | izq. rodilla-baja congelada (con `velo('izq')`); der. neutra → prep en ≈0,3 s |
| 5 | 2,5 | `mirar` cerca del pie (reencuadre único: sube desde la cadera) | prep congelada |
| 6 | 2,5 | `CAM.lateral` | prep → chudan rápida con parada seca; mantener 0,3 s estirada |
| 7 | 2,5 | `CAM.lateral` | chudan → prep → neutra (retorno más rápido que la extensión) |
| 8 | 2,5 | `CAM.medio` pequeño (karateka a escala reducida, abajo) | recoge la pierna a un lado (prep ↔ neutra) |
| 9 | 2,5 | `CAM.partida` | izq: ciclo plano 2 (rodilla-baja); der: ciclo plano 6 (prep → chudan) |
| 10 | 3,0 | `CAM.medio` | neutra, sin patada alta; círculo 2D en cadera/muslos y trazo «estirar» suave sobre la pierna |
| 11 | 3,0 | `CAM.lateral` | prep congelada (rodilla arriba), trayectoria roja visible, pregunta sobre el tatami |
Total: 3,0 + 13,5 + 13,5 = 30,0 s (tiempos exactos del storyboard).

## Convenciones (obligatorias para que unan)
- **Personaje:** `iniciar()` crea un solo karateka, cinturón `verde` (constante `CINTURON`), rumbo 90, dōjō de madera (`suelo: 'madera'`), luz de biblioteca. Vista lateral = rumbo 90 con `azimut: 0` (convención de la biblioteca; el storyboard dice «azimut 90»: es esta vista).
- **Pie de apoyo anclado:** SIEMPRE `poner(k, pose, ax)` (ancla el tobillo izquierdo en x = `ax`, z = 0). No uses `k.aplicarPose` a secas: chudan lleva gira 33° y el pie desliza al mezclar con neutra. Mezclas con `mz(P)('neutra','mae-geri-prep', f)` o `mezclar`.
- **Pantalla partida (planos 4 y 9):** NO se usan dos viewports. Dos karatekas (`k` y uno nuevo con `new Karateka3D({cinturon: CINTURON})`) en x = −`PARTIDA_X` (izq., error) y +`PARTIDA_X` (der., correcto), mismo rumbo 90, cámara `CAM.partida` (azimut 0, centrada en x = 0). Tras `esc.dibujar`, `velo(ctx,'izq',0.55)` atenúa la mitad del error y `filete(ctx)` pinta el corte central (x = 536–544). Cada mitad ocupa 540 px: rótulos dentro de su mitad. Pasa `ax` a `poner`.
- **Trayectoria roja de la rodilla:** `rastro(ctx, esc, m, fn, p, { punto:'rodillaD', ax })` con `m = crearMuestreador()` (karateka invisible, fuera de la escena) y `fn(u)` = la misma función de pose del karateka visible. Se dibuja DESPUÉS de `esc.dibujar` y antes del texto; `p` va de 0 a 1 con el avance de la acción (la estela crece con la rodilla). Rojo `#C8102E`, grosor 14, punta de flecha. Esquemática: sin cifras ni ángulos. Error = arco corto y bajo; correcto = arco alto hacia el pecho.
- **Aspa roja** (plano 2): `aspa(ctx, x, y, {prog})` sobre el punto medio de la trayectoria.
- **Números 1-2-3:** `numero(ctx, t, n, { t0 })`, rojo grande (260 px) con rebote, esquina izquierda, y ≥ 250. Planos 4, 6 y 7 (1, 2, 3). Con el texto de la tarjeta debajo (`tarjeta`, y ≈ 330–400 según líneas).
- **Texto:** SOLO `tarjeta` / `pequeno` / `overlay` (zona segura: 250 px arriba, 350 abajo; títulos ≥ 72, resto ≥ 48 px). Tinta sobre papel; rojo solo en la trayectoria, flechas, números y datos clave. La tarjeta debe verse desde t = 0 (`t0: -1`). Textos del storyboard, literales.
- **Marca de objetivo (planos 1 y 9):** línea 2D punteada `objetivo(ctx, x, y0, y1)`; x proyectado de un punto de mundo `objX = pie.x + 0.5` (en el 9 correcto: el pie sí llega a ella).
- **Cara:** `k.cara({...})` desde `iniciar` ya sale neutra; en el plano 3 «algo falla» = cejas −0,5, ojos 0,3.
- **Corte:** cada plano empieza y acaba en pose coherente con el vecino (2 → 3: acaba en rodilla-baja estirada; 5 → 6: ambos con prep; 6 → 7: chudan; 7 → 8: neutra).
- **Seguridad:** el aviso obligatorio va en el **plano 10** (3 s legibles): «Calienta cadera e isquios antes» + pequeño «No fuerces la altura», cartel 2D de tinta con borde rojo. Sin patada alta ni estiramiento forzado; ese plano no lleva ningún golpe.
- **Plano 8:** «Manual JKA» ≥ 48 px visible todo el plano; barras Patada (3) y Recogida (7), la segunda en rojo; nunca decir «medido». **Plano 9:** atribución «JKA» pequeña; sin comillas.
- Fuera: keage/kekomi, «patada de chicle», cifras de tiempo, grados o cm.

## Reparto de rutas
- Tramo A escribe `src/plano-02..06.html`, `plano-0N.mp4/png`. Tramo B escribe `src/plano-07..11.html`, `plano-0N.mp4/png`. Nada fuera de `escenas3d/`.

## Faltas de biblioteca / avisos
- Pose `neutra` no es un JSON: viene incorporada (`P.neutra`), úsala igual.
- Si hace falta un helper nuevo (barras del plano 8, cartel del plano 10, círculo 2D), defínelo en el propio plano y apúntalo aquí:
  - (tramo A)
  - (tramo B) `src/tramo-b.js` reexporta `comun.js` y añade `barra()` (plano 8). Cartel del plano 10 y círculo 2D definidos dentro de `plano-10.html`. Plano 9 importa `Karateka3D` directo de la biblioteca (comun.js no lo exporta). Planos 8 y 9 ajustan `esc.escena.fog` (near/far) porque la niebla por defecto borra al karateka a distancia > 9 m. Plano 9: cámara `partida` con centro x = 0,4, distancia 14,5 (a 9,5 la patada cruza la mitad y se corta por los bordes).
