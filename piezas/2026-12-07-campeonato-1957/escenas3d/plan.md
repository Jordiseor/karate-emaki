# Plan de animación: Funakoshi murió seis meses antes del primer campeonato de la JKA
30 s = 900 fotogramas (30 fps), 1080x1920, 12 planos. Jefe: Animador (9 dic). Assets propios: `src/campeonato.js` (prueba: `src/prueba-assets.html`, con `window.MODO` = gancho|fecha|publico|gimnasio; hoja: `hoja-jefe.png`). Salida por plano: `escenas3d/plano-NN.mp4` + `plano-NN.png` (fotograma central).

## Estilo común (obligatorio en los tres tramos)
- `C.iniciar({ modo })` (`import * as C from './campeonato.js'`; rutas `../../../../animacion/...` desde `src/`). Modo `'tatami'` (dōjō + `ambiente atardecer`) para planos 1, 2, 11, 12; modo `'papel'` (fondo #F4EFE6 sin madera) para 3-10. Sin `Math.random`/`Date`.
- Funakoshi y Nakayama: SOLO silueta plana #1A1A1A sin rostro (`C.crearSilueta(esc)`, pose `maestro-manos-atras`; Nakayama 2D con `C.siluetaNakayama2D`). Nada de retratos. Karateka protagonista: `C.crearKarateka(esc)` (cinturón negro; es figura de marca, no persona real).
- Rojo #C8102E SOLO en fechas clave: «1957» (plano 1), «1948», «20 oct» y «1957» (hito de octubre). «Abr 1957» en tinta (no es fecha clave de contraste). Resto tinta/papel.
- Texto 2D tras `esc.dibujar(ctx)`: >= 48 px (titulares/fechas >= 72), <= 6 palabras, y entre 250 y 1570 px. Tarjeta con pop de 7 f (`C.tarjeta`); en plano 1 y 12 `fijo:true` (visible en f0).
- Nunca «campeonato de Japón»: «JKA» / «All Japan». Sin ganadores, marcador, edad, ruptura; tono neutro.
- Cambio visual interno cada 1,5-3,4 s. Render escala 0,5, de 2 en 2 como mucho; fotograma de prueba (`--t`) antes del clip. Si falta algo, dibújalo en tu plano y anótalo abajo.

## API de `src/campeonato.js`
| Función | Uso |
| --- | --- |
| `C.iniciar({modo,escala})` | -> `{esc, P, ctx}` |
| `C.crearSilueta(esc)` | Maestro silueta tinta (`.colocar(x,z,rumbo)`, `.pose(P, P['maestro-manos-atras'])`; ocultar también `.pincel.raiz`) |
| `C.crearKarateka(esc)` | Karateka cinturón negro (`aplicarPose`, `mezclar(P['pies-juntos'],P.rei,f)`) |
| `C.crearPublico(esc, n, {columnas,sep,origen,rumbo})` | Siluetas con cinturón; `.pose(P,'rei',desfase,g)` ola pies-juntos->rei |
| `C.crearGimnasio({w,h,d})` | Edificio genérico; `.alzar(p)`, `.colocar(x,z)`; añadir `g.raiz` a `esc.escena` |
| `C.tarjeta(ctx,f,f0,{lineas,y,size,fijo,color})` | Tarjeta con pop |
| `C.fechaRoja(ctx,f,f0,txt,x,y,size)` | Fecha roja que cae y rebota (SFX tatami) |
| `C.lineaTiempo(ctx,p,hitos,{y,size})` | Rollo: hitos `{x:0..1,q,label,sub,rojo}`; avanza con p |
| `C.rotuloJKA(ctx,p,x,y)` | «¿?» -> «JKA» |
| `C.iconosPruebas(ctx,p)` | 4 iconos kata/kumite x indiv./equipos, p 0..4 los enciende |
| `C.siluetaNakayama2D(ctx,x,yPies,h,alfa)` | Silueta plana 2D genérica |
| `C.caminos(ctx,p,y0)` | Dos flechas en tinta: Gimnasio / Dōjō |
| `C.texto(ctx,t,x,y,size,{color,alpha})` | Texto con halo |
Pareja kumite: `crearPareja` de `kumite3d.js` (aka/ao en `kamae`; sin marcador).

## Cámaras probadas (`esc.orbita`)
- Gancho (1): `centro[0,1,0] dist 7 az 0 el 3 fov 26`, maestro `colocar(0,0,180)` de espaldas. «1957» en y≈1500 (no tapar cabeza: a y 560 la tapaba).
- Karateka frontal (2, 10, 11, 12): `centro[0,1,0] dist 7 el 3 fov 26` (el 2 y 12 cuerpo entero; el 10 cerrar a `dist 3,2 centro[0,1.5,0]`).
- Público (7): `centro[0,0.9,2] dist 9 el 22 fov 34` (12 siluetas en 2 filas probadas; para «gradas llenas» subir n a 24, `columnas 6`, filas a `sep [0.9,1.1]`, cámara el 28, dist 13).
- Gimnasio (6): `centro[0,1.4,-1] dist 16 el 8 fov 30`.
- Plano 8: dos mitades con `crearPareja` + karateka en otra viñeta (como `kumite3d.formato45`) o dos pasadas compuestas en 2D.

## Plano a plano (30 fps)
| # | Fotogramas (dur.) | Cámara | Poses/assets | Texto | Tramo |
| --- | --- | --- | --- | --- | --- |
| 1 | 0-72 (72) | Gancho fija, leve avance | silueta `maestro-manos-atras` rumbo 180, atardecer; `fechaRoja` «1957» cae f0 (`f0 < 0`) | «Murió 6 meses antes» fijo f0 | A |
| 2 | 72-144 (72) | Frontal fov 26 | karateka `neutra` mirando a cámara; `rotuloJKA` p 0->1 en f90-110 | «Antes del primer campeonato JKA» (2 líneas) | A |
| 3 | 144-204 (60) | Papel, 2D | `lineaTiempo` hito 1948 rojo; `crearGimnasio({w:2,d:1.6})` pequeño (casa-dōjō) `alzar` f165 | «1948: nace la JKA» | A |
| 4 | 204-270 (66) | Papel, 3/4 | silueta maestro sobre la marca 1948, de espaldas; cartel papel `C.tarjeta` «maestro supremo» brota f220 (no lo toca) | «Funakoshi, maestro supremo» | A |
| 5 | 270-324 (54) | Papel | rollo avanza p 0.35->0.6; silueta atenuada (`CENIZA #8A847A`, alfa) | «Abril de 1957: muere» | B |
| 6 | 324-399 (75) | Gimnasio dist 16 | rollo salta a «20 oct» rojo; `crearGimnasio().alzar` f340-370; rótulo «Tokio» tinta | «20 oct 1957: Tokio, All Japan» | B |
| 7 | 399-450 (51) | Alta el 22-28, fov 34 | `crearPublico` 12-24, ola `pies-juntos`->`rei` | «Gimnasio lleno» | B |
| 8 | 450-540 (90) | Dividido: izq kata, der kumite | kata `yoi`->`zenkutsu-dachi` (gedan-barai); pareja `kamae`; `iconosPruebas` p 0->4 en f470-530 | «4 pruebas: kata y kumite» | B |
| 9 | 540-618 (78) | Papel, 2D + silueta | `siluetaNakayama2D` de lado; rollo «kata» + «kumite» -> casilla «competición» | «Nakayama adapta kata y kumite» | C |
| 10 | 618-720 (102) | Frontal; corte a f672 a primer plano | tarjeta «según la JKA» + «el primero»; karateka `mezclar(pies-juntos, rei, f)` | «Según la JKA: el primero» | C |
| 11 | 720-810 (90) | Frontal medio | karateka `neutra`, cejas 0,3; `caminos` p 0->1 f735-780 (tinta) | «¿Competir o seguir el Camino?» | C |
| 12 | 810-900 (90) | Frontal | karateka `rei` sostenido; tarjeta «Cuéntalo en comentarios» fija; logo según `editor.md`; >= 2,5 s legible | «Cuéntalo en comentarios» | C |

Suma: 72+72+60+66+54+75+51+90+78+102+90+90 = 900. (Locución 69 palabras; plano 5 y 7 son los más justos.)

## Reparto de tramos
- **A** (planos 1-4, f0-270, 9 s): incluye gancho (plano 1), karateka frontal, rollo con 1948 y maestro.
- **B** (planos 5-8, f270-540, 9 s): 1957, gimnasio, público y pruebas (el tramo más pesado: público y pareja).
- **C** (planos 9-12, f540-900, 12 s): Nakayama, «según la JKA», pregunta y cierre.
Continuidad: mismo cinturón negro, modo tatami en 1-2 y 11-12, papel en 3-10; la silueta del 5 sigue en la misma posición que la del 4.

## Datos permitidos (storyboard/dosier)
26 abr 1957 (solo «Abril de 1957»), 20 oct 1957 Tokio, JKA 1948, 4 pruebas, «según la JKA: el primero con reglas». Sin «instructor jefe», sin nombre de gimnasio, sin ganadores.

## Riesgos / observaciones del jefe
- Silueta sale marrón oscuro por la luz del dōjō (como Itosu); aceptado. El `maestro-manos-atras` de espaldas se lee bien (hoja).
- `crearGimnasio` es un bloque + techo plano: en la hoja el tejado se ve como cuña oscura y las ventanas como cuadrados negros. Es pobre: el tramo B debe mirarlo y, si molesta, taparlo parcialmente con tarjeta o sustituirlo por `crearCasa().construir`/`crearMaqueta`.
- `lineaTiempo`: etiquetas «Abr 1957» (80 px) y «20 oct» solapan si están a x 0.55 y 0.9 con el recorrido de 920 px; separar a x 0.45 y 0.92, o mostrar un solo hito por plano (5 y 6).
- La prueba superpone todos los 2D a la vez, por eso se ven solapados: en plano real salen escalonados.
- Público: las cabezas muestran un moño/pelo bajo contraluz; usar `verRostro(false)` (ya aplicado) o `peinado` corto si molesta.
- «Solo hombres» va solo a voz, no en pantalla.

## Pendiente para la biblioteca
Candidatos: `crearGimnasio`, `lineaTiempo` (variante con hitos), `iconosPruebas`, `caminos`, `rotuloJKA`, `siluetaNakayama2D`, `crearPublico`. No hay pose nueva.
