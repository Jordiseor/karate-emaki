# Presupuesto (lo mantiene el Intendente)

| Encargo | Agente | Modelo | Límites |
| --- | --- | --- | --- |
| Reunión de ideas | ideas-* | sonnet | 8 búsquedas por agente |
| Elegir piezas | sensei | opus | Sin búsquedas |
| Dosier | investigador | sonnet | 12 búsquedas, 10 páginas; mirar antes fuentes.md |
| Storyboard | guionista | sonnet | Sin búsquedas; leer el dosier por secciones, no entero |
| Jefe de animación (plan y assets) | animador (jefe) | sonnet | Antes de dibujar, lista de lo que falta en `animacion/`; lee storyboard, no el dosier; tope 20 usos y 60.000 tokens; no renderiza tramos |
| Base de animación nueva | animador (jefe) | opus | Solo la primera vez o con un estilo nuevo; no aplica si la base ya existe en `animacion/` |
| Escenas | animador (tramo) | sonnet | Fotograma de prueba antes del clip |
| Biblioteca 3D: personaje y rig | modelador-3d | opus | Solo si falta en `animacion/3d/` (mirar antes su README) |
| Poses, escenarios y objetos 3D sobre la base | modelador-3d | sonnet | Reutilizar `animacion/3d/`; fotograma de prueba; un encargo con lista cerrada de poses por tanda (no uno por pieza), unos 30 usos de herramientas; no rehacer poses que ya existan; fotograma de prueba por pose nueva antes de la hoja |
| Escenas 3D | animador (tramo) | sonnet | Render a escala 0,5 (~1,5 s/fotograma); fotograma de prueba antes del clip; como mucho un reencuadre por plano; tramos de 4–5 planos como máximo y tope de 30 usos por tramo; render de 2 en 2 (más tumba Chrome); se sube a opus solo si la hoja falla, con el motivo anotado en consumo.csv |
| Voz y mezcla | sonido | sonnet | Sin búsquedas; `herramientas/instalar-voz.sh` al empezar |
| Montaje (2D y 3D) | editor | sonnet | Sin búsquedas; comprobar la duración en fotogramas de cada plano antes de montar y re-renderizar solo el plano afectado; el Sensei no monta, revisa |
| Retoques de montaje | editor | sonnet | Lista cerrada de cambios; una pasada; re-render solo de los planos tocados; tope 30 usos |
| Copys y calendario | marketing | haiku | 3 búsquedas de hashtags; copys agrupados por tanda |
| Informe de tendencias | tendencias | sonnet | 10 búsquedas, 8 páginas; un informe por semana |
| Encargo a ChatGPT | chatgpt (+ OpenAI) | haiku + gpt-5-mini | Encargo cerrado, ≤ 4.000 tokens de salida; apuntar tokens de OpenAI en consumo.csv |
| Bitácora, tablero, archivo | sensei / intendente | haiku | — |
| Revisión final | sensei | opus | Solo dosier + storyboard + capturas |

Cambios del 13 nov 2026 (cierre semana 46, propuesta del Intendente): opus solo para personaje y rig 3D; poses y decorados en sonnet; el montaje 3D vuelve al Editor (los dos montajes del Sensei costaron 330.000 tokens). Las tareas programadas del Sensei usan el modelo de la tarea; lo mecánico (buzón, calendario) se delega en haiku cuando sea largo.

Cambios del 20 nov 2026 (cierre semana 47, propuesta del Intendente; 4,38 M tokens, sonnet 91,5 %): poses 3D por tandas con lista cerrada (los dos encargos de poses costaron 320.000); un solo reencuadre por plano en escenas 3D; copys agrupados. El Sensei usa opus solo para elegir piezas y revisión final; buzón, calendario, Metricool y cierre se delegan en haiku cuando sean largos. Ningún cambio de modelo en la tabla.

Cambios del 27 nov 2026 (cierre semana 48, propuesta del Intendente; 3,48 M tokens, −23 %; opus 15,4 % por 7 producciones del Sensei): el Sensei delega buzón, Metricool, métricas y cierre en haiku de verdad (la regla del 20 nov no se cumplió: 535.000 tokens en opus); fila nueva de retoques de montaje con lista cerrada y tope de 30 usos; escalado a opus en escenas solo tras fallo de la hoja; poses 3D con fotograma de prueba por pose nueva. Ningún cambio de modelo en la tabla.

Cambios del 4 dic 2026 (cierre semana 49, propuesta del Intendente; 5,16 M tokens en el csv, sonnet 95,3 %, animador 56,8 %): tramos de escenas de 4–5 planos con tope de 30 usos y render de 2 en 2 (Funakoshi tramo B: 62 usos y 46 min; osu tramo B: 44 usos); el Editor comprueba la duración de cada plano antes de montar (osu plano 3 rehecho); el Sensei apunta cada producción y cierre en consumo.csv con su modelo (esta semana no tenía filas). El jefe de animación hace plan y assets; el plano 1 va en un tramo. Ningún cambio de modelo en la tabla.

Cambios del 11 dic 2026 (cierre semana 50, propuesta del Intendente; 4,87 M tokens, −5,8 %; opus 14,1 %, todo producciones del Sensei; 12 de 30 tramos por encima de 30 usos): la producción diaria del Sensei (buzón, Metricool, métricas, bitácora) va en haiku con tope de 60.000 tokens y 25 usos; opus solo para elegir piezas y la revisión final. Tope de 30 usos por tramo de escenas: al llegarlo, el tramo se para y lo que falte va a otro tramo (no se alarga). Ningún cambio de modelo en la tabla.

Cambios del 18 dic 2026 (cierre semana 51, propuesta del Intendente; 1,88 M tokens en 34 encargos, −11,5 % por encargo; opus 22,1 %, todo del Sensei; 2 de 8 tramos por encima de 30 usos): las tareas programadas del Sensei se ejecutan con el modelo de la sesión (opus), así que la regla del 11 dic solo se cumple delegando: buzón, Metricool, métricas, oficina, bitácora y cierre van a un agente en haiku (tope 60.000 tokens y 25 usos) y el Sensei se queda con elegir piezas y la revisión final. Como mucho 4 tramos de escenas a la vez (el 15 dic, 8 tramos en 2 núcleos tiraron los renders y se repitieron). El jefe de animación reutiliza `animacion/` antes de crear assets y no renderiza tramos. Sin filas el sábado y el domingo es lo normal (no hay tareas). Ningún cambio de modelo en la tabla.

Cambios del 25 dic 2026 (cierre semana 52, propuesta del Intendente; 2,35 M tokens en 36 encargos, +18 % por encargo; sonnet 64,8 %, opus 20,2 %, haiku 15,0 %; ningún tramo por encima de 30 usos): fila nueva para el jefe de animación (los tres jefes, 107.000–142.000 tokens: lista de lo que falta en `animacion/` antes de dibujar y tope de 20 usos); el Guionista lee el dosier por secciones (66.000–75.000 por encargo). El Sensei pasó su tope de 25 usos en dos producciones (40 y 30): lo mecánico se delega en haiku de verdad. Métricas: no se pasan a semanales (lo aprobó Jorge el 17 nov por producción); el agente haiku consulta solo reels de menos de 30 días y reescribe solo sus filas. Ningún cambio de modelo en la tabla.

Cambios del 1 ene 2027 (cierre semana 53, propuesta del Intendente; 2,81 M tokens en 45 encargos, −4,4 % por encargo; sonnet 62,2 %, haiku 21,6 %, opus 16,2 %; ningún tramo por encima de 30 usos): el jefe de animación, además del tope de 20 usos, tiene un tope de 60.000 tokens (los cuatro jefes pasaron de 88.000 con 12–18 usos) y lee solo el storyboard y la lista de `animacion/`, no el dosier. La producción del Sensei se delega en haiku de verdad (cinco producciones en opus, 340.000 tokens; tres por encima de 60.000 y dos en 30 usos). Rechazada la propuesta de métricas semanales: Jorge las aprobó por producción (17 nov); en su lugar, el agente de métricas consulta solo los reels que aún no tienen 30 días y no relee metricas.csv entero. Ningún cambio de modelo en la tabla.
