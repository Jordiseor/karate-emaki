# Consumo semana 51 (12–18 dic 2026)

Fuente: consumo.csv, filas con fecha 2026-12-12 a 2026-12-18. Leído con python (2 filas con comas en el campo pieza). consumo.csv sin cambios. El consumo del Intendente de esta sesión (unos 35.000 tokens, 14 usos de herramientas, aproximado) no está en el csv.

## Totales

- **Tokens de la semana: 1.878.145** (34 encargos, 615 usos, 273,5 min). Media 55.240 por encargo.
- Semana 50 (4.866.220, 78 encargos): **−61 %** en total, pero solo por el número de filas (34 frente a 78). Por encargo baja un 11,5 %.
- Aviso: sin filas el 12 y el 13 dic, y 15 filas el 14 dic. Si el resto del trabajo no se ha apuntado, la cifra de la semana está infracontada. Que el Sensei revise el csv antes de comparar.

## Por modelo

| Modelo | Tokens | % | Semana 50 | Encargos |
| --- | --- | --- | --- | --- |
| sonnet | 1.421.539 | 75,7 | 83,7 % | 27 |
| opus | 415.000 | 22,1 | 14,1 % | 6 (todos del Sensei) |
| haiku | 41.606 | 2,2 | 2,2 % | 1 (marketing) |

## Por agente

| Agente | Tokens | % | Encargos | Usos |
| --- | --- | --- | --- | --- |
| Animador | 861.487 | 45,9 | 12 | 247 |
| Sensei | 415.000 | 22,1 | 6 | 163 |
| Investigador | 173.496 | 9,2 | 4 | 61 |
| Editor | 172.641 | 9,2 | 3 | 71 |
| Ideas (3 agentes) | 93.331 | 5,0 | 3 | 30 |
| Guionista | 85.240 | 4,5 | 4 | 17 |
| Marketing | 41.606 | 2,2 | 1 | 11 |
| Tendencias | 35.344 | 1,9 | 1 | 15 |

## Tokens por pieza

Las cuatro piezas llegaron a revisión final y están en aprobación de Jorge (ninguna aprobada ni programada todavía). Coste de cada pieza en la semana, sin la producción diaria del Sensei:

| Pieza | Tokens | Usos | Notas |
| --- | --- | --- | --- |
| kiai-fuerza | 446.332 | 144 | el más caro; tramo C 106.649 |
| carta-reyes | 355.107 | 115 | jefe 91.590 |
| mawashi-pie-apoyo | 352.459 | 99 | tramo A 89.926 |
| kagami-biraki | 138.966 | 38 | carrusel |

Media de las cuatro: 323.216 tokens. Si se reparte la producción del Sensei (415.000) a partes iguales, suma unos 103.750 por pieza.

## Los 3 encargos más caros y cómo abaratarlos

1. **sensei · reunión de ideas 14 dic** · opus · 120.000 · 40 usos · 25 min. Buzón, Metricool, oficina y cierre van a haiku; opus solo para elegir las cuatro piezas.
2. **animador · 2026-12-14-kiai-fuerza (tramo C)** · sonnet · 106.649 · 22 usos · 15,2 min. La bitácora del 15 dic dice que hubo renders caídos por memoria con 8 tramos en 2 núcleos, y repetidos. Cambiar: máximo 4 tramos a la vez y no repetir render sin fotograma de prueba previo.
3. **animador · 2026-12-14-carta-reyes (jefe)** · sonnet · 91.590 · 18 usos · 5,7 min. Plan y assets nuevos (caja, calcetines, bufanda, libro, lavadora, obi, pergamino, sello). Cambiar: reutilizar lo que ya esté en `animacion/` y dibujar solo lo que falte.

## Límites incumplidos

- Tramos de animación: 8 en la semana. Dos superan 30 usos: kiai-fuerza tramo A (32) y carta-reyes tramo B (32). Carta-reyes tramo A queda justo en 30. Semana 50: 12 de 30 tramos por encima. Mejora, pero la regla de parar a 30 usos no se ha cumplido en los dos casos.
- **Sensei en opus:** el presupuesto del 11 dic dice que la producción diaria va en haiku (tope 60.000 tokens y 25 usos). En el csv las seis filas del Sensei son opus. Dos de ellas superan el tope: producción 17 dic (70.000 tokens, 30 usos) y reunión de ideas 14 dic (120.000, 40 usos). Hay que confirmar si la regla no se aplicó o si el csv registra mal el modelo.

## Cambios de modelo

Ninguno. Sonnet sigue para animación, edición, guion e investigación; el coste viene de los usos de herramientas y de los renders repetidos, no del modelo. Opus solo debe quedar para elegir piezas y la revisión final.

## Propuestas para presupuesto.md (no editado)

1. Fila «Bitácora, tablero, archivo»: la producción diaria del Sensei (buzón, Metricool, métricas, oficina, cierre) va en haiku, con tope de 60.000 tokens y 25 usos. Opus solo para elegir piezas y la revisión final. Se aplicó en la semana 50 y en esta no se cumple (5 de 6 filas en opus).
2. Filas «Escenas» y «Escenas 3D»: máximo 4 tramos a la vez; al llegar a 30 usos el tramo para y lo que falte pasa a otro tramo.
3. Fila «Base de animación nueva» / jefe de animación: plan y assets reutilizando `animacion/`; sin renders de tramos desde el jefe.
4. Fila «Montaje», «Poses y escenarios 3D», «Copys» y «Tendencias»: sin cambios. Coste dentro de lo esperado (editor 172.641 en 3 encargos; marketing 41.606 en 1).
