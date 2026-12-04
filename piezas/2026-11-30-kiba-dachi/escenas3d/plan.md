# Plan de escenas 3D: kiba-dachi (25 s, 8 planos)

Fuente: `src/plano-NN.html` + `src/comun.js` (los tramos lo importan y NO lo editan: lo que falte lo definen en su plano y lo apuntan en «Faltas»).
Salida por plano: `plano-NN.mp4` (1080x1920, 30 fps) + `plano-NN.png` (fotograma central). Render `escala: 0.5`, un Chrome cada vez.
Render: `node animacion/render.mjs piezas/2026-11-30-kiba-dachi/escenas3d/src/plano-NN.html --out piezas/2026-11-30-kiba-dachi/escenas3d/plano-NN.mp4 --png piezas/2026-11-30-kiba-dachi/escenas3d/plano-NN.png`. Prueba antes: `--t 2 --png <ruta propia>`. Referencia: `src/plano-01.html`.
Estilo común: un único karateka, cinturón **verde**, dōjō de madera, luz de biblioteca, `vineta:true`; tarjeta 84 px arriba (y 290, `tarjeta`), rojo solo en flechas dedo-rodilla, cruce del error y «alineado / no alineado».

## Reparto
- Jefe: ha animado los 8 planos como referencia (ver «Estado»); los tramos solo retocan.
- **Tramo A: planos 1–4** (3,0 s cada uno = 12,0 s; todo lo cenital y el cuadro «No alineado/Alineado»).
- **Tramo B: planos 5–8** (3,0 + 3,0 + 3,5 + 3,5 = 13,0 s; frontal/perfil).
Total 25,0 s. Nota: la duración del storyboard (plano 7: 18,0–21,5; plano 8: 21,5–25,0) da 3,5 s a los dos últimos.

## Tiempos
| Plano | Tiempo | Dur. | Cámara | Poses / contenido |
| --- | --- | --- | --- | --- |
| 1 | 0,0–3,0 | 3,0 | `frontal` fija | `kiba-dachi-cerrado` desde el fotograma 0 (mezcla 0,72→1 de `kiba`→`cerrado`); 2 flechas rojas hacia el centro en las rodillas (1,0 s); cara «ups»; etiqueta «kiba-dachi: postura del jinete» 0,45–2,6 s |
| 2 | 3,0–6,0 | 3,0 | `frontal` → `cenital` (0,6 s, `easeInOut`) | `kiba-dachi`; flechas rojas dedo → delante (0,9 s) |
| 3 | 6,0–9,0 | 3,0 | `cenital` fija | `kiba` f 0→1 (0,4–1,4 s); flecha de rodilla se cruza con la del pie; `cuadro(0)` «No alineado» |
| 4 | 9,0–12,0 | 3,0 | `cenital` fija | `kiba` f 1→0 `easeOut`; flechas paralelas; `cuadro(1)` «Alineado» a 1,2 s |
| 5 | 12,0–15,0 | 3,0 | `piernas` (dolly lento) | `kiba-dachi`; vertical discontinua rodilla→suelo, marca roja junto al dedo gordo; flechitas muslo hacia fuera |
| 6 | 15,0–18,0 | 3,0 | `perfil` | `kiba-dachi` rumbo 90; vertical por la espalda y horizontal por la cadera (tinta); aspa roja del trasero sacado (sin pose fantasma) |
| 7 | 18,0–21,5 | 3,5 | `frontal` cerrada, dolly lento | `kiba-dachi` + brazo derecho abierto con palma («con calma»), ceja alzada; tarjeta + «Consulta a tu profesor» |
| 8 | 21,5–25,0 | 3,5 | `frontal` con dolly mínimo | `kiba-dachi`, sonrisa; pregunta; visto rojo discreto a 1,2 s |

## Convenciones (obligatorias para que unan)
- `iniciar({ rumbo })` de `comun.js`: defensor `verde`; frontal rumbo 0, perfil rumbo 90. Cenital = `CAM.cenital` (elevación 60, no 85: a 85° cabeza y muslos tapan los pies).
- Mezcla de rodillas SIEMPRE con `C.kiba(P, f)` (pies quietos). **Nunca** `neutra` → `kiba-dachi` con `mezclar` (los pies deslizan): por eso el plano 1 empieza ya en kiba (cortar, no bajar).
- Flechas con `C.proy` / `C.pxP` en el suelo (`y` 0,03), `C.flecha2D`. Cuadro 2D `C.cuadro(ctx, 0|1)` en y 1400–1570 (zona segura abajo ≤ 1570).
- Texto solo por `tarjeta`, `pequeno`, `cuadro`; sin cifras de anchura ni grados (el dosier prohíbe atribuir anchura a la JKA).
- Cortes: 1→2 y 7→8 comparten pose y cámara base; 3→4 comparten cámara cenital y pose (4 empieza en `cerrado`); 4 acaba alineado y 5 empieza en `kiba-dachi`.
- Etiqueta «modelo simplificado»: no hace falta (no hay cifras ni física).
- Poses usadas: `kiba-dachi`, `kiba-dachi-cerrado` (README 2026-12-04). Sin poses nuevas.

## Faltas de biblioteca / avisos
- Plano 6: no hay pose «trasero sacado»; se resuelve con aspa 2D (el storyboard permite suprimirlo). Si Jorge lo quiere, pedirlo al Modelador 3D (`kiba-dachi-trasero`).
- Plano 7: el gesto «con calma» es una modificación de `brazoD` sobre `kiba-dachi` (adelante 25, abre 22, codo 70, mano abierta); «sube un poco» no se hace (no hay kiba más alta con los mismos pies).
- Plano 1: el storyboard pedía bajar desde `neutra`; se omite por el deslizamiento de pies (fotograma 0 ya en kiba, como pide el gancho).
- Kiba algo alta (cadera 0,76 m): se nota en perfil.
