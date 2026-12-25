# Consumo semana 52 (21–25 dic 2026)

Fuente: consumo.csv, filas con fecha 2026-12-21 a 2026-12-25 (36 filas, leídas con python). consumo.csv sin cambios. El consumo del Intendente de esta sesión no está en el csv.

Aviso de formato: las filas del 7 y el 10 dic (modelador-3d y marketing) tienen comas sin comillas en el campo pieza y se leen mal con un csv estándar. Conviene entrecomillarlas.

## Totales

- **Tokens de la semana: 2.346.295** (36 encargos, 526 usos, 295,7 min). Media 65.175 por encargo.
- Semana 51 (1.878.145, 34 encargos, 55.240 por encargo): **+25 %** en total, +6 % en encargos, **+18 % por encargo**. Usos −14 %; minutos +8 %.
- La ventana tiene 5 días frente a los 7 de la semana 51. Por día, el consumo sube aún más: 469.000 frente a 268.000.

## Por modelo

| Modelo | Tokens | % | Semana 51 | Encargos |
| --- | --- | --- | --- | --- |
| sonnet | 1.519.795 | 64,8 | 75,7 % | 25 |
| opus | 475.000 | 20,2 | 22,1 % | 6 (todos del Sensei) |
| haiku | 351.500 | 15,0 | 2,2 % | 5 (3 métricas del Sensei, marketing, métricas generales) |

## Por agente

| Agente | Tokens | % | Encargos | Usos |
| --- | --- | --- | --- | --- |
| Animador | 814.256 | 34,7 | 11 | 157 |
| Sensei | 691.203 | 29,5 | 9 | 178 |
| Editor | 225.327 | 9,6 | 4 | 58 |
| Guionista | 206.351 | 8,8 | 3 | 21 |
| Investigador | 150.518 | 6,4 | 3 | 55 |
| Ideas (3 agentes) | 85.651 | 3,7 | 3 | 22 |
| Métricas generales | 78.000 | 3,3 | 1 | 8 |
| Marketing | 57.297 | 2,4 | 1 | 11 |
| Tendencias | 37.692 | 1,6 | 1 | 16 |

## Tokens por pieza terminada

Coste directo (investigación, guion, animación, montaje):

| Pieza | Tokens | Usos | Encargos | Animación (jefe + tramos + retoques) |
| --- | --- | --- | --- | --- |
| 2026-12-21-armas-okinawa | 502.839 | 105 | 8 | 304.999 (61 %) |
| 2026-12-21-ma-ai | 487.041 | 109 | 7 | 300.874 (62 %) |
| 2026-12-21-fila-dojo | 406.572 | 77 | 6 | 234.709 (58 %) |

Media directa: 465.484 por pieza. Lo compartido (949.843: producción y reunión del Sensei, ideas, tendencias, métricas y copys de cuatro piezas ya en calendario) repartido a partes iguales suma unos 316.600 más, unos **782.000 por pieza**. Es una cota alta: incluye trabajo de piezas futuras.

## Los 3 encargos más caros y qué cambiaría

1. **animador · 2026-12-21-ma-ai (jefe)** · sonnet · 141.861 · 25 usos · 7,6 min. Plan y assets: antes de dibujar, lista de lo que falta en `animacion/`. Tope de 20 usos para el jefe; el resto va en tramos.
2. **animador · 2026-12-21-armas-okinawa (jefe)** · sonnet · 115.578 · 21 usos · 5,2 min. Mismo cambio: reutilizar assets de armas ya existentes antes de dibujar.
3. **animador · 2026-12-21-fila-dojo (jefe)** · sonnet · 107.134 · 17 usos · 4,8 min. Reutilizar personajes de fila de `animacion/`; no repetir el plan completo en el jefe.

Los tres son jefes de animación. El coste viene de los usos de herramientas, no del modelo.

## Tramos por encima de 30 usos

Ninguno. El máximo es 14 usos (armas-okinawa tramo A). Sin incumplimientos en animación.

Fuera de tramos, el Sensei sí supera sus topes: producción 21 dic con 40 usos (95.000 tokens) y producción 22 dic con 30 usos (90.000). El tope de presupuesto son 25 usos.

## Modelos

- **Sensei en opus:** las cinco producciones diarias (21 a 25 dic, 385.000 tokens) van en opus. El presupuesto dice haiku, con tope de 60.000 tokens y 25 usos. Cuatro superan los 60.000 tokens y dos superan los 25 usos. Solo la reunión de ideas del 21 dic (90.000) debe ir en opus, porque elige piezas.
- **Métricas del Sensei en haiku:** 3 encargos, 216.203 tokens (70.000 a 78.000 cada uno) con 6 a 8 usos. Es caro para haiku. Propuesta: leer solo las filas nuevas de `metricas.csv` y pasar la lectura de Metricool a una vez por semana.
- **Guionista:** 66.000 a 75.000 tokens por encargo con 7 usos. Propuesta: leer el dosier por secciones, no entero.
- Sonnet sigue para animación, guion, montaje e investigación. No cambiar la tabla de modelos.

## Propuestas para presupuesto.md (no editado)

Ver la respuesta del Intendente. Resumen: producción diaria del Sensei en haiku, con opus solo para elegir piezas y revisión final; métricas semanales en lugar de diarias; topes de 20 usos para el jefe de animación.
