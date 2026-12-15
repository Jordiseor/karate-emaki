# Plan de animación: ¿Sirve de algo el kiai?
30 s = 900 fotogramas (30 fps), 1080x1920, 10 planos. Jefe: Animador (15 dic). Assets propios: `src/kiai.js` (prueba: `src/prueba-assets.html`, hoja: `hoja-jefe.png`, 8 vistas a escala 0,5). Salida: `escenas3d/plano-NN.mp4` + `plano-NN.png` (fotograma central). Salida del reel: sáb 9 ene 2027.

## Estilo común
- `const { ctx, esc, P, k } = C.iniciar({rumbo:90})` (`import * as C from './kiai.js'`): `crearEscenario({escala:0.5})`, poses `yoi, kamae, neutra, choku-zuki-kiai, gyaku-zuki-kiai, zenkutsu-dachi, en-cuclillas-medio, brazos-arriba, encoge-hombros, asentir, osu-puno-pecho`, karateka cinturón AZUL (mismo en todo el reel), dōjō de madera cálido. Perfil = `k.colocar(0,0,90)` (mira a +X; saco en x≈0,75).
- Caras: `C.NEUTRA` (sin kiai), `C.CARAS.kiai` (grito 1, ceño) y `C.mezclarCara(a,b,f)`; la boca se abre en el instante del impacto, no antes.
- Golpe: `C.golpe(P,'choku'|'gyaku',f)` (f 0 guardia, 1 impacto) y `C.cicloGolpe(t,t0,T)` (determinista, entra 0,12 s). Saco: `saco.mover(p)` o `saco.vaiven(t,t0)` en el impacto.
- Texto: `C.tarjeta(ctx,t,[líneas])` (84 px, y=290), pequeño ≥48 px, todo entre y 250 y 1570. Rojo #C8102E solo en onda del grito, flecha del abdomen, aguja, línea de altura, cifra «7–15 %». Sin Math.random/Date. Render escala 0,5, de 2 en 2; fotograma de prueba `--t` antes del clip.
- Prohibido: decir que el kiai asusta al rival; cifras en barras/aguja/alturas; cifras de muestra (n) en pantalla. La barra va SIEMPRE con `C.selloIlustracion` visible (52 px) mientras exista; diferencia entre barras pequeña (b = a + 0,08…0,12).

## API de `src/kiai.js`
| Función | Uso |
| --- | --- |
| `iniciar({cinturon,rumbo})`, `otro(esc)` | Karateka principal y segundo (plano 2) |
| `CAM.{perfil,cara,ancha,mesa,fila,frontal}`, `camara(esc,a,b,f)` | Cámaras y interpolación |
| `golpe`, `cicloGolpe`, `salto(k,P,s,alt)` | Golpe, ciclo de golpes, salto en el sitio (misma `alt` con y sin kiai) |
| `crearSaco(esc,{pos:[x,z],dir})` | `{raiz, mover(p), vaiven(t,t0,amp), visible(v), punto()}`; cadena hasta y=2,3 |
| `crearMesa`, `crearDinamometro(esc,{x,y,z})`, `crearMano` | Mesa de madera; dinamómetro con aguja roja SIN números (`.nivel(0..1)`; silencio 0,50 → kiai 0,58); mano `.apretar(0..1)` |
| `crearMunecoCalle(esc,{color,mochila})` | Muñeco de calle (gi de color, cinturón del mismo color) + mochila |
| `crearAlfombra`, `crearPad(esc,{x,z,y})` | Alfombra de contacto y pad `{golpeado(p)}` |
| `ondaGrito(ctx,x,y,p,t,{ang})` | Arcos rojos vibrantes desde la boca (`esc.proyectar(k.punto('cabeza'))`, desplazar ≈ +140 px en x) |
| `interrogacion(ctx,x,y,size,{color})` | «?» grande |
| `marcador(ctx,a,b,{y,w,h,gris})` | Marcador de dōjō de 2 barras, sin cifras ni escala |
| `selloIlustracion(ctx,{y})` | Sello «Ilustración, no medida» |
| `tarjetaAgarre(ctx,p,{y})` | Tarjeta «Apretón de mano · 7–15 % (rojo) · más con kiai» |
| `barrasMixtas(t)` | `[a,b]` oscilantes casi iguales (plano 8) |
| `abdomen(ctx,esc,k,p,t)` | Brillo cálido + flecha roja al vientre (plano 9) |
| `kanjiKiai(ctx,p,{y,size})` | 気合 trazado (usa `historia2d.kanji`) |
| `lineaAltura(ctx,y)`, `flecha2D`, `tarjeta`, `pequeno` | Línea de salto, flecha, textos |

## Cámaras probadas (hoja-jefe.png)
- `CAM.cara` (plano 1): cabeza + onda a la derecha, lee bien. Con cara en el tercio superior, titular a y=290 queda arriba: comprobar que no tape la cabeza (en la prueba no hay titular a la vez).
- `CAM.perfil` con saco en x=0,75: ok; el marcador a y=560 tapa la cabeza → en plano 3 ocultar karateka y saco (`k.raiz.visible=false`) o usar fondo solo dōjō.
- Plano 2 partido: `centro [-0.55,1,0], distancia 16`, A en x=-2,3 con saco en -1,55; B en x=0,5 con saco en 1,25 (`saco2`). Funciona, figuras pequeñas (≈ 440 px). Alternativa si se prefiere más grande: dos renders y recorte por mitades.
- Plano 4: `CAM.mesa` con `distancia 2.7, elevacion 10`, mano girada `rotation.z=-π/2`, `position (0.3,0.9,0.12)`. La tarjeta de agarre a y=330 pisa la parte alta de la esfera: bajar la cámara (`centro[1]` ≈ 0,8) o tarjeta a y=250.
- Plano 5: `CAM.fila`, muñecos separados 0,85 y `colocar(x,0,35)`; la mochila sale grande y casi plana: reducir caja a 0,26×0,36×0,14 y subir z a −0,17.
- Plano 9: `frontal` con `distancia 7.5`, kanji y=280 size 250, tarjeta y=1180.

## Plano a plano (30 fps)
| # | Fotogramas (dur.) | Cámara | Poses / assets | Texto | Tramo |
| --- | --- | --- | --- | --- | --- |
| 1 | 0-90 (90) | `CAM.cara` con leve alejamiento a perfil; f0 ya en movimiento | `choku` con `CARAS.kiai`, `ondaGrito` en el impacto (f≈6); `saco.vaiven`; corte seco f72-90 a «?» (`interrogacion` sobre `saco.punto()`) | «¿Fuerza o solo ruido?» | A |
| 2 | 90-180 (90) | `CAM.ancha` d=16 | Izq `gyaku` cara `NEUTRA`; der `gyaku` + `CARAS.kiai` + onda; mismo cinturón y mismo ciclo (`cicloGolpe`); dos sacos | «Sin kiai · Con kiai» (84 px o dos etiquetas) | A |
| 3 | 180-270 (90) | Fondo dōjō sin figuras | `marcador(a≈0.42, b≈0.52)`: barras crecen con easeOut, b un pelín más; `selloIlustracion` desde f180 | «Ilustración, no medida» (sello) + «Gritar ayuda… un poco» | A |
| 4 | 270-390 (120) | `CAM.mesa`; corte a f330 | Toma 1 (270-330): `nivel` 0→0,50, mano silenciosa, cara NEUTRA fuera de plano; toma 2 (330-390): boca abierta (cabeza asoma o 2D «AAA»), `nivel` →0,58; `tarjetaAgarre` p desde f330 | «Apretón de mano: entre un 7 y un 15 % más» (tarjeta) | A |
| 5 | 390-480 (90) | De `CAM.mesa` a `CAM.fila` (se abre) | 3 `crearMunecoCalle` con dinamómetro; karateka azul desenfocado al fondo (z=-2,2) sacude la cabeza (`encoge-hombros`/giro de cabeza) | «Ojo: no eran karatecas» | B |
| 6 | 480-570 (90) | `CAM.perfil` | `cicloGolpe` gyaku con kiai; `marcador` del plano 3 entra y se vuelve gris (`gris:true`) con `interrogacion` grande; `selloIlustracion` | «¿Y en el golpe de karate?» | B |
| 7 | 570-660 (90) | `CAM.perfil` a lado alfombra (centro [20.3,1,0]) | `salto` kiai y sin kiai con la MISMA `alt` (0,35) y `lineaAltura` roja a la misma y; después `golpe` choku contra `crearPad` | «Karatecas: saltos y reacción, igual» | B |
| 8 | 660-735 (75) | `CAM.perfil` | `cicloGolpe` T=0,8 alternando con/sin kiai (cara), `saco.vaiven`; `marcador(...barrasMixtas(t))` pequeño arriba; `selloIlustracion` | «En el golpe: mixto o nulo» | C |
| 9 | 735-810 (75) | `CAM.frontal` d=7,5 | `yoi` → respira (subir `k.punto` pecho/inclinar -2° sutil), `abdomen` p 0→1 f750-780, `CARAS.kiai` en f780, `kanjiKiai` trazo f780-810 | «Espíritu, ímpetu, sintonía» | C |
| 10 | 810-900 (90) | `CAM.perfil` o frontal | `kamae` puño en guardia, sonrisa 0,7; logo con cara de kiai (`logo3d.crearLogo`, `CARAS.kiai`) cae en f840-870 y queda discreto abajo (y≤1500); pregunta visible desde f840 (≥ 1,5 s antes del final) | «Ni magia ni solo ruido. ¿Tú gritas o no?» (máx. 7 palabras por tarjeta: dos tarjetas) | C |
Suma: 90+90+90+120+90+90+90+75+75+90 = 900.

## Reparto de tramos
- **A** (planos 1-4, f0-390, 13 s): gancho, split, marcador, dinamómetro. Lleva todos los assets nuevos de mesa y saco.
- **B** (planos 5-7, f390-660, 9 s): muñecos de calle, marcador gris, salto/pad. Los más pesados en 3D (fila de 4 figuras).
- **C** (planos 8-10, f660-900, 8 s): barras mixtas, abdomen+kanji, cierre con logo.
Continuidad: mismo cinturón azul y dōjō; el plano 6 reusa saco y marcador del 3 (misma posición y y=560); plano 10 acaba con logo abajo y pregunta arriba.

## Riesgos / observaciones
- `salto`: en la prueba no se ve claramente en el aire (pose con `brazos-arriba` al 50 %); el animador del tramo B debe verificar que `raiz.position.y += alt*aire` se aplica (si `aplicarPose` recoloca en suelo, está bien porque se suma después). Si no se lee, alternativa: línea de altura 2D con dos siluetas.
- Mochila de `crearMunecoCalle` demasiado grande y plana (ajuste arriba); ropa de calle = gi de color, no hay ropa real. Aceptable como «muñeco de calle sin cinturón».
- Fila de 4 figuras a escala 0,5 ≈ 3-4 s por fotograma: render de B es el más lento.
- Kanji 気合 a trazos funciona (fuente Noto Serif CJK JP); mantenerlo fuera de la cabeza.
- Datos: 7–15 % solo en tarjeta del plano 4 (agarre, no golpe); sin cifras de muestra, sin autores en pantalla.

## Pendiente para la biblioteca
Candidatos a `animacion/3d/`: `crearSaco`, `crearDinamometro`+`crearMano`, `crearMunecoCalle`, `crearAlfombra`/`crearPad`, `ondaGrito`, `marcador`, `selloIlustracion`, `tarjetaAgarre`, `abdomen`.
