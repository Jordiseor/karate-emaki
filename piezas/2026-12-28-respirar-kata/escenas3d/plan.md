# Plan de animación: ¿Has respirado en todo el kata?
25 s = 750 fotogramas (30 fps), 1080x1920, 10 planos (uno por escena del storyboard). Assets: `src/respirar.js` (prueba `src/prueba-assets.html`, `--t n.5` con n 0–7; hoja `hoja-jefe.png`). Salida: `escenas3d/plano-NN.mp4` + `plano-NN.png` (central). Escenas en `src/escena-NN.html` (importan `./respirar.js`; cargar antes `../../../../animacion/marca.js`). No tocar `animacion/` ni `respirar.js` (lo que falte, dentro de la escena y anotado abajo).

## Faltaba en la biblioteca (hecho aquí)
Rubor gradual de la cara (`rubor`), kata anclado en perfil, jueces en silueta, pantalla partida, barra AIRE, aire/soplo/nube, iconos, check, sello, rótulos, barrido. Poses y caras: todas existen (no se crean; `inspirar` y bufido se resuelven con retoque de `tronco.inclina`/`cabeza.inclina`).

## Estilo común
- `const M = R.iniciar(); const {ctx,esc,P,k} = M;` cinturón marrón, dōjō de madera. Render escala 0,5. Un fotograma `--t` antes del clip.
- Texto: `R.tarjeta` en y = 270, 84 px (72–76 si no cabe), visible desde el fotograma 0 (sin entrada). Fuentes en `R.letra`. Todo entre 250 y 1570 px.
- Barra AIRE (`R.barra`, x = 80) en planos 1–7 y 10. Humor, sin cifras. ANTES: llena y quieta (1,0) en 2–3; en plano 1 casi vacía (0,04). DESPUÉS: sube al bloquear y baja al golpear (0,2 ↔ 0,95). En 4: 0,6 quieta.
- Rojo solo en ANTES, destello y sello. Sin Math.random/Date. Sin desmayo ni gesto de ahogo.
- Parpadeo y respiración suave (±1° en `tronco.inclina`) en planos quietos.

## API de `src/respirar.js` (import * as R)
| Función | Uso |
| --- | --- |
| `R.rubor(k,f)` | 0 normal · 0,6 rojo · 1 amoratado (cara, orejas, cuello). Llamar cada fotograma |
| `R.secuencia(M).poner(etapa,f,{desde,hasta})` | 1 gedan (izq. delante) · 2 oi-zuki (der.) · 3 age-uke (izq.) · 4 gyaku-zuki · 5 manos-rodillas. f 0..1 = transición desde la etapa anterior, pie de apoyo anclado. `desde` para partir de `P['gedan-barai-prep']`. Coloca en rumbo 90 |
| `R.perfil(M,{x,dist,…})` | Cámara de perfil; por defecto sigue la cadera. Para evitar saltos entre 2–3 y 5–7 mantener dist 7,4 |
| `R.boca(M)` → `R.aire(ctx,b,p,{entra})` · `R.nube(ctx,b,p,{largo,radio})` | Aire entra / sale (p 0..1), nube de bufido |
| `R.destello(ctx,x,y,p)` | Puño: `esc.proyectar(k.punto('manoD'))` |
| `R.tarjeta / letra / rotulo / barra / firma` | 2D; `rotulo` va a la derecha (x 860, y 540) |
| `R.iconos(ctx,p)` · `R.check(ctx,x,y,p)` · `R.sello(ctx,p,{y})` · `R.barrido(ctx,p)` | Planos 4, 8, 9, 4 |
| `R.crearJueces(M)` | Tres siluetas en seiza; llamar una vez |
| `R.mitad(ctx,esc,0\|1)` | En vez de `esc.dibujar`, arriba/abajo (dist ≈ 9,4) |
| `R.CARAS_SEIZA.aguantando`, `R.CARAS.gallo`, `R.gotaSudor`, `R.ponerPose`, `R.U`, `R.mezclar` | De la biblioteca |

## Planos (30 fps)
| # | Fotogramas (dur.) | Cámara y animación | Rubor / cara | Texto | Tramo |
| --- | --- | --- | --- | --- | --- |
| 1 | 0–90 (90) | Prueba n=0: rumbo 52, `manos-rodillas`, `orbita` centro [0,1.08,0] dist 5,4 elev 6; acercamiento leve (5,6→5,2). Jadeo (tronco ±3°, 2 Hz). f0–30 cabeza `inclina` +15 → −24 (levanta la vista). `gotaSudor` junto a `proyectar(k.punto('cabeza'))` (+120, −50) | 1,0; `ojos` 1, `torcida` 0,9, `grito` 0,25 | «Fin del kata. / ¿Has respirado?» | A |
| 2 | 90–150 (60) | Perfil. Corte seco: f0 `gedan-barai-prep` (etapa 1, f=0, `desde: P['gedan-barai-prep']`), f12–24 baja a zenkutsu. Quieto después, temblor mínimo | 0,15→0,4; `aguantando` | «Antes: aguantas / el aire» + rótulo ANTES rojo | A |
| 3 | 150–225 (75) | Perfil, continúa. Etapa 2 f8–16 · etapa 3 f30–40 · etapa 5 (doblado) f52–68. Cámara sigue la cadera suavizada (si salta, interpolar `x`) | 0,4→0,6→0,8→1,0 | «Y no lo sueltas» + ANTES | A |
| 4 | 225–315 (90) | `R.barrido` f0–14 (cambio a mitad, f7; el plano 3 acaba limpio). Prueba n=7: `yoi` rumbo 25, dist 7,2 centro [0.25,0.98,0]. `iconos` p f30–55 | 0; sonrisa 0,5 | «JKA: técnica y / respiración, juntas» (76), DESPUÉS, letra «Manual de instructor / de la JKA» | A |
| 5 | 315–375 (60) | Perfil. Etapa 1 desde prep, f6–20. `tronco.inclina` −4 (pecho abierto). `aire` entra f8–34; barra 0,2→0,95 en el mismo tramo | 0; boca entreabierta `grito` 0,2 | «Bloqueas: / coge aire» | B |
| 6 | 375–435 (60) | Etapa 2 f10–18. Soplo `aire({entra:false})` y `destello` arrancan en f18 (mismo fotograma que llega el puño); barra 0,95→0,2 en f10–20 | `grito` 0,3 | «Golpeas: / suéltalo» | B |
| 7 | 435–510 (75) | Etapa 3 f6–16, etapa 4 f22–30 sin pausa. Barra una sola curva: sube en f6–16 (aire entra), se vacía en f22–32 (sale) | normal | «Encadenas: / un solo aliento» | B |
| 8 | 510–600 (90) | Prueba n=4: karateka x −0,7 rumbo 75 en zanshin (`gyaku-zuki-kiai`, sin grito), jueces, `orbita` centro [0.1,0.95,0] dist 10 elev 12. `check` p f20–45 sobre la cabeza (−150 px). Sin barra | sereno, sonrisa 0,2 | «Competición WKF: / la respiración se valora» (72), letra «WKF Kata 2026, art. 5.6» | B |
| 9 | 600–675 (75) | Prueba n=5: mismo encuadre. f0–12 saca pecho (`tronco` −10, `cabeza` −8), `nube` p f12–30 hacia el juez; el juez 1 echa la cabeza atrás (`cabeza.inclina` −15) y 2D de 3 mechones de flequillo. `sello` f30–40 (y 1300) | `CARAS.gallo` | «Resoplar para lucirte: / falta muy grave» (72), letra «WKF Kata 2026, art. 5.7: / exhalación inapropiada» | B |
| 10 | 675–750 (75) | Prueba n=6: `mitad` arriba doblado (rubor 0,9, mira abajo `mirada [0,-1]`), abajo `yoi` respirando; barra pequeña abajo a la derecha oscilando. Franja papel y 950; pregunta y 850. `firma` y 1470. Quieto y legible los últimos 30 f | arriba 0,9 / abajo 0 | «¿En qué kata / no respiras?», ANTES, DESPUÉS | A |
Suma: 90+60+75+90+60+60+75+90+75+75 = 750.

## Reparto de tramos (dos, de 5 planos)
- **A**: planos 1, 2, 3, 4, 10 (gancho, antes, cambio a «después» y cierre; 390 f). El 1, 3 y 10 comparten rubor y `manos-rodillas`.
- **B**: planos 5, 6, 7, 8, 9 (después y competición; 360 f). 8 y 9 comparten escenario de jueces.
Continuidad: misma cámara de perfil (dist 7,4, elev 4) en 2, 3, 5, 6, 7; mismas tarjetas.

## Riesgos / pendientes
- `secuencia`: los pies que avanzan arrastran entre poses (sin IK); revisar la hoja de contactos en 3 y 7. Si el paso se ve raro, acortar la transición (6–8 f).
- Etapas 3–5 de `secuencia` probadas en pose final (bien); falta ver las transiciones.
- El plano 3 termina doblado tras oi/age en perfil: comprobar que no sale de cuadro.
- Sin probar: `barrido`, `gallo` de cerca (en plano abierto la cara se lee poco: la nube y el sello cuentan el chiste).
- Candidato a biblioteca: `rubor`.
