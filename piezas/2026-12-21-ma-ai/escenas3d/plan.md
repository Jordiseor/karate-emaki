# Plan de animación: Ma-ai, ¿cuánto es «un paso»?
30 s = 900 fotogramas (30 fps), 1080x1920, 10 planos (uno por escena del storyboard). Jefe: Animador (22 dic). Assets: `src/maai.js` (prueba `src/prueba-assets.html`, hoja `hoja-jefe.png`). Salida: `escenas3d/plano-NN.mp4` + `plano-NN.png` (fotograma central). Escenas en `src/escena-NN.html` (importan `./maai.js`; cargar antes `../../../../animacion/marca.js`).

## Estilo común
- `const M = C.iniciar(); const {ctx,esc,P,a,b} = M`: dōjō de madera (niebla y sombras ya ampliadas), A = `a` (alto, cinturón #B01620), B = `b` (escala 0,84, cinturón #1F4C9A). Misma cara y gi. Render escala 0,5; fotograma `--t` antes del clip.
- Eje de combate = eje X: A a la izquierda mirando +X (rumbo 90), B a la derecha (−90). Distancia base `C.D` = 0,95 m entre orígenes: el gyaku-zuki de A llega y el de B se queda corto. No la cambiéis en los planos 3–5.
- Golpe: `C.golpe(P, f)` + `C.poner` / `C.pareja`, que anclan el pie trasero (la cadera avanza). Mismo método para A y B. Entrada del golpe ≈ 6–8 fotogramas (`U.easeOut`).
- Quien recibe: B con `P['ao-guardia-alta']` (plano 3); A recibe en el plano 4 también con `ao-guardia-alta` (así el hueco se ve). Los pies no se mueven entre 3 y 4.
- Texto: `C.texto(ctx, [líneas], {y, size})` (84 px, tinta con halo, y = 290). Visible desde el fotograma 0 de cada plano (sin entrada en el plano 1). Todo entre 250 y 1570 px. Tinta #1A1A1A, papel #F4EFE6.
- Rojo #C8102E solo en línea, círculos, huellas, «?», extremidades iluminadas, destello y flechas (el cinturón de A es #B01620). Sin metros, cifras ni escala. Sin contacto real: nada de reacción al golpe. Sin Math.random/Date.

## API de `src/maai.js` (import * as C from './maai.js')
| Función | Uso |
| --- | --- |
| `C.iniciar({escala})` | Montaje. `KaratekaBajo(o, s)` es la clase de B; `C.ESCALA_B` |
| `C.pareja(M, {dist, cx, cz, poseA, poseB})` | Coloca los dos; llamar cada fotograma |
| `C.poner(k, P, pose, x, z, rumbo)` | Uno suelto, con pie trasero anclado respecto a kamae |
| `C.golpe(P, f)` / `C.paso(P, f)` | kamae → hanmi → kiai / paso en guardia (piernas de `paso-nivel`, f 0..1 = un paso; la traslación la pone el animador moviendo `dist` o `x`) |
| `C.pieDelantero(k)` | Centro del círculo (llamar con k en kamae, antes del golpe, y guardar) |
| `C.crearAlcance(esc)` → `.poner(centro, radio, {alfa, angulo, rumbo, grosor})` | Disco translúcido con borde; `angulo` < 360 = sector. Estirar = animar `radio`. `C.RADIO_A` 0,9 (cubre a B), `C.RADIO_B` 0,45 (no llega a A) |
| `C.crearLinea(esc)` → `.poner(x, z, {largo, ancho, alfa, crecer})` | Línea roja perpendicular al eje, en x = 0. Para girarla: `.raiz.rotation.z` |
| `C.crearPaso(esc)` → `.poner(desde, hacia, p, alfa)` | Huella tenue, trazo discontinuo y huella llena (`THREE.Vector3`). En cenital: en z = +0,6 (delante) para que el cuerpo no las tape y con x entre −1,15 y +0,75 (más a la derecha se salen del cuadro) |
| `C.iluminar(k, f)` | Solo brazos y piernas en rojo, f 0..1 |
| `C.modoPapel(esc, true)` | Sin tarima ni paredes, fondo #F4EFE6; dibujar con `{vineta:false}` |
| `C.mitad(ctx, esc, 0\|1)` | Pantalla partida: en vez de `esc.dibujar`, franja central en la mitad de arriba / abajo (recolocar la pareja entre las dos llamadas; sin viñeta) |
| 2D `C.interrogacion(ctx,x,y,t)` · `C.reloj(ctx,x,y,vueltas)` · `C.destello(ctx,x,y,p)` · `C.flecha(ctx,x0,y0,x1,y1,p)` · `C.sello(ctx,[líneas],p,{y})` | Llamar después de dibujar el 3D. Para anclar a un punto 3D: `esc.proyectar(v)` |
| `H2.kanji(ctx,'間合い',540,800,250,{color:'#1A1A1A', prog})` | De `animacion/3d/historia2d.js`; probado, sale bien |

## Cámaras probadas (`C.camara(esc, a, b, f)`, `C.CAM`)
- `cenital` (dist 8,4, azimut −26, elevación 58): el plano del reel; A a la izquierda y algo más abajo, contacto y círculos legibles. Figuras entre y ≈ 500 y 1250. Es un picado alto, no 90°: a 90° solo se ven cabezas.
- `hueco` (dist 6,6, azimut −6, elevación 52): plano 4, hueco entre el puño de B y A.
- `mitad` (dist 11,5, azimut −18, elevación 55, centro y 1,15): para `C.mitad` (planos 6–7).
- `tres4` (dist 8,2, azimut 14, elevación 8): plano 10, de frente, uno junto a otro (`a.colocar(-0.45,0,10)`, `b.colocar(0.45,0,-12)`).
- Plano 8 (papel): `esc.orbita({centro:[0,2.0,0], distancia:11, elevacion:3, fov:27})` con `dist: 1.2`: figuras pequeñas abajo.

## Plano a plano (30 fps)
| # | Fotogramas (dur.) | Cámara | Poses / assets | Texto | Tramo |
| --- | --- | --- | --- | --- | --- |
| 1 | 0–75 (75) | `cenital` | f0: kamae, línea, texto. f5–30 B retrocede 0,45 m (`dist` D → D+0,45, `cx` 0 → 0,22; piernas `C.paso`). Corte seco: f30 A `golpe` (6–8 f) y se queda corto. Sacudida mínima (±0,02 en `centro`, 6 f) | «Un paso atrás... / y no llega» | A |
| 2 | 75–150 (75) | `cenital` | Kamae a D+0,45 volviendo a D si se quiere; `crearPaso` x2 en z = +0,6, largos distintos (B ≈0,5, A ≈0,85) con `p` 0→1; `interrogacion` en el centro (540, 900) | «¿Cuánto es / “un paso”?» | A |
| 3 | 150–240 (90) | `cenital` | D. `alcance` A desde `pieDelantero(a)`, radio 0→`RADIO_A` (f150–180); A `golpe` f195; B `ao-guardia-alta`; `destello` en `proyectar(a.punto('manoD'))` | «A te alcanza» | A |
| 4 | 240–315 (75) | `cenital` → `hueco` (f240–265) | B `golpe` f265, A `ao-guardia-alta`; círculo B `RADIO_B` (`rumbo: -90`); línea y pies como en 3 | «Tú a él, no» | A |
| 5 | 315–405 (90) | `cenital` | Ambos `neutra`; `iluminar` 0→1 (f320–345) en A y B; luego los dos círculos se redibujan (radio 0→RADIO) | «Cada cuerpo, / su alcance» | B |
| 6 | 405–510 (105) | `mitad` x2 | `C.mitad`: arriba dist D+0,5 y B `paso` muy lento (no llega a acercarse a tiempo), A fuera de su alcance; abajo mismo paso y misma longitud pero rápido (≈12 f) y entra. Franja divisoria papel y = 880–1040 con el texto (size 72, y ≈ 920); `reloj` en (930, 790) y (930, 1500) | «Y también cuenta / el tiempo» (o en una línea) | B |
| 7 | 510–600 (90) | `mitad` inferior ampliada a pantalla completa (`esc.dibujar`, acercar a dist ≈ 9) | Parte del final del 6; B cruza rápido; su círculo crece (RADIO_B → ≈ 0,95) hasta pasar sobre A, sin crecer la figura; `destello` breve, sin golpe | «Más rápido, / más alcance» | B |
| 8 | 600–690 (90) | papel | `modoPapel`; `H2.kanji` 間合い con `prog` 0→1; dos `flecha` (espacio, tiempo) que se juntan (240→470 y 840→610, y = 1010) | «Ma-ai 間合い: / distancia de combate» | C |
| 9 | 690–795 (105) | `cenital` | Restaurar `modoPapel(esc,false)`. A y B cambian de sitio y distancia (dist 0,95–1,8, cx ±0,3, pasos cada ≈ 20 f); la línea se mueve al punto medio (`linea.poner(cx, 0)`); `sello` f720 ['JKA, Technical Manual for the', 'Instructor, 2008 (jiyū-ippon-kumite)'] a y ≈ 1400 | «Manual JKA: / sin distancia fija» | C |
| 10 | 795–900 (105) | `tres4` | Lado a lado; B mira a A (`cabeza.giro`, probar signo) y `encoge-hombros` con `easeBack`, cara `{cejas:0.5, sonrisa:0.15, torcida:0.4}`; línea y círculo laten al fondo. Logo / «KARATE EMAKI» y últimos 45 f limpios y quietos | «¿Más alto / o más bajo?» | C |
Suma: 75+75+90+75+90+105+90+90+105+105 = 900.

## Reparto de tramos
- **A** (planos 1–4, f0–315): gancho, huellas, A llega, B no llega.
- **B** (planos 5–7, f315–600): extremidades, pantalla partida, velocidad.
- **C** (planos 8–10, f600–900): kanji, distancia variable, cierre.
Continuidad: misma luz, cinturones y `C.D`; del 4 al 5 la línea no se mueve.

## Riesgos / observaciones
- Hoja `hoja-jefe.png` (8 fotogramas de prueba: corto, huellas, A llega, hueco, extremidades, partida, kanji, cierre; el texto del gancho se repite en todos solo para medir sitio). Renderizada a escala 0,5 con las cámaras de `maai.js`.
- Radios de círculo y `D` son de dibujo (no medidas): no rotularlos.
- El hueco del plano 4 es pequeño (≈ 0,17 m): por eso la cámara `hueco`, casi lateral.
- `paso` usa solo piernas de `paso-nivel`: revisar que los pies no resbalen mucho; si se ve, mover `dist` más corto.
- Plano 10: el sentido de `cabeza.giro` de B no está probado; el logo de cierre lo resuelve el tramo C (texto sans o `logo3d.js`).
- Candidatos a biblioteca: `KaratekaBajo`, `crearAlcance`, `crearPaso`, `iluminar`, `modoPapel`.

Tramo B: hechos 5–7. En 5 los círculos van centrados en los pies de cada figura (de pie en neutra, no en el pie de kamae); en 6 A se retira 0,55 solo arriba y B avanza 0,65; líneas de velocidad 2D en 7 dibujadas en la escena. Sin cambios en maai.js.

Tramo C: hechos 8–10 (hoja-C.png). En 8 rótulos «espacio»/«tiempo» (56 px) bajo las flechas; en 9 los pasos se aplican sin anclar pie (C.paso + colocar), cámara cenital a 8,8; en 10 `cabeza.giro` negativo en B mira a A (-48, probado), pregunta fuera en f54–60 y «KARATE EMAKI» en texto 2D. Sin cambios en maai.js.
