# Dosier: Age-uke no es un muro: es un desvío

**Aviso (primera línea):** la IDEA se sostiene como física (el cálculo es propio y sólido), pero NO he conseguido una fuente de referencia abierta (Nakayama, JKA) que diga con palabras propias «age-uke desvía». El manual técnico de la JKA (Yale) y el de la JKA en español dieron bloqueo de acceso. Ajuste propuesto: en pantalla, «desvío» se presenta como principio de enseñanza (con la fuente media-baja citada) y el cálculo como «modelo simplificado» propio. Pendiente, si Jorge tiene el libro: comprobar la frase de Nakayama, *Dynamic Karate*.

## Respuesta corta
Detener un puño exige quitarle todo su impulso; desviarlo solo exige un empujón lateral, y cuanto antes se da, más pequeño es. En un modelo simplificado, desviar 15 cm un puño que llega a 60 cm cuesta una cuarta parte del impulso de pararlo; si se espera a los 15 cm, cuesta lo mismo. Por eso age-uke sale al encuentro del ataque y lo toca en diagonal, en vez de esperar quieto como un muro.

## Datos verificados
| Dato | Fuente | Fiabilidad |
| --- | --- | --- |
| Age-uke «puede bloquear con rigidez o desviar» un ataque alto; también puede recibir el ataque y barrerlo hacia arriba manteniendo contacto | Wikipedia «Age-uke» (cita a Schmitt 2014 y Ninomiya/Zorensky 1998); no menciona a Nakayama ni a la JKA | Media (pista) |
| En karate el antebrazo sube cruzando el cuerpo y gira hasta que la cara interior de la muñeca queda hacia fuera | Wikipedia «Age-uke» | Media (pista) |
| Ángulo final ≈ 45° (mantenido durante la subida); un antebrazo casi horizontal «no desvía tan bien»; vertical obliga a empujar mucho al lado. Giro de 90° al subir y otros 90° en el impacto. Lo describe como «un toque que desvía, no un empujón fuerte». Error típico: rozarse la nariz si el bloqueo no sale lo bastante hacia delante | The Martial Way, «Age-uke (Rising block)», 26 ago 2018 (demostración de Aragaki Misako); cifras de dojo, sin medición | Media-baja |
| El bloqueo «sale a encontrar» el ataque, no se queda cerca de la cabeza; cuanto más extendido, menos ángulo útil queda para desviar; conviene moverse (tai sabaki) con cada desvío | Blog Way of Least Resistance, 2009 (opinión; no cita Nakayama ni estudios) | Baja-media (pista) |
| Magnitudes de un gyaku-zuki: masa efectiva 3,3–4,8 kg, velocidad 7,3–10,3 m/s, impulso 21,9–40,7 N·s (15 maestros) | Mašić, ISBS 1987 (ya en fuentes.md) | Alta-media |
| Velocidad del puño ≈ 8 m/s (7,4–8,8; n = 3) | Hofmann et al., ISBS 2008 (ya en fuentes.md) | Alta (n = 3) |
| Impulso = Δp; F_media = Δp/Δt | OpenStax Univ. Physics 1, §9.2 (ya en fuentes.md) | Alta |
| Estudios de biomecánica de bloqueos: NO encontrados. Las búsquedas devuelven puños (gyaku/oi-zuki), mae-geri y un salto de kata (Unsu, Camomilla et al., J Sports Sci Med 8, 2009, sin medir uke). Branco et al. 2019 (J Healthc Eng 2019:2672185) es mae-geri | Búsquedas del 1 dic 2026 | Ausencia en 4 búsquedas, no prueba de inexistencia |

## Modelo simplificado (cálculo propio, NO medido)
Supuestos: vista cenital 2D; el puño es una masa puntual m con velocidad v hacia el rostro, a distancia d; el antebrazo da un empujón lateral único e inmediato (impulso Δp_lat) y luego el puño sigue recto; sin rozamiento, sin rotación, sin el cuerpo del atacante. Queremos que falle por y = 15 cm (supuesto, orden de medio ancho de cabeza más margen).
- Pararlo: Δp = m·v.
- Desviarlo: tiempo de llegada t = d/v; velocidad lateral necesaria v_y = y/t; Δp_lat = m·v_y = m·v·(y/d).
- Cociente desvío/parada = y/d. **No depende de m ni de v**: por eso no hace falta cifra alguna.

| Dónde se toca el puño (d) | Desvío / parada |
| --- | --- |
| 60 cm | 0,25 (un cuarto) |
| 30 cm | 0,5 (la mitad) |
| 15 cm | 1,0 (igual que pararlo) |

Ejemplo numérico solo si se quisiera (supuestos de la ficha: m = 2 kg, v = 6 m/s): parar = 12 N·s; desviar con d = 60 cm = 3 N·s. Con la masa efectiva de Mašić (3,3–4,8 kg) los números suben, el cociente es el mismo. Recomendación: no mostrar los newtons.

Segundo efecto (inclinación): con contacto sin rozamiento y antebrazo a un ángulo φ respecto a la trayectoria, la fuerza es perpendicular a la superficie y reparte frenada/lateral = tan φ. Con φ pequeño casi todo es lateral (desvío); con φ = 90° (muro) todo es frenada; con 45° mitad y mitad. Esto es geometría de vectores, no un dato de Nakayama, y no demuestra que 45° sea «el ángulo óptimo».

Limitaciones: el atacante es un cuerpo que empuja; los brazos reales no son rígidos; hay rozamiento y rotación; un puño real no es puntual. Solo ilustra la tendencia.

## Lo que NO se puede afirmar
- Que Nakayama, Funakoshi o la JKA digan literalmente «age-uke es un desvío»: no lo he podido comprobar en texto primario.
- Que 45° (ni ningún ángulo) sea «el correcto» según la JKA: solo una página de dōjō (media-baja).
- Que existan estudios que midan fuerzas o ángulos de age-uke: no encontrados.
- Cifras de fuerza real de un bloqueo (N) o «desvía con solo X newtons»: salen de un modelo, no de medición.
- Que los bloqueos «de principiante» sean paradas y los de cinturón negro desvíos: es el gancho retórico de la ficha; en Shotokan también se enseña bloquear con firmeza (kime). Presentarlo como «una forma de verlo», sin burlarse de otros enfoques (marca.md).
- Que el bloqueo funcione igual contra un atacante más rápido o con el tiempo de reacción real: no modelado.

## Ángulo recomendado
Una sola idea visual: la vista cenital con una flecha roja (el puño) y una flecha pequeña lateral. Orden: (1) gancho: muro vs desvío, el puño choca contra un muro y el karateka retrocede; (2) misma flecha, pero el antebrazo la toca en diagonal y la flecha solo se tuerce: al lado dos vectores, uno grande («parar») y uno pequeño («desviar»); (3) el truco: cuanto antes lo tocas, más pequeño es el empujón: la flecha lateral se encoge al alejar el contacto (60 → 30 → 15 cm, solo como «lejos / medio / tarde», sin números); (4) cierre: «Sal a su encuentro y desvía», marcando «modelo simplificado» en un rótulo discreto. Sin tiempos de contacto, sin newtons, sin tablas: los tres cocientes pueden dibujarse como longitud de flecha. La subida y el giro del antebrazo (cara interior de la muñeca hacia fuera) se muestran como tarjeta visual, sin ángulo numérico, o con «≈45°» solo si el Sensei acepta una fuente media-baja. Seguridad: nada de práctica de impacto con compañero.

## Fuentes abiertas
- Wikipedia, «Age-uke» — https://en.wikipedia.org/wiki/Age-uke — media (pista) — NUEVA
- The Martial Way, «Age-uke (Rising block)» — https://www.themartialway.com.au/?p=7274 — media-baja — NUEVA
- Way of Least Resistance, «Reinventing the wheel: back to the rising block» — https://www.wayofleastresistance.net/2009/05/reinventing-wheel-back-to-rising-block.html — baja-media (opinión) — NUEVA (solo pista)
- Camomilla et al., J Sports Sci Med 8 (CSSI3):29-35, 2009 — https://www.jssm.org/jssm-08-CSSI3-29.xml-Fulltext — alta, pero no trata bloqueos (útil solo para decir qué no está medido)
- Branco et al., J Healthc Eng 2019:2672185 — https://pmc.ncbi.nlm.nih.gov/articles/PMC6589306 — alta, mae-geri; no trata bloqueos
- Ya en fuentes.md y reutilizadas: Mašić 1987; Hofmann 2008; OpenStax §9.2
- NO abiertas (bloqueo de permiso): JKA Technical Manual (Yale) y Manual JKA en español; lyon-karate.com redirigió a otro sitio (descartada); Scribd sin texto.
