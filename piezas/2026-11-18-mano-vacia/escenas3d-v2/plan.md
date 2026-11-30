# Plan de animación 3D v2 · mano-vacia (35 s, 10 planos, 1080×1920, 30 fps, sin audio)

Jefe de animación: añadidos los assets 2D v2 a `animacion/3d/manovacia.js` (sección «v2», documentada en su cabecera) y hecho el **plano 1**
(`src/plano-01.html`, `plano-01.mp4`, `plano-01.png`) como referencia. Hoja de prueba de todos los assets: `src/prueba-assets.html`.
Los animadores de tramo NO tocan `animacion/`, `plano-01.*` ni `prueba-assets.html`. Reutilizan `../escenas3d/src/comun.js` (v1; no se edita).
Storyboard: `../storyboard-v2.md` (texto, locución y notas de datos). Aquí solo encuadre, assets y tiempos.
v2 es casi todo 2D: **sin escenario 3D** salvo planos 7 (libro 3D opcional), 9 y 10 → 2D ≈ 3,5 s de render por segundo de clip.

## Reglas comunes
- Cada plano: `src/plano-NN.html` copiando `src/plano-01.html`; `import * as C from '../../escenas3d/src/comun.js'`; `C.iniciar2D()` o `C.iniciar3D()` (escala 0,5).
- Prueba antes del clip, desde `escenas3d-v2/`:
  `node ../../../animacion/render.mjs src/plano-NN.html --t 0 --png <scratchpad>/pNN-0.png` (t = 0, mitad y final; mírala).
  Clip: `node ../../../animacion/render.mjs src/plano-NN.html --out plano-NN.mp4 --png plano-NN.png`. Duración = `window.DURACION`.
- Estilo (como plano 1): `C.papel(ctx)` primero; kanji GRANDES (≥ 250 px) de uno en uno; tarjeta con `C.tarjeta(ctx, t, [líneas], { t0:-1|0.1, y:330 })`
  (fija en y 330; máx. 7 palabras en total; ≥ 84 px) y nada importante bajo y 1570. Rojo: solo el kanji que se explica, años y «según la transcripción».
- Determinismo: nada de `Math.random`/`Date`. Funakoshi y asistentes de 1936: solo silueta sin rostro. Sin 1924, 1929, «la mayoría», «decidieron».
- Si falta algo: dibújalo dentro de tu plano y apúntalo en «Pendiente» (abajo, solo tu tramo).

## Assets nuevos (`C.MV` = `manovacia.js`, `C.H2` = `historia2d.js`)
| Asset | Para | Firma |
| --- | --- | --- |
| `H2.kanji(ctx,'唐',x,y,size,{prog,color})` | 4, 10 | las zonas de 唐 (庚 / 口) ya existen en `ZONAS`; 手 también |
| `MV.palabraPartida(ctx,p,x,y,size)` | 2 | p 0→1: bloques se separan, «kara», «te» (手 → rojo), flechas → «karate». Devuelve centros A/B |
| `MV.marcosVacios(ctx,t,{p,ondas,y,w,h,size,relleno:[f,f]})` | 3, 4, 5 | «kara» en medio, 2 marcos discontinuos, ondas animadas con t. Devuelve `{izq,der,centro}` = rects donde pintar 唐 / 空 |
| `MV.lineaTiempo(ctx,p,{y,etiquetas,subs})` | 6, 7, 8 | p = hitos alcanzados 0→3. Devuelve `{x:[190,540,890], y}` |
| `MV.libro2D(ctx,x,y,w,{texto,prog,lomo,texto2,lomo2,flip})` | 6, 7 | cubierta 唐手 → `flip` 0→1 → manual con 空手 en el lomo |
| `MV.mesaSiluetas(ctx,t,x,y,w,{n,periodico,sello,reloj})` | 8 | mesa larga, siluetas sin rasgos, periódico, sello «?», reloj |
| ya existían | | `MV.tintaKanji`, `MV.reloj`, `MV.selloInterrogante`, `MV.crearFunakoshi()` (silueta 3D), `P.yoi`, `C.aviso`, `C.fecha`, `C.pasadaPincel` |

Marcos en plano 4/5: tamaño por defecto `w 300, h 330` queda pequeño para un kanji «GRANDE»: pasa `w: 420, h: 520` (el centro «kara» baja a `size: 120`) o escribe el kanji a 330 px sobresaliendo del marco; lo importante es que se lea.

## Reparto (segundos = `window.DURACION`; suman 35,0)
| Tramo | Planos | Tiempos | Render estimado |
| --- | --- | --- | --- |
| Jefe (hecho) | 1 | 0,0–3,0 (3,0 s) | 10 s |
| **A** | 2, 3 | 2: 3,0–7,5 (4,5 s) · 3: 7,5–10,5 (3,0 s) | 2D, ≈ 30 s |
| **B** | 4, 5, 6, 7 | 4: 10,5–14,0 (3,5) · 5: 14,0–17,5 (3,5) · 6: 17,5–20,5 (3,0) · 7: 20,5–23,5 (3,0) | 2D, ≈ 1 min |
| **C** | 8, 9, 10 | 8: 23,5–27,5 (4,0) · 9: 27,5–32,0 (4,5) · 10: 32,0–35,0 (3,0) | 8 2D; 9 y 10 3D ≈ 2,5 min c/u |

(Reparto pedido: tramos 1–3, 4–7, 8–10; el tramo A incluye el plano 1 ya hecho como referencia.)

## Fichas
**Plano 2 (A, 4,5 s).** Encuadre: 空手 grande arriba (centro y ≈ 520, size 380), rōmaji y «karate» debajo hasta y ≈ 1100.
`MV.palabraPartida(ctx, U.prog(t,0.3,3.2), 540, 520, 380)`. Arranca igual que acaba el plano 1 (空手 en tinta, sombra). Tarjeta
«kara + te = karate / [r]Te = mano[/r]» entra a t≈2,2 (hay que separar en dos tarjetas o dos líneas ≤ 7 palabras). 手 en rojo lo hace el asset. DATO en letra pequeña.
**Plano 3 (A, 3,0 s).** «kara» en el centro con dos marcos vacíos: `MV.marcosVacios(ctx, t, { p: U.prog(t,0,0.6), ondas: U.prog(t,0.8,1.2), y: 900 })`.
Sin kanji dentro (storyboard). Tarjeta «kara» se escribe de dos maneras. Último 0,3 s: marcos se vuelven a quedar vacíos, listos para el 4.
**Plano 4 (B, 3,5 s).** Mismo layout de marcos que el plano 3 (para continuidad): `relleno:[1,0]`; 唐 se escribe en `izq` con `H2.kanji(..., {prog:U.prog(t,0.2,1.8), color:C.ROJO})` a ≈ 330 px,
«= China» debajo del marco, «kara» pequeño arriba. En el último 0,8 s 唐手 completo «mano china» (rótulo pequeño, no sustituye a la tarjeta). Rōmaji «kara», nunca «Tang». DATO.
**Plano 5 (B, 3,5 s).** Igual con `der`: 空 se escribe, «= vacío». Al final (t ≥ 2,2) las dos tarjetas lado a lado (唐 izq, 空 der) con «kara» en medio y la onda activa (`ondas: 1`); luego 空手 «mano vacía» en rótulo. Tarjeta «空 = vacío. Mismo sonido: kara» (máx. 7 palabras).
**Plano 6 (B, 3,0 s).** `MV.lineaTiempo(ctx, U.prog(t,0.1,1.3)*1, { y: 1150, etiquetas:['1922','1935','1936'] })`: solo se ve el primer hito (limita `p ≤ 1`; los otros dos no aparecen aún: no los dibujes, pasa `etiquetas` y p como máximo 1).
Sobre el hito 1922: silueta de Funakoshi con libro: lo más seguro es `MV.libro2D(ctx, 540, 700, 330, {texto:'唐手'})` + silueta 2D plana (cabeza+hombros, como `mesaSiluetas` con n=1) detrás. Si el animador quiere 3D, `MV.crearFunakoshi()` + `P.yoi` y la nota de libro sostenido de v1 (`escenas3d/plan.md`). Tarjeta «1922: "mano china"». DATO.
**Plano 7 (B, 3,0 s).** Continúa: `lineaTiempo` con `p` 1→2 (línea avanza a 1935), `libro2D(…, {texto:'唐手', texto2:'空手', lomo:false, lomo2:true, flip:U.prog(t,0.6,1.6)})` (el libro se «gira» y pasa a manual con 空手 en el lomo). Tarjeta «1935: "mano vacía"». Sin título del libro en pantalla.
**Plano 8 (C, 4,0 s).** Línea con p 2→3 arriba (y ≈ 520, compacta: pasa `y` y `size: 90`) + cartel «Naha» (texto, no edificio) y debajo `MV.mesaSiluetas(ctx, t, 540, 1250, 920, { n: 5, reloj: U.prog(t,0.4,0.8), sello: U.prog(t,2.0,2.4) })`.
Letra pequeña roja `C.aviso(ctx, t, 'según la transcripción', { t0: 2.6, y: 1500 })`. Sin Funakoshi en la mesa. Tarjeta «1936: Naha, sin decidir». DATO D* (según la transcripción de Toyama).
**Plano 9 (C, 4,5 s, 3D).** `C.iniciar3D()`; `MV.crearFunakoshi()` en `P.yoi` a ≈ 5 m, manos abiertas y vacías (si `yoi` no las abre, usar `mezclar` con una pose de palmas arriba o dibujar las manos como 2D), cámara a media altura (órbita centro [0,1,0], dist 5, fov 30).
Sobre las manos: 空 en rojo a trazos con halo luminoso (`H2.kanji` con `halo`, `H2.velo` suave) y dos etiquetas «sin armas» / «sin vanidad» que salen de cada mano (≥ 48 px). Tarjeta «Para Funakoshi: sin armas, sin vanidad». Sin *mushin*. DATO.
**Plano 10 (C, 3,0 s, 3D).** Karateka a cámara, cinturón negro, brazos cruzados, sonríe (`k.cara`, ver v1 `escenas3d/src/plano-11.html` para la pose y la cara). Detrás, 唐手 y 空手 como carteles (`H3.crearCartel` o 2D tras el 3D con `overlay`). Final: queda 空手 en rojo; el último fotograma debe parecerse al fotograma 0 del plano 1 (bucle). Tarjeta «¿Sabías que era "mano china"?».

## Pendiente (los animadores apuntan aquí lo que hayan dibujado dentro de su plano)
- (A) —
- (B) —
- (C) —

## Notas del jefe
- `palabraPartida` y `libro2D` usan la misma tipografía del resto; kanji del lomo ≈ 70 px en un libro de 240 px de ancho: para el plano 7 usa `w ≥ 330` para que se lea.
- 唐 ya estaba en `ZONAS` de `historia2d.js` (no ha hecho falta tocarla); se ha comprobado que se traza.
- Pruebas hechas en 2D; `mesaSiluetas` se ve plana a propósito (siluetas sin rasgos). No hay versión 3D nueva: la `crearMesaNueve` de v1 sigue disponible si C prefiere 3D.
