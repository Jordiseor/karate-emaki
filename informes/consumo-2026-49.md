# Consumo semana 49 (28 nov – 4 dic 2026)

Fuente: consumo.csv (102 encargos, 1.782 usos de herramientas, 5.811 min). Cálculo con script (`python3`), sin cambios en consumo.csv. El rango incluye el sábado 28 nov, como se pidió; la semana 48 del informe anterior cerraba el viernes 27.

## Totales

- **Tokens de la semana: 5.163.533** (media de 50.623 por encargo; 17,5 usos por encargo).
- Semana 48, cifra publicada: 3.479.198 (23–27 nov). Recalculada con el consumo.csv actual para el mismo rango: 3.886.634 (66 encargos). La diferencia (+407.436) son filas del 27 nov que se apuntaron después del informe 48 (cierres del Sensei e Intendente, guionista e investigador).
- Variación: **+48,4 %** sobre la cifra publicada (+1.684.335); **+32,9 %** sobre la semana 48 recalculada (+1.276.899).
- Sin el sábado 28 nov: 4.871.441 (+25,3 % sobre la recalculada). El sábado suma 292.092 tokens en 7 encargos (v2 de seiza, tigre, cadera y ascensor).

## Reparto por modelo (semana 49)

| Modelo | Tokens | % | Encargos |
| --- | --- | --- | --- |
| sonnet | 4.921.574 | 95,3 | 97 |
| haiku | 174.130 | 3,4 | 4 (todos marketing) |
| opus | 67.829 | 1,3 | 1 (modelador-3d: giro de tobillo del rig y poses kiba-dachi) |

Semana 48 recalculada: sonnet 75,6 %, opus 14,9 %, sonnet→opus 4,5 %, haiku 5,0 %. No hay ninguna fila del Sensei en esta semana.

## Por agente

| Agente | Tokens | % |
| --- | --- | --- |
| Animador (todas las variantes, 45 encargos) | 2.934.009 | 56,8 |
| Editor | 521.331 | 10,1 |
| Investigador | 518.695 | 10,0 |
| Guionista | 481.266 | 9,3 |
| Modelador-3d | 375.935 | 7,3 |
| Marketing | 174.130 | 3,4 |
| Ideas (3 agentes, 30 nov) | 71.007 | 1,4 |
| Tendencias + sonido | 87.160 | 1,7 |

## Tokens por pieza terminada

Reparto por palabra clave del campo pieza; las filas con varias piezas se reparten a partes iguales entre las que aparecen. Columna «semana 49»: solo las filas del 28 nov–4 dic. Columna «acumulado»: todas las fechas del consumo.csv. Las piezas con trabajo del 27 nov (mano vacía v2, notas del móvil v2, puntúa o no? y línea temporal) tienen parte de su coste en la semana 48.

| Pieza | Semana 49 | Acumulado |
| --- | --- | --- |
| 2026-11-18-mano-vacia (v2) | 258.386 | 956.319 |
| 2026-11-23-puntua-o-no (carrusel) | 81.696 | 693.236 |
| 2026-11-23-notas-movil (v2) | 214.890 | 659.609 |
| 2026-12-01-osu | 534.705 | 534.705 |
| 2026-11-30-mae-geri | 510.070 | 510.070 |
| 2026-11-30-funakoshi-maestro | 456.190 | 456.190 |
| 2026-11-27-podio-olimpico | 394.290 | 453.254 |
| 2026-12-01-age-uke | 408.343 | 408.343 |
| 2026-11-30-examen-minuto | 391.905 | 391.905 |
| 2026-11-12-linea-temporal (carrusel) | 38.407 | 299.186 |
| 2026-11-30-tatami-helado | 294.916 | 294.916 |
| 2026-12-01-obi-suelto | 225.430 | 225.430 |
| 2026-12-01-bingo (carrusel) | 115.048 | 115.048 |
| 2026-11-30-dojo-kun (carrusel) | 106.438 | 106.438 |

Media de las 14 piezas: 287.908 tokens en la semana 49 y 436.046 en acumulado. Sin pieza clara quedan 239.334 tokens (4,6 %): reuniones de ideas, informes de tendencias y métricas, y poses compartidas.

## Los 3 encargos más caros y qué cambiarías

1. **animador (jefe) · 2026-11-30-funakoshi-maestro (jefe + plano 1)** · sonnet · 128.946 · 27 usos · 6,1 min (1 dic). Cambiar: el jefe hace el plan y los assets; el plano 1 debe ir en un tramo, para que el jefe no acumule render y revisión de un plano.
2. **animador (tramo B) · 2026-12-01-osu (planos 6-10)** · sonnet · 108.817 · 44 usos · 11,4 min (3 dic). Cambiar: 44 usos superan el tope de 30 de la tabla para una escena. Tramos de 4–5 planos con fotograma de prueba antes del clip completo.
3. **animador (tramo B 5–8) · 2026-11-30-funakoshi-maestro** · sonnet · 106.777 · 62 usos · 46,2 min (1 dic). Cambiar: es el encargo con más usos y minutos de la semana. La bitácora del 1 y 3 dic anota renders lentos y caídas de Chrome por render en paralelo; renderizar de 2 en 2 y dividir en tramos de 3–4 planos. Sin ese reparto, el tope de 30 usos se cumpliría.

Coste extra a vigilar: el Editor rehízo el plano 3 de osu (plano-03.mp4 con 41 fotogramas, luego 75). Montaje y retoques suman 47.518 + 26.835 + 37.794 tokens en osu. Comprobar la duración de cada plano en la hoja, antes de montar.

## ¿Conviene cambiar algún modelo?

No hace falta cambiar ningún modelo de la tabla. El coste está en el número de usos del animador (56,8 % del total), no en el modelo. El único opus de la semana (67.829, modelador-3d) mezcla el giro del rig, que entra en la fila «Biblioteca 3D: personaje y rig» (opus), con poses, que van en sonnet. Conviene apuntarlo en dos filas para que el consumo sea verificable.

## Propuestas para presupuesto.md (no editado; las aplica el Sensei)

| Fila | Cambio propuesto |
| --- | --- |
| Escenas (animador, tramo) · sonnet | Añadir tope de 30 usos por tramo y máximo 4–5 planos por tramo; render de 2 en 2. Dato: funakoshi tramo B 62 usos y 46,2 min; osu tramo B 44 usos. |
| Montaje (editor) · sonnet | Añadir: comprobar la duración de cada plano en fotogramas antes de montar; re-render solo del plano afectado. Dato: osu plano 3 con 41 fotogramas y rehecho a 75 (26.835 tokens del remontaje). |
| Elegir piezas · sensei · opus | Registrar en consumo.csv cada producción del Sensei con su modelo. Esta semana no hay filas del Sensei; la semana 48 tuvo 580.000 tokens en opus en 8 filas. Sin registro no se puede verificar la regla del 27 nov. |

## Notas para el Sensei

- Ninguna fila del Sensei esta semana: confirmar si la producción no se apuntó o no pasó por el sistema.
- Algunas filas no llevan slug («copys mae-geri+podio+funakoshi+examen+bingo», «poses 2026-12-01», «tanda poses osu/age-uke/obi»). El reparto por pieza es aproximado.
- Los encargos de la pieza 2026-11-30-kiba-dachi siguen en curso (8 planos); no están en la lista de terminadas.
- Falta apuntar el cierre de esta semana (intendente, 4 dic) cuando termine.
