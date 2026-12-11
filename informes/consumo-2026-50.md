# Consumo semana 50 (5–11 dic 2026)

Fuente: consumo.csv, filas con fecha 2026-12-05 a 2026-12-11 (78 encargos, 1.679 usos, 745 min). Leído con python (csv manual: 2 filas tienen comas sin comillas en el campo pieza). consumo.csv sin cambios. El consumo propio del Intendente de esta sesión (unos 60.000 tokens, 11 usos de herramientas) no está en el csv; que lo apunte el Sensei.

## Totales

- **Tokens de la semana: 4.866.220** (media 62.387 por encargo).
- Semana 49 (5.163.533): **−5,8 %** en tokens, pero con 24 % menos encargos (102 → 78). Por encargo sube un 23 %.

## Por modelo

| Modelo | Tokens | % | Semana 49 | Encargos |
| --- | --- | --- | --- | --- |
| sonnet | 4.071.957 | 83,7 | 95,3 % | 70 |
| opus | 685.000 | 14,1 | 1,3 % | 6 (todos del Sensei) |
| haiku | 109.263 | 2,2 | 3,4 % | 2 (marketing) |

## Por agente

| Agente | Tokens | % | Encargos |
| --- | --- | --- | --- |
| Animador | 2.830.355 | 58,2 | 40 |
| Sensei | 685.000 | 14,1 | 6 |
| Editor | 450.446 | 9,3 | 11 |
| Investigador | 295.019 | 6,1 | 7 |
| Guionista | 234.287 | 4,8 | 6 |
| Modelador-3d | 129.973 | 2,7 | 2 |
| Marketing | 109.263 | 2,2 | 2 |
| Ideas (3 agentes) | 95.027 | 2,0 | 3 |
| Tendencias | 36.850 | 0,8 | 1 |

## Tokens por pieza terminada

Piezas que llegaron a aprobación o programada esta semana. Filas con varias piezas repartidas a partes iguales (el copy de 5 piezas, 61.280 tokens, entre las 5). Solo cuenta lo de esta semana: kiba-dachi y tres-uke tienen parte de su coste en la semana 49.

| Pieza | Tokens |
| --- | --- |
| alcance-zuki | 509.368 |
| kokutsu-dachi | 487.553 |
| punto-zanshin | 471.719 |
| itosu | 460.904 |
| campeonato-1957 | 454.854 |
| diccionario-dojo | 382.105 |
| sensei-significado | 369.603 |
| primer-dia-obi | 362.227 |
| primer-entreno-ano | 305.425 |
| tres-uke | 99.450 |
| kiba-dachi | 89.662 |

Media de las 11: 362.988 tokens. Sin pieza clara: 873.349 (17,9 %): producción del Sensei (685.000), ideas (95.027), tendencias (36.850) y la tanda de poses del 7 dic (56.472).

## Los 3 encargos más caros y cómo abaratarlos

1. **animador · 2026-12-04-itosu (tramo B, planos 1–6)** · sonnet · 164.329 · 63 usos · 13,8 min (7 dic). Pasa el tope de 30 usos del tramo. Cambiar: tramos de 3 planos y un solo reencuadre; si se pasa de 30 usos, parar y repartir antes de seguir.
2. **sensei · producción 7 dic** (buzón, reparto, 6 hojas, revisión final, métricas, oficina, cierre) · opus · 160.000 · 75 usos · 125 min. Cambiar: buzón, Metricool, métricas y cierre a haiku; opus solo para la revisión final.
3. **sensei · producción 8 dic** (buzón, Metricool, reparto, 5 hojas, revisión, métricas, oficina, cierre) · opus · 140.000 · 45 usos · 70 min. Mismo cambio.

El Sensei suma 685.000 tokens en 6 filas (14,1 %, 5 de ellas de producción diaria). La regla de cambiar lo mecánico a haiku (presupuesto del 27 nov) sigue sin cumplirse.

## Límites incumplidos

12 de 30 tramos y retoques de animación superan 30 usos (el tope de presupuesto.md): itosu B 63 y C 39; punto y zanshin A 33, B 34, C 31; primer día con el obi A 37; alcance A 34; diccionario C 33; campeonato B 42; kokutsu-dachi A 39 y B 49; primer entreno B 31. Los tramos de 4–5 planos no han bajado el consumo del animador (2,93 M en la 49 → 2,83 M aquí, −3,5 %).

## Cambios de modelo

- Ningún cambio en sonnet para animación, edición, guion e investigación: el coste sale de los usos de herramientas, no del modelo.
- Sí: el Sensei pasa lo mecánico a haiku (ver propuestas). Opus no sube a nada más.

## Propuestas para presupuesto.md (no editado)

1. Fila «Bitácora, tablero, archivo»: añadir «producción diaria del Sensei (buzón, Metricool, métricas, cierre) en haiku; opus solo para elegir piezas y revisión final; tope de 60.000 tokens y 25 usos por producción diaria».
2. Fila «Escenas 3D» y «Escenas»: «al llegar a 30 usos, el tramo para y se reparte en dos; no se extiende». Los 12 casos de esta semana muestran que la regla actual no frena.
3. Fila «Montaje»: sin cambios; el editor cumple (450.446 en 11 encargos).
4. Fila «Poses y escenarios 3D»: sin cambios; 129.973 tokens en 2 encargos, dentro de lo esperado.

Pendiente para el Sensei: apuntar en consumo.csv su propia producción de esta semana (las 6 filas ya están) y el cierre del Intendente.
