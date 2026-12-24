# Plan de animación: ¿Prohibieron las armas en Okinawa?
35 s = 1050 fotogramas (30 fps), 1080x1920, 13 planos. Jefe: Animador (22 dic). Assets: `src/armas.js` (prueba `src/prueba-assets.html`; hoja `hoja-jefe.png`, se rehace con `hoja.sh <tmp> <salida>`). Salida: `escenas3d/plano-NN.mp4` + `plano-NN.png` (fotograma central). Escenas en `src/plano-NN.html` (importan `./armas.js`; cargan antes `../../../../animacion/marca.js`).

## Estilo común
- `const env = C.iniciar(); const { ctx, esc, P, k, W } = env;` (render a escala 0,5). Karateka cinturón NARANJA (`C.CINTURON`), solo en planos 1 y 13.
- **Primera línea de cada `render(t)`: `W.ver(ambiente, ...grupos)`** (`'dojo'|'atardecer'|'noche'`; grupos `k, colina, casa, rey, cartel, fila, alumnos, maestro, maqueta`). Oculta lo demás y pone luces. Las viñetas también lo llaman, así que no des por hecho el estado del fotograma anterior. Recoloca casa y figuras en cada fotograma (`W.casa.colocar(0,-8)`; el plano 4 usa -5,5).
- Orden: `W.ver` → poses → cámara → `esc.dibujar(ctx)` → 2D → tarjeta.
- Texto: `C.tarjeta(ctx,t,[líneas],{y,size,t0})`, papel con borde de tinta, 72 px (planos 1 y 13: 80). y=300 en 3D, y=430 en el rollo, y=1450 en el plano 2. `t0=-1` = ya visible en f0 (planos 1 y cortes en seco); si no, entra en 0,25 s.
- Rojo #C8102E solo en años (`[r]1509[/r]`, `C.anio`, `C.selloAnio`) y en el sello «¿LEYENDA?». Sin tachones.
- Rey, soldados y maestro: silueta sin rostro, sin nombres en pantalla. Sin violencia, disparos ni hojas desnudas.
- Sin Math.random/Date. Fotograma `--t` antes de cada clip. Comando: `node animacion/render.mjs piezas/2026-12-21-armas-okinawa/escenas3d/src/plano-NN.html --out .../plano-NN.mp4 --png .../plano-NN.png`.

## API de `src/armas.js` (`import * as C from './armas.js'`)
| Función | Uso |
| --- | --- |
| `C.iniciar()` · `W.ver(amb, ...grupos)` | Montaje y visibilidad |
| `W.marchar({z0,x0,rumbo,paso,n,sep})` | Fila de 6 siluetas (3 columnas). `paso` = segundos (camina), `n` fraccionario = cuántas se ven (entran con rebote). Desplazar animando `z0` |
| `W.k, W.rey, W.cartel (.pop(p)), W.casa, W.colina, W.alumnos[0..2], W.maestro, W.maqueta` | Objetos. `W.rey.aplicarPose(P.neutra)`; `W.maestro.pose(P,'maestro-manos-atras',{pincel:false})` |
| `C.CAM` · `C.camara(esc,a,b,f)` | Cámaras (abajo); interpola de a a b |
| `C.tarjeta` · `C.anio(ctx,txt,x,y,size,p)` · `C.selloAnio(ctx,txt,x,y,r,p,rot)` | Texto y años |
| Iconos `C.espadaEnVaina / arco / mosquete(…, cadena) / dedoLabios / piedra(…, pAnio) / calendario(…, pAnio) / manita(…, 0\|1)` `(ctx,x,y,tamaño,p)`; `C.desarme(ctx,x,y,p,pincel)`; `C.duda(ctx,x,y,size,p)` | Tinta plana |
| `C.vineta(env,i,s)` | Función de la viñeta i = 1..6 (planos 7..12) a `s` segundos; arte ya temporizado |
| `C.rolloEn(env,i,t,{cambia,abierto,sAnterior})` | Fondo oscuro + rollo en la viñeta i; `cambia` desliza desde i-1 en 0,25 s. `abierto` 0..1 enrolla/desenrolla |
| `C.rollo` | `.cerrado(ctx,{x,y,atado,escala})`, `.etiqueta(ctx,'Documentos',{prog})`, `.dibujar`, `.avance` |
| `C.T.sello` · `C.H2.pergamino` · `C.U` · `C.mezclar` · `C.overlay.letraPequena` | Biblioteca reexportada |

## Cámaras probadas (hoja-jefe)
- `frente`: karateka entero, cabeza a y≈520, libre para tarjeta a 300.
- `rey`: casa al fondo, silueta a la izquierda (-0.45,1.2) y cartel a la derecha (0.6,1.2); pergamino y=270, tarjeta y=1450 (tapa parte de las piernas: correcto).
- `fila`: 3/4 alta, casa arriba a la derecha; con z0 de 3,5 a 0 las siluetas avanzan. «1609» a y=1340.
- `secreto`: casa en (0,-5.5) con luz; alumnos en x = -1.25 + 1.25·i, z -0.6/-1.3, rumbo 75. El del extremo derecho queda al borde al estirar el puño: se puede correr 0,2 a la izquierda.
- `maestro`: maestro en (0.3,0.3) de espaldas (rumbo 180), casa en (0,-8). Rollo cerrado asomando abajo a la derecha: `cerrado(ctx,{x:860,y:1700,escala:0.55})`. Sello `{texto:'¿LEYENDA?'}` en (540,820) tamaño 420 (con 190, como dice el storyboard, la letra quedaría por debajo de 48 px).
- `maqueta` y `lista`: internas de las viñetas 1 y 2 (no tocarlas).

## Plano a plano (30 fps; `t` y `s` en segundos desde el inicio del plano)
| # | Fotogramas (dur.) | Cámara | Poses / assets | Texto | Tramo |
| --- | --- | --- | --- | --- | --- |
| 1 | 0-72 (72) | `frente`, avance leve | `dojo`, `k`. `neutra` + cabeza ladeo 0→9, cara cejas 0→0,6 | «¿Karate por prohibir / las armas?» (t0=-1) | A |
| 2 | 72-150 (78) | `rey` | `atardecer`, `colina casa rey cartel`. `cartel.pop` t 0,3-0,8; `H2.pergamino` t0 0, t1 0,5, y 270 | «Un rey prohíbe / las armas» y=1450 | A |
| 3 | 150-228 (78) | `fila` | `atardecer`, `colina casa fila`. `marchar({z0: 3.5→0, paso:t})`; `anio('1609')` cae hacia t 0,8 | «[r]1609[/r]: ¿otra prohibición?» (retoque 24 dic) | A |
| 4 | 228-318 (90) | `secreto` | `noche`, `casa alumnos`. `mezclar(P.yoi,P['choku-zuki-kiai'],f)` desfasado, suave, sin boca de kiai; `dedoLabios` (790,660,260) t 0,8 | «Entrenaban en secreto» | A |
| 5 | 318-396 (78) | `maestro`, avance leve | `atardecer`, `colina casa maestro`. `maestro-manos-atras`; rollo cerrado sube desde abajo | «Lo contaron / grandes maestros» | B |
| 6 | 396-456 (60) | `maestro` (igual que 5) | Sello t 0-0,3 con sacudida leve; rollo cerrado, `atado` 1→0 (t 1,0-1,4); últimos 0,5 s: `rolloEn(env,1,0,{cambia:false,abierto:0→1})` | «¿Y los documentos?» | B |
| 7 | 456-570 (114) | viñeta 1 | `rolloEn(env,1,t,{cambia:false})`; `rollo.etiqueta('Documentos')` | «[r]1509[/r]: armas / para defender» y=430 | B |
| 8 | 570-648 (78) | viñeta 2 | `rolloEn(env,2,t,{sAnterior:3.8})`; la fila crece 3→6 sola | «Según un historiador: / reforzó el ejército» | B |
| 9 | 648-726 (78) | viñeta 3 | `rolloEn(env,3,t,{sAnterior:2.6})`; espada en vaina y calendario | «Espadas sin prohibir / hasta [r]1879[/r]» | B |
| 10 | 726-804 (78) | viñeta 4 | `rolloEn(env,4,t,{sAnterior:2.6})`; mosquete, cadena y dos sellos (t 1,0 y 1,45) | «Armas de fuego: / [r]1613[/r] y [r]1657[/r]» | C |
| 11 | 804-888 (84) | viñeta 5 | `rolloEn(env,5,t,{sAnterior:2.6})`; pergamino y pincel que no escribe | «Desarme total: / sin pruebas» | C |
| 12 | 888-966 (78) | viñeta 6 | `rolloEn(env,6,t,{sAnterior:2.8})`; marco, «¿?», dos manitas con papeles distintos | «El origen sigue / en debate» | C |
| 13 | 966-1050 (84) | `frente` | t 0-0,35: `rolloEn(env,6,2.6,{cambia:false,abierto:1→0})`; corte a `dojo`, `k`: `mezclar(P.neutra,P['encoge-hombros'],U.easeBack(f))`, cara cejas 0,5 sonrisa 0,15 torcida 0,4; desde t 1,9 `rei` | «Más leyenda que dato. / ¿Y tú?»; `letraPequena('Fuentes: Smits 2010 · Quast 2017')` | C |

Suma: 72+78+78+90+78+60+114+78+78+78+84+78+84 = 1050.

## Reparto de tramos
- **A** (planos 1-4, f0-318): gancho, rey, 1609, secreto.
- **B** (planos 5-9, f318-726, 5 planos, los de 6, 8 y 9 cortos): maestro, sello, apertura del rollo, viñetas 1-3.
- **C** (planos 10-13, f726-1050): viñetas 4-6 y cierre.
Continuidad: las viñetas viven en `armas.js`, así que la anterior sale igual en la transición entre tramos. Los planos 1 y 13 usan `CAM.frente` (bucle).

## Riesgos / observaciones
- En viñeta 1 la piedra «1509» tapa la puerta de la maqueta: es intencionado.
- Las siluetas de la fila conservan el mechón de pelo del modelo; sin rostro.
- Los pasos de la fila son un balanceo sencillo de piernas y brazos (no es pose nueva); revisar que no deslicen de forma evidente.
- No probado en la hoja: `rei` del plano 13, enrollado/desenrollado (`abierto` intermedio) y el movimiento de los clips.
- No modificar `armas.js` desde un tramo; lo que falte se dibuja en el plano y se anota aquí.

Tramo C: planos 10-13 en `src/escena-NN.html`; `src/vineta4-c.js` sube el mosquete (la cadena quedaba tapada por los sellos; incorporar a `armas.js`); en el 13 la tarjeta va a y=270, «Fuentes» a 54 px y el rei se hace con `pies-juntos`.
Tramo B: hecho 5-9 (fuentes `src/escena-05..09.html`, no `plano-NN.html`). En el 6, fundido 3D→rollo con lienzo aparte dentro de la escena (`rolloEn` no pasa `centrar`); en el 8 la etiqueta «Documentos» se desvanece en 0,25 s; en el 9 tarjeta a y=410 para no tocar la espada. Nada que añadir a `armas.js` es obligatorio.
Tramo A: en el plano 1 la tarjeta va a y=260 (a 300 tapaba el pelo); para el bucle, el plano 13 debería usar la misma y. Fuentes de los planos 1-4 en src/escena-NN.html.
