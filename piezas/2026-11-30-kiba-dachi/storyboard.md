# Storyboard: Kiba-dachi: las rodillas se cierran
Duración total: 25 s · Pilar: Técnica · Formato: 1080×1920 · 3D + 2D · 8 planos

- Id: 2026-11-30-kiba-dachi · Guionista · 2026-11-30. Publicación prevista: mié 16 dic 19:30 (PAUSA de publicación: se produce, no se programa hasta que Jorge lo diga).
- Idea única: las rodillas van en la dirección de los dedos de los pies; el error es dejarlas caer hacia dentro.
- Gancho del dosier («¿Se te cierran las rodillas en kiba-dachi?»), no el de la ficha antigua (era incorrecto).
- Voz de sempai, cálida y tranquila, español de España. **45 palabras**, unos 1,8 palabras/s. Arranca a 0,0 s.
- Texto en pantalla: una tarjeta a la vez, ≤7 palabras, ≥48 px (titulares 84 px). Tinta #1A1A1A sobre papel #F4EFE6. Rojo #C8102E solo en flechas dedo-rodilla, el cruce del error y el «alineado / no alineado».
- Personaje: un único karateka, cinturón **verde** (contexto, sin significado), mismo en todos los planos. Dōjō cálido, misma luz.
- Cambio de plano cada 3–3,5 s, con movimiento de cámara o de pose dentro de cada plano.
- Animación sobria: la rodilla correcta NO se empuja de forma exagerada (aviso de Bertel en el dosier).
- Fuera: cifras de anchura atribuidas a la JKA, grados, lesiones por kiba-dachi, «pelvis neutra».

## Gancho (0,0–3,0 s)
Fotograma 0 sin presentación: karateka en `kiba-dachi-cerrado` visto de frente, con las rodillas hundiéndose hacia el centro mientras mira a cámara. Texto y voz a 0,0 s: «¿Se te cierran las rodillas en kiba-dachi?»

## Plano a plano

| # | Tiempo | Lo que se ve (3D + 2D) | Texto en pantalla | Locución | Nota para el animador |
| --- | --- | --- | --- | --- | --- |
| 1 | 0,0–3,0 s | Frontal, cuerpo entero. El karateka baja a kiba-dachi y, al llegar, las dos rodillas se van hacia dentro (2D: dos flechas rojas cortas apuntando al centro). Cara de «ups», cejas hacia el ceño suave. | «¿Se te cierran las rodillas?» (5 palabras) | «¿Se te cierran las rodillas en kiba-dachi?» (0,0 s) | Cámara frontal `orbita({centro:[0,0.95,0], distancia:7, elevacion:3, fov:26})`. Pose **nueva** `kiba-dachi-cerrado` (ver lista cerrada), mezclada desde `neutra` con `mezclar`. Pequeña etiqueta tras la primera sílaba: «kiba-dachi: postura del jinete» (≥48 px, solo esta vez). |
| 2 | 3,0–6,0 s | Vista cenital (cámara arriba, `elevacion` ≈ 85°). Dos pies como siluetas sobre el tatami, **paralelos y mirando al frente**. Sale una flecha roja desde cada dedo hacia delante. | «Pies paralelos, mirando al frente» (5) | «Primero, pies paralelos al frente.» (3,0 s) | Cámara que sube desde el plano 1 a la cenital en 0,6 s (`esc.orbita` con `elevacion` animada). Pose `kiba-dachi` (la correcta), pies planos. Flechas con `d.flecha`. |
| 3 | 6,0–9,0 s | Cenital, mismas piernas. Las rodillas caen hacia dentro: la flecha de cada rodilla se **cruza** con la del pie. A la derecha, cuadro 2D con aspa roja: «No alineado». | «Rodillas hacia dentro: error» (4) · cuadro «No alineado» | «Rodillas hacia dentro: error.» (6,0 s) | Mezcla `kiba-dachi` → `kiba-dachi-cerrado` (f 0→1 en 1 s). Flechas rodilla-dedo con `d.linea`/`d.flecha` en rojo; el cuadro es 2D (`overlay`). |
| 4 | 9,0–12,0 s | Cenital. Las rodillas vuelven y se colocan **sobre los pies**, flechas dedo y rodilla paralelas. Cuadro cambia a «Alineado» con visto rojo. | «Rodilla en la dirección del pie» (5) · cuadro «Alineado» | «Empújalas hacia fuera, con los dedos.» (9,0 s) | Mezcla inversa, `U.easeOut`. Sin exagerar la apertura: que la rodilla acabe justo sobre el pie, no más. |
| 5 | 12,0–15,0 s | Frontal, plano medio de piernas. Línea vertical discontinua que baja desde la rodilla y cae junto a la base del dedo gordo; marca roja en el suelo. Los muslos interiores se tensan (2D: dos flechitas hacia fuera). | «Rodilla sobre el dedo gordo» (5) | «Rodilla sobre el dedo gordo.» (12,0 s) | Pose `kiba-dachi`. `d.linea(rodilla, suelo, {discontinua:true})` desde `k.punto('rodillaI/D')` hasta el suelo. Cámara `orbita({centro:[0,0.6,0], distancia:5, fov:26})`. |
| 6 | 15,0–18,0 s | Perfil. Cadera paralela al suelo y tronco vertical; línea vertical por la espalda y línea horizontal por la cadera (tinta). Una flecha roja tacha un trasero «sacado» (fantasma gris) y vuelve al correcto. | «Tronco recto, sin sacar el trasero» (6) | «Tronco recto, y sin sacar el trasero.» (15,0 s) | Perfil: `k.colocar(0,0,90)`, cámara de perfil del README. El trasero sacado como arco/pose «fantasma» gris `#8A847A`: puede hacerse inclinando el tronco con `op.inclinar` unos grados atrás, o suprimirse si no queda limpio. |
| 7 | 18,0–21,5 s | Frontal, plano medio. El karateka sube un poco, se lleva la mano a la rodilla con cara de atención (ceja alzada) y hace un gesto de «con calma» con la palma. Etiqueta 2D de seguridad. | «Si te molesta, baja menos» (5) · «Consulta a tu profesor» (4) | «Si te molesta, no fuerces: baja menos.» (18,0 s) | Aviso de seguridad obligatorio (dosier). Usa `kiba-dachi` y una subida suave; la mano a la rodilla con `brazoD`. Sin afirmar que kiba-dachi cause lesiones. Dejar la tarjeta ≥2 s. |
| 8 | 21,5–25,0 s | Frontal, karateka en `kiba-dachi` correcta, sonriendo a cámara y estable. Cuadro final 2D con la pregunta; visto rojo discreto. | «¿Qué te cuesta más? ¿Rodillas o cadera?» (7) | «¿Qué te cuesta más: rodillas o cadera?» (21,6 s) | Mantener 2 s legible. Sin cola de música. Cámara estática, leve `respirar`. El último fotograma puede repetir el plano 1 (bucle suave). |

## Cierre y llamada a comentar
Pregunta final (plano 8): «¿Qué te cuesta más: rodillas o cadera?». El copy repite la pregunta e invita a contar qué fallo les sale más. Prueba casera segura (solo en el copy, de Marketing): mirar si la rodilla queda sobre el pie.

## Necesidades de sonido
- Voz: 45 palabras. Pronunciar «kiba-dachi» (ki-ba da-chi).
- SFX: un «tap» suave al apoyar la postura (plano 1), «ding» corto al pasar de «No alineado» a «Alineado» (plano 4), «clic» de visto (plano 8). Sin risas. Música muy suave o ninguna.

## Poses (lista cerrada)
Existentes: `neutra`, `yoi`, `pies-juntos`. **Nuevas, a pedir al Modelador 3D** (no están en el README leído):
1. `kiba-dachi`: pies paralelos al frente, rodillas empujadas hacia fuera sobre los pies (vertical de rodilla junto al dedo gordo), cadera paralela al suelo, tronco vertical, puños en hikite o manos a la cadera.
2. `kiba-dachi-cerrado`: mismas piernas pero rodillas hacia dentro; mismo tronco. Debe poder mezclarse con la anterior con `mezclar`.
Ninguna con anchura exacta: dibujar «unos dos anchos de hombros», sin cifra ni atribución a la JKA.

## Datos usados (todos deben estar en el dosier)

| Dato en el reel | Dónde está en `dosier.md` |
| --- | --- |
| Rodilla en la misma dirección que los dedos del pie | «Datos verificados» (JKA, Manual Técnico, sec. 9 punto 2; Alta) |
| Rodillas empujan hacia fuera, muslo interior contraído | «Datos verificados» (JKA, sec. 8 punto 2; Alta) |
| Vertical de la rodilla cae junto a la base del dedo gordo | «Datos verificados» (JKA, sec. 8; Alta) |
| Cadera paralela al suelo, tronco vertical | «Datos verificados» (JKA, sec. 6 y 9; Alta) |
| Pies paralelos, mirando al frente | «Datos verificados» (The Martial Way y Gaafar 2015; Media). Sin atribución a la JKA |
| Error: rodillas hacia dentro; trasero sacado | «Datos verificados» (The Martial Way; Media-baja; Bertel; Media). Presentado como error típico, no como norma oficial |
| Aviso: si molesta, no forzar, bajar menos y consultar al profesor | «Ángulo recomendado» (punto 5) y «Respuesta corta» |
| «Kiba-dachi: postura del jinete» (etiqueta) | «Respuesta corta» |

No usado a propósito: reparto de peso 5-5 (cifra suelta), anchura exacta, ángulos, riesgo de lesión (solo es asociativo y de sentadilla), «pelvis neutra».

## Pendiente para el Sensei
- Pedir al Modelador 3D las dos poses nuevas (`kiba-dachi`, `kiba-dachi-cerrado`); si ya existen en la parte del README que no leí, usar esas.
- Ningún dato nuevo necesario.
- «Profesor» sustituye a «sensei» para no meter otro término japonés; se puede cambiar si Jorge lo prefiere.
