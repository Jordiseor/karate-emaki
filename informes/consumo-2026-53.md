# Consumo semana 53 (28 dic 2026 – 1 ene 2027)

Fuente: consumo.csv, filas con fecha 2026-12-28 a 2027-01-01 (45 filas, leídas con el módulo csv de python; las 498 filas del fichero tienen 7 campos, no hay comas sin comillas que rompan la lectura). consumo.csv sin cambios. El consumo del Intendente de esta sesión no está en el csv.

## Totales

- **Tokens de la semana: 2.805.207** (45 encargos, 662 usos, 327,2 min). Media **62.338 por encargo**.
- Semana 52 (2.346.295, 36 encargos, 65.175 por encargo): **+19,6 %** en total, **+25 %** en encargos, **−4,4 %** por encargo. Usos +25,9 %; minutos +10,7 %.
- Ventana de 5 días, igual que la semana 52.

## Por modelo

| Modelo | Tokens | % | Semana 52 | Encargos |
| --- | --- | --- | --- | --- |
| sonnet | 1.743.890 | 62,2 | 64,8 % | 30 |
| haiku | 606.317 | 21,6 | 15,0 % | 8 (6 del Sensei: métricas y fuentes.md; 2 de marketing) |
| opus | 455.000 | 16,2 | 20,2 % | 7 (todos del Sensei) |

## Por agente

| Agente | Tokens | % | Encargos | Usos |
| --- | --- | --- | --- | --- |
| Animador | 892.322 | 31,8 | 13 | 182 |
| Sensei (opus y haiku) | 925.300 | 33,0 | 13 | 206 |
| Guionista | 232.522 | 8,3 | 4 | 31 |
| Investigador | 226.289 | 8,1 | 4 | 86 |
| Editor | 223.741 | 8,0 | 4 | 58 |
| Marketing | 136.017 | 4,8 | 2 | 33 |
| Tendencias | 51.630 | 1,8 | 1 | 25 |
| Ideas (3 agentes) | 107.923 | 3,8 | 3 | 40 |
| Descargas sueltas (boletín WKF, sin abrir) | 9.463 | 0,3 | 1 | 1 |

## Tokens por pieza terminada

Cuatro piezas con montaje registrado en la semana (dosier, storyboard, animación y montaje):

| Pieza | Tokens | Usos | Encargos | Animación (jefe + tramos) |
| --- | --- | --- | --- | --- |
| 2026-12-28-saludo-dojo | 432.790 | 95 | 7 | 253.009 (58,5 %) |
| 2026-12-28-respirar-kata | 425.104 | 91 | 6 | 230.855 (54,3 %) |
| 2026-12-28-convocatoria-9 | 370.443 | 90 | 6 | 221.917 (59,9 %) |
| 2026-12-28-tatami-quien (carrusel) | 346.537 | 81 | 6 | 186.541 (53,8 %) |

Suman 1.574.874 (56 %) con 357 usos. Lo compartido (1.230.333, 44 %: producción y reuniones del Sensei, métricas, ideas, tendencias, copys y boletín) repartido a partes iguales suma unos 307.600 por pieza, unos **701.000 por pieza** como cota alta. Incluye trabajo de piezas futuras.

## Los 3 encargos más caros y qué cambiaría

1. **animador · 2026-12-28-convocatoria-9 (jefe)** · sonnet · 93.845 · 18 usos · 4,4 min (29 dic).
2. **animador · 2026-12-28-respirar-kata (jefe)** · sonnet · 93.177 · 17 usos · 4,2 min (29 dic).
3. **animador · 2026-12-28-tatami-quien (jefe)** · sonnet · 89.094 · 15 usos · 3,5 min (29 dic).

Cuarto: saludo-dojo (jefe), 88.947 con 12 usos. Los cuatro jefes pasan los 88.000 tokens con pocos usos: el coste no viene de las herramientas sino de lo que el jefe lee y escribe (hipótesis a confirmar con el Animador; no he visto las sesiones). Cambiaría: el jefe lee solo la sección de plan de `animacion/` y la ficha de estilo, nunca el dosier entero; un tope de 60.000 tokens por jefe; el plan de estilo común se escribe una vez para las cuatro piezas del mismo lote.

## Tramos por encima de 30 usos

Ninguno por encima de 30. Hay dos encargos justo en 30 (producción del Sensei del 29 dic y producción con «programar x5» del 1 ene). Ambos superan el tope de 25 usos del Sensei en producción.

## Modelos

- **Producción diaria del Sensei en opus:** 340.000 tokens en cinco producciones (28 dic a 1 ene), más reunión de ideas (70.000) y el informe mensual (45.000). `presupuesto.md` dice haiku para la producción, con tope de 60.000 tokens y 25 usos. Tres de las cinco superan 60.000 tokens (85.000, 70.000 y 65.000) y dos superan 25 usos (30 y 30). La propuesta de la semana 52 sigue sin aplicarse.
- **Métricas del Sensei en haiku:** cinco encargos de Metricool y metricas.csv, 395.765 tokens (14 % de la semana), con 7 a 9 usos cada uno, uno al día. Propuesta: una lectura semanal, el viernes.
- **Copys y fuentes.md en haiku:** correcto (copys 76.522 con 26 usos; fuentes.md 74.535 con 11 usos). Sin cambio.
- **Animación:** jefe y tramos en sonnet, sin cambio. Opus solo para reunión de ideas y revisión final, como dice la tabla.

## Propuestas para presupuesto.md (no editado)

Ver la respuesta del Intendente. Resumen: producción diaria del Sensei a un agente haiku (opus solo para reunión de ideas y revisión final); métricas de Metricool una vez por semana; tope de 60.000 tokens por jefe de animación y lectura por secciones de `animacion/`.
