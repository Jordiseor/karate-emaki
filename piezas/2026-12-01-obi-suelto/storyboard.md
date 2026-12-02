# Storyboard: Se te suelta el obi en pleno examen
Duración total: 12 s (bucle) · Pilar: Anécdotas y humor del dōjō · Formato: 1080×1920 · 3D · 6 planos

- Id: 2026-12-01-obi-suelto · Guionista · 2026-12-02 · Hueco previsto sáb 5 dic 19:30 (PAUSA: nada se programa sin que Jorge lo diga).
- Idea única: el nudo del obi cede poco a poco durante el kata y cae justo en el saludo final; el bucle lo vuelve a empezar.
- Fuera: nombre del nudo, recolocarse de espaldas al tribunal o al grupo, reglas o penalizaciones de examen, número de vueltas del obi, leyendas del cinturón, términos japoneses salvo «obi» (se glosa una vez como «cinturón»).
- Voz: sempai cálido, divertido, sin prisa. **21 palabras**: 9 (0,0 s) + 1 (4,8 s) + 11 (8,6 s). Los planos 3, 5 y parte del 4 van sin voz (SFX).
- Texto: una tarjeta cada vez, ≤7 palabras, ≥72 px (nunca <48), tinta #1A1A1A sobre papel #F4EFE6, zona segura. Rojo #C8102E solo en «adiós» (plano 2) y en la flecha del nudo que se afloja (plano 4).
- Personaje: un karateka con cinturón de color único en toda la pieza (propongo **blanco**, es examen de grado bajo; el Sensei puede cambiarlo), mismo dōjō cálido y misma luz en todos los planos.

## Gancho (0,0–3,0 s)
Fotograma 0 sin presentación: el karateka hace el saludo inicial (rei) con el obi bien atado, centrado y con extremos iguales. Voz a 0,0 s: «Examen de cinturón. Kata perfecto. Y el obi: adiós.» Las tarjetas entran con cada frase. Antes del segundo 3 ya se ve el nudo aflojándose.

## Plano a plano

| # | Tiempo | Lo que se ve (3D + 2D) | Texto en pantalla | Locución | Nota para el animador |
| --- | --- | --- | --- | --- | --- |
| 1 | 0,0–1,5 | 3D: plano general frontal, dōjō cálido; karateka en saludo inicial (`rei`), obi impecable, nudo centrado al frente. Cara seria y concentrada. 2D: nada. | «Examen de cinturón.» | «Examen de cinturón.» (0,0 s) | Cámara frontal, distancia 9, fov 28, centro [0, 1, 0]. Tarjeta visible ya en t = 0. **Este encuadre y esta pose son el fotograma de bucle.** |
| 2 | 1,5–3,0 | 3D: plano detalle del nudo al frente, centrado, extremos iguales. En medio segundo el lazo se afloja un dedo y un extremo resbala. 2D: tarjeta; «adiós» en rojo. | «Kata perfecto.» (1,5 s) y «Y el obi: [r]adiós[/r].» (2,2 s) | «Kata perfecto. Y el obi: adiós.» (1,3 s) | Cámara casi pegada al vientre, fov 22, ligero `dolly`. Nudo y extremos son un objeto 3D propio (NUEVO) con animación de aflojarse. Ir en cámara lenta (0,5x) solo el deslizamiento. |
| 3 | 3,0–4,8 | 3D: corte a plano medio de 3/4; primer giro del kata (movimiento genérico de kata, sin técnica concreta). El karateka mira de reojo hacia abajo, hacia el nudo, con la cara aún seria. 2D: 2 rayitas de tinta de «uy». | (sin tarjeta) | (sin voz) | Cámara `azimut 25`, distancia 7, fov 26. Giro `pose-kata-giro` (NUEVA, genérica). Ojos con `k.cara({ ojos })` mirando abajo. SFX seco de tela. Un extremo del obi ya cuelga. |
| 4 | 4,8–6,6 | 3D: plano detalle del nudo, segunda vuelta del kata: el lazo casi suelto, los extremos cuelgan y se balancean. 2D: flecha roja que sigue el extremo que baja. | «Aguanta…» | «Aguanta.» (4,8 s) | Misma cámara que 2, más cerca. Animación del objeto obi aflojándose del todo, sin caerse aún. La flecha es solo 2D. |
| 5 | 6,6–8,2 | 3D: plano medio frontal; el karateka sigue el kata con una mano pegada al vientre sujetándose el obi, ojos muy abiertos. Cara de «no pasa nada». 2D: gota de sudor en tinta. | «Cara de no pasa nada.» (5 palabras) | (sin voz) | Pose `lio-cinturon` (EXISTE) como base del plano; añadir el kata a medias con las piernas. Cámara frontal, distancia 7, fov 26. Gag de actuación, sin dato. |
| 6 | 8,2–12,0 | 3D: plano general frontal igual que el 1. El karateka hace el saludo final (`rei`); al inclinarse, el obi cae al tatami (sin ruido de golpe, solo «fup»). Se queda en el saludo, impasible. En los últimos 0,3 s la figura sigue inclinada y el obi caído se desvanece. 2D: tarjeta de cierre. | «Mándaselo al del último segundo.» (6 palabras) | «Mándaselo a quien se ata el cinturón en el último segundo.» (8,6 s) | Misma cámara y pose `rei` que el plano 1 (**bucle**). El obi cae en 0,4 s a t = 8,5 s. Suelo `tatami` o madera, el mismo que en el plano 1. La tarjeta se funde fuera en los últimos 0,2 s. |

## Bucle
El último fotograma repite el encuadre y la pose del plano 1 (saludo `rei`, cámara general frontal). Para que el reinicio sea limpio, el obi caído se desvanece en los últimos 0,3 s y la tarjeta se retira antes del corte: al volver a 0,0 s el karateka "se ha vuelto a atar" y reaparece con el nudo impecable. Remate cómico: parece que repite el examen.

## Cierre y llamada a comentar
Cierre: «Mándaselo a quien siempre se ata el cinturón en el último segundo» (plano 6). El copy puede invitar a etiquetar a esa persona (el destinatario es el motor de compartir) y a contar si le ha pasado a alguien en un examen. Humor de vergüenza, sin reglas.

## Necesidades de sonido
- Voz: 21 palabras, ritmo hablado, tono de sempai que se ríe con cariño. Primer bloque en 0,0 s, un «Aguanta.» suelto y bloque final en 8,6 s.
- SFX: tela deslizándose (planos 2 y 4), «uy» muy corto (plano 3), respiración (plano 5), «fup» suave al caer el obi. Sin risas grabadas. Sin cola de música: el bucle no debe tener silencio ni cola.

## Datos usados (todos deben estar en el dosier)

| Dato en el reel | Dónde está en `dosier.md` |
| --- | --- |
| Obi = cinturón/faja que sujeta el karategi (se glosa «cinturón») | «Datos verificados»: Jisho.org 帯 |
| Nudo al frente, centrado, extremos iguales (planos 1 y 2) | «Datos verificados»: Kanzenki (media-baja; solo imagen, sin texto) |
| Saludo al inicio y al final del kata (planos 1 y 6) | «Datos verificados», última fila: WKF Kata Rules, rei |
| Karateka mira de reojo (compostura exigida en clase) | «Datos verificados»: UNC Shotokan (solo contraste visual, sin texto) |
| Que el nudo se afloje, y que caiga en el saludo final | «Lo que NO se puede afirmar»: es recurso cómico, no dato |
| Pregunta/destinatario final | Interacción, no es dato |

No sale: nombre del nudo, recolocarse de espaldas, penalización en examen, vueltas del obi, leyendas del cinturón.

## Poses y assets en `animacion/3d/`
Existente: `lio-cinturon` (plano 5). Por confirmar con el Modelador si ya existen (no he podido listar el directorio): `neutra`, `rei`, `espejo`, caras con `ojos`.
**Nuevos (lista cerrada, 3):**
1. Objeto **obi con nudo al frente y extremos animables** (aflojarse, deslizar, colgar, caer); cinturón del color de la pieza.
2. `pose-kata-giro`: giro genérico de kata (cadera rotando, brazos en guardia), sin técnica concreta.
3. `rei` si no existe: inclinación del tronco con las manos a los lados.
Assets 2D que hace el Animador: rayitas «uy», gota de sudor, flecha roja del plano 4.

## Pendiente para el Sensei
- Ningún dato nuevo necesario.
- Duda: color del cinturón (propongo blanco).
- Duda: no he podido listar `animacion/3d/poses`; confirmar qué poses existen.
- Duda: el cierre dice «cinturón» en pantalla y voz (no «obi») para no añadir términos; solo se glosa «obi» en el copy.
