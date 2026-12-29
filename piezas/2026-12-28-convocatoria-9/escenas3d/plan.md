# Plan de animación: POV: te convocaron a las 9
600 f (20 s, 30 fps), 1080x1920, 8 planos, bucle. Assets: `src/grada.js` (prueba `src/prueba-assets.html`, `sh src/hoja.sh hoja-jefe.png`). Salida: `escenas3d/plano-NN.mp4` + `plano-NN.png` (central). Escenas en `src/plano-NN.html` (`marca.js` como script, `import * as C from './grada.js'`, `window.DURACION = frames/30`). Render escala 0,5; fotograma `--t` antes de cada clip.

## Estilo común
- `const sc = C.iniciar()` una vez; `sc = {ctx, esc, P, S (poses), O (objetos), yo, chaqueta}`. «Tú» = karateka con cinturón marrón.
- Cada `render(t)`: estado desde cero (`C.reset(sc, 'grada'|'tatami')` o `C.pov`), posar, objetos, cámara, `esc.dibujar(ctx)`, `C.reloj(ctx, hora)`, `C.tarjeta(ctx, [texto], {y: C.Y_TARJETA, p, peq})`. Sin Math.random/Date.
- Reloj 2D siempre en el mismo sitio y tamaño; `hora` decimal (13.5 = 13:30); aguja minutera roja. Rojo solo en reloj y llamada.
- Cámaras fijas: `C.camPOV`, `C.camFrontal(sc,{dist,azimut})` (modo 'tatami'), `C.camSentado(sc,{dist,azimut})` (modo 'grada'). Texto entre y 250 y 1570.

## API de `src/grada.js`
| Función | Uso |
| --- | --- |
| `C.pov(sc,{hora,tambor,t})` | Plano POV entero (incluye dibujar y reloj). Con `hora:9, tambor:0` = fotograma 0. La tarjeta se dibuja después |
| `C.sentar(sc,pose,cara)` · `C.dePie(sc,pose,cara,{y,x,z,rumbo})` | Posar y cara |
| `C.trote(sc,fase,amp)` → `{pose,y}` | Trote; fase en ciclos; pasar `y` a `dePie` |
| `C.enManos(sc,obj,{mano:'D'|null,dx,dy,dz})` | Objeto entre las dos manos o en una |
| `C.mezclar`, `C.U` | Interpolación de poses y easing |
| `C.ondas(ctx,x,y,p,dir)` | Ondas rojas del altavoz (`esc.proyectar(sc.O.altavoz.position)`) |
| `sc.chaqueta.visible(true)` | Chaqueta de chándal sobre el gi |
| `S` | `pov`, `sentado-grada`, `sentado-abrazado`, `cabeceo`, `bocadillo-regazo`, `bocadillo-boca`, `platano-boca`, `beber`, `trote-I/D` |
| `O` | `gradas`, `bolsa`, `bocadillo`, `platano`, `botella`, `altavoz` (ocultos por `reset` salvo gradas y bolsa) |

## Planos
| # | Fotogramas (dur.) | Cámara / modo | Acción | Texto (voz) | Tramo |
| --- | --- | --- | --- | --- | --- |
| 1 | 0-90 (90) | POV | `tambor` 0→1 en f0-10, 1 hasta f80. `hora` 9 f0-20; 9→14 con easeInOut en f20-54 (las agujas vuelan y frenan); 14 quieto | f0-44 «Te dijeron a las 9» (visible desde f0, p=1); f45-89 «Son las 2. Nada.» | A |
| 2 | 90-150 (60) | frontal, tatami | f0-9: rebobinado `hora` 14→9. Trote (≈1,5 ciclos/s, sonrisa 0,8, cejas 0,6) f0-24; dos tsuki desde yoi: `mezclar(P.yoi, P['choku-zuki-kiai'], k)` en f26-36 y f42-52 (el segundo con `C.espejo` no: repetir el mismo, sin grito), vuelta a yoi | «9:00. Calientas a tope» | A |
| 3 | 150-210 (60) | sentado, grada | `sentado-abrazado`; temblor de hombros (tronco.ladeo ±1,5°, ≈8 Hz) en dos tandas; cara cejas -0.3, torcida 0.6; hora 11 | «11:00. Te enfrías» | A |
| 4 | 210-270 (60) | sentado, grada | `sentado-grada`→`cabeceo` (mezclar, lento) f0-35 con parpadeo 1; f36-42 cabeza arriba de golpe, ojos 1; luego medio dormido; hora 12.5 | «12:30. Cabezada en la grada» | A |
| 5 | 270-330 (60) | frontal, tatami | Como el plano 2 a mitad de velocidad: trote amp 0.5, un solo tsuki lento (brazo al 70 %), ojos a medias (parpadeo 0.4); hora 13.5 | «13:30. Calientas. Otra vez.» | B |
| 6 | 330-405 (75) | sentado, grada | `bocadillo-regazo` (sonrisa 0.9) f0-30, desenvolver: papel = opcional, o el bocadillo aparece creciendo con easeBack; parpadeo 1 desde f30; `bocadillo-regazo`→`bocadillo-boca` f35-69, mordisco en f69 (13,3 s): cabeza adelante y bocadillo scale.x 1→0.85; hora 14 | «Por fin, el bocadillo» | B |
| 7 | 405-465 (60) | sentado→frontal | f0-8 aún sentado con bocadillo en boca y `ojos` 1 de golpe; corte en f9 a frontal/tatami: salto a `yoi` (y en arco 0.25 m, f9-24), bocadillo en la boca (posición: `yo.punto('cabeza')` + (0,-0.09,0.27), rotar no). Carrillos llenos: sonrisa 0, cejas 1, ojos 1. Altavoz visible en (1.12,1.35,-0.4), rotY -0.4, `ondas` hacia la izquierda desde f9; hora 14 | «¡Tu nombre! ¡Ahora!» | B |
| 8 | 465-600 (135) | frontal (azimut 20 para que la mano no tape la cara), grada o tatami | Chaqueta puesta. f0-30 `platano-boca` (mordisquito: cabeza ±4°); f30-60 `beber` (botella en D, rotation.x ≈ -2.1, parpadeo 1); f60-117 trote suave. f120-134: hora 13.9→9 (rebobinado f120-128). f130-134: `C.pov(sc,{hora:9,tambor:0})` sin tarjeta; f129 corte/fundido desde la frontal. El último fotograma (599) = fotograma 0 sin tarjeta | f0-117 (≥3 s quieta) «Pica poco. Abrígate. / Vuelve a calentar.», peq «Según estudios y guías de otros deportes» (48 px; partir en 2 líneas si no cabe); fuera en f118 | B |

Suma: 90+60+60+60+60+75+60+135 = 600.

## Reparto
- **Tramo A** (planos 1-4, f0-270): POV con reloj, calentamiento, frío, cabezada.
- **Tramo B** (planos 5-8, f270-600): recalentamiento, bocadillo, llamada, consejo y bucle. El 5 copia el encuadre del 2 (`camFrontal` por defecto, modo 'tatami').

## Avisos
- La fuente del rótulo largo del plano 8: la línea pequeña de `tarjeta` no se autoajusta; comprobar que cabe en 940 px (si no, dibujarla en 2 líneas).
- En frontal, mano + plátano/botella quedan cerca de la cara: usar azimut 20 y revisar el fotograma.
- Las poses sentadas se resuelven al cargar (búsqueda determinista); no editarlas en la biblioteca. Al mezclar dos sentadas, aplicar siempre con `C.sentar`.
- La pose `pov` y los brazos ocultos solo valen para el POV.
