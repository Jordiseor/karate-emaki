# Plan de animación: Mawashi-geri, el fallo del pie de apoyo
30 s = 900 fotogramas (30 fps), 1080x1920, 10 planos. Jefe: Animador (15 dic). Assets: `src/mawashi.js` (prueba: `src/prueba-assets.html`, hoja: `hoja-jefe.png`, un fotograma de 7 usos de las cámaras). Salida: `escenas3d/plano-NN.mp4` + `plano-NN.png` (fotograma central).

## Estilo común
- `C.iniciar()` de `src/mawashi.js` -> `{ctx, esc, P, naranja, blanco}`. NARANJA = BIEN (cadera primero, pie acompaña), BLANCO = MAL (pie clavado / pie primero). Poses: `kamae`, `mawashi-geri-prep`, `mawashi-geri-chudan`, `neutra` (= POSE_NEUTRA). Kamae hidari: pie de apoyo = IZQUIERDO (`tobilloI`), patea el derecho.
- Cenital: rumbo 180 (`C.poner` ya lo hace) = mira hacia ARRIBA de la pantalla; derecha del karateka = derecha de pantalla. Colocar con `C.poner(k, pose, x, z)`: ancla el pie de apoyo, no desliza.
- Planos 1-3: naranja izq. (`C.X.izq`), blanco dcha. (`C.X.dcha`). Planos 4-8: se intercambian: MAL (blanco) izq., BIEN (naranja) dcha., como pide el storyboard (corte seco en el plano 4; advertido).
- Rojo #C8102E solo en anillo del pie, flechas, aspa/visto, rótulos MAL/BIEN. Sin grados ni cifras en pantalla (`GIRO_PIE` es interno). Texto >=48 px, entre y=250 y 1570. Sin Math.random/Date. Render escala 0,5, de 2 en 2; prueba con `--t` antes del clip.
- Textos: `C.tarjeta(ctx,t,[líneas])` (84 px, y=290); `C.cartel(ctx,texto,{y:1480})` (56 px).

## API de `src/mawashi.js` (import * as C from './mawashi.js')
| Función | Uso |
| --- | --- |
| `C.patada(P, u, {h,p,frenoCadera})` | Pose: u 0 kamae, 0,5 prep, 1 chudan. `h` = progreso de cadera, `p` = giro del pie de apoyo (ambos por defecto = u). BIEN: h=u, p=u (plano 5: h sube y p=0 al principio; plano 6: p sube rápido). MAL pie clavado: `{h:u*0.45, p:0}`; MAL pie primero (plano 7): `{h:u*0.3, p:min(1,u*2.2)}` |
| `C.poner(k, pose, x, z, rumbo=180)` | Coloca con el pie de apoyo anclado |
| `C.anillo(esc)` + `C.bajoApoyo(obj,k,{escala})` + `C.latido(t)` | Anillo rojo plano 3D bajo el pie de apoyo, latiendo (planos 1-2, 4) |
| `C.huella(esc)` | Huella plana de pie (3D), opcional |
| `C.saco(esc,{x,z})` | Saco colgado con banda roja (plano 3). Ajustar z/x a la punta del BIEN (chudan: tobillo a -0,22 m x y 0,66 m z del pie de apoyo, giro 180 invierte signos) |
| `C.pto(esc,k,'cadera',y)` | Punto del cuerpo -> píxel (`y` 0,05 = suelo) |
| `C.flecha2D`, `C.flechaGiro(ctx,x,y,r,a0,a1,prog)` | Flecha recta / curva (giro de cadera o pie) |
| `C.flechaRota(ctx,x0,y0,x1,y1,corte)` | Flecha partida (freno de la cadera, plano 2) |
| `C.malBien(ctx,p,{y:360})` | Rótulos MAL (aspa) / BIEN (visto) + divisoria (plano 4) |
| `C.calentar(P,u,flex)` | Plano 9: círculo de cadera (u 0..1 = vuelta) con rodillas SIEMPRE flexionadas |
| `C.avisoRodilla(ctx,esc,k,p,t)` | Plano 9: anillo rojo discreto en la rodilla + cartel «rodilla bloqueada» tachado |
| `C.camara(esc,a,b,f)`, `C.CAM.{cenital,cenitalUno,baja,cerca}` | Cámaras |

## Cámaras probadas (hoja-jefe.png)
- `cenital` (distancia 9,5, elevación 64, centro [0,0.2,-0.15]): ve a los dos con los pies; la cabeza grande tapa parte del pie de apoyo, por eso el anillo rojo lo marca. El blanco en x=0,62 con patada a la derecha roza el borde: usar `X` +-0,5 o distancia 10,5 en planos 1-2.
- `cenitalUno` (7,2, 64): un karateka en grande (plano 5-7), colocarlo en x=0,3 (centro de cámara). El otro apartado a x=9 (fuera de campo).
- `baja` (8,5, elevación 38, plano 3): saco y karateka legibles; el naranja queda cortado a la izquierda (aceptable, es segundo plano; subir x cámara a 0 si molesta).
- `cerca` (6,8, centro y 0,78, rumbo 0 -> usar `k.colocar(0,0,0)`; en prueba sale con `poner(...,0)`): la tarjeta de 2 líneas roza el pelo; usar titular de 1 línea o bajar la cámara (centro y 0,9).
- Elevación 85 tapa los pies; 64 es el mejor equilibrio probado.

## Plano a plano (30 fps)
| # | Fotogramas (dur.) | Cámara | Poses / assets | Texto | Tramo |
| --- | --- | --- | --- | --- | --- |
| 1 | 0-75 (75) | `cenital` | Ambos `patada(P,0.15..0.25)`; dos anillos latiendo bajo los pies de apoyo; texto en f0; corte seco | «¿Tu pie de atrás?» | A |
| 2 | 75-150 (75) | `cenital` | Blanco: `patada(u,{h:u*0.45,p:0})`, pie clavado con anillo; tirón de cadera (pequeña sacudida en h); `flechaRota` en la cadera; naranja quieto | «El pie se queda clavado» | A |
| 3 | 150-240 (90) | `cenital` -> `baja` | Blanco patea corto hacia `saco` (banda roja); naranja en kamae al fondo | «Patada corta» | A |
| 4 | 240-330 (90) | `cenital` | Intercambio de lados; ambos kamae; `malBien`; flecha roja pequeña en cada pie de apoyo | «El pie acompaña» | A |
| 5 | 330-420 (90) | `cenitalUno` BIEN (naranja x=0,3) | Cámara lenta: `patada` h sube y p=0 al principio (pie quieto un instante); `flechaGiro` en la cadera | «Primero, la cadera» | B |
| 6 | 420-510 (90) | `cenitalUno` BIEN | p sube rápido junto con la pierna; flecha roja en el pie; anillo que gira | «Luego, el pie gira» | B |
| 7 | 510-600 (90) | `cenitalUno` MAL (blanco x=0,3) | `{h:u*0.3,p:min(1,u*2.2)}`; flecha en el pie primero, luego en la pelvis (aparecen en ese orden); `cartel('principiantes medidos')` | «Pie primero: error» | B |
| 8 | 600-690 (90) | `cenital` | Ambos patada completa sincronizada (MAL izq., BIEN dcha.); BIEN fluido, MAL a medias (cortado en u~0,6) | «Misma patada. Distinto resultado.» | C |
| 9 | 690-795 (105) | `cerca`, frontal, k.colocar(0,0,0) | `calentar(u,flex)` una vuelta; `avisoRodilla`; cartel >= 2 s; rodilla siempre flexionada | «Calienta caderas y rodillas» | C |
| 10 | 795-900 (105) | `cerca` | Naranja frontal sonriendo (`cara({sonrisa:.7})`, mirada a cámara), `neutra`; fondo/ papel; flecha roja del pie de apoyo; logo KARATE EMAKI los últimos 1,5 s limpios (logo lo pone el Editor o `animacion/3d/logo3d.js`) | «¿Tu pie gira o se queda?» | C |
Suma: 75+75+90+90+90+90+90+90+105+105 = 900.

## Reparto de tramos
- **A** (planos 1-4, f0-330, 11 s): gancho, pie clavado, patada corta con saco, MAL/BIEN.
- **B** (planos 5-7, f330-600, 9 s): cadera primero, pie gira, error invertido (todo `cenitalUno`).
- **C** (planos 8-10, f600-900, 10 s): comparación sincronizada, aviso de rodilla, cierre.
Continuidad: naranja/blanco con los mismos cinturones; el plano 4 acaba en kamae como empieza el 5; en 5-7 el karateka en foco va en x=0,3.

## Problemas abiertos
- Pie de apoyo parcialmente tapado por cabeza/cuerpo en cenital: se resuelve con el anillo rojo y huella; no se mostrará ángulo.
- Saco: ajustar posición a mano para que el BIEN lo roce y el MAL quede a un palmo (solo visual).
- `calentar` flexiona rodillas con aproximación (pies pueden deslizar 1-2 cm; `poner` ancla el izquierdo). Revisar que la rodilla nunca quede recta.
- Planos 2/8 «MAL a medias»: la pose es mezcla; revisar que no atraviese el cuerpo.
- Pose pedida al Modelador 3D si no vale: pie de apoyo girando como pose propia; hoy se hace con `tobilloI.gira` (+75 interno).
- En plano 10, el logo se añade en montaje.
