# Plan de animación: ¿Cuánto avanza tu hombro al girar la cadera?
30 s = 900 fotogramas (30 fps), 1080x1920, 12 planos. Jefe: Animador (8 dic). Assets propios: `src/alcance.js` (prueba: `src/prueba-assets.html`, hoja: `hoja-jefe.png`). Salida: `escenas3d/escena-NN.mp4` + `escena-NN.png` (fotograma central).

## Decisión del Sensei (obligatoria)
- NO hay pose nueva. `gyaku-zuki-fin` del storyboard = `gyaku-zuki-jodan` (o `gyaku-zuki-kiai` si se ve mejor desde arriba). Los giros de 14/30/45/60/65-75° se hacen rotando el rig con `A.girarTorso(pose, grados)`.
- Modelo «orientativo»: rótulo `A.rotuloModelo(ctx)` visible en TODOS los planos con cifra (5-10) y en el 8 sello; los demás planos pueden llevarlo. Rojo solo en: punto del hombro, regla, arcos, trazo del hombro, flecha de cadera, cifras.

## Estilo común (los tres tramos)
- `crearEscenario({ escala: 0.5, fondo: 'degradado' })` + `A.fondoPapel(esc)` (papel #F4EFE6, sin madera). Karateka: `new Karateka3D({cinturon:'naranja'})` + `A.silueta(k)` (tinta, sin rostro; mismo cinturón en todos los planos). Sin `Math.random`/`Date`.
- Karateka con `k.colocar(0, 0, 90)` (mira a +X = derecha de pantalla). Hombro que golpea en gyaku-zuki = derecho (`hombroD`; puño derecho, pie izquierdo delante).
- Texto 2D tras `esc.dibujar(ctx)`: sans de marca, >= 48 px (titulares >= 72), <= 6 palabras, y entre 250 y 1570 px. Tarjeta con pop de 6-9 fotogramas. Tinta sobre papel; la cifra clave en rojo con halo (`A.cifra`).
- Cambio visual interno cada 1,5-3 s (zoom, giro de cámara 10-20°, pulso del punto). Render a escala 0,5, de 2 en 2 como mucho; fotograma de prueba (`--t`) antes del clip.
- Si falta algo, dibújalo dentro del plano y apúntalo en «Pendiente para la biblioteca».

## API de `src/alcance.js` (`import * as A from './alcance.js'`; rutas `../../../../animacion/...` desde `src/`)
| Función | Uso |
| --- | --- |
| `A.fondoPapel(esc)` | Fondo papel |
| `A.cenital(esc, { centro:[x,z], altura, fov:26, giro:0 })` | Cámara cenital. Arriba de pantalla = -Z; el karateka (rumbo 90) mira a la DERECHA. `giro` rota la imagen (grados) |
| `A.crearRegla(esc, { largo:0.30, marcas:[0.10,0.14,0.17] })` | Regla roja de suelo en metros reales, cero en `colocar(x, z)`, crece hacia +X. `.mostrar(p)`, `.enrollar(p)` (plano 11), `.iluminar(m \| null)` marca activa, `.punto(m)` -> Vector3 para anclar cifra con `esc.proyectar` |
| `A.crearPuntoHombro(esc, k, { lado:'D', radio:0.03 })` | Punto rojo con aro blanco que sigue al hombro. `.actualizar(pulso 0..1, alfa)` (pulso = un latido). Cerca de cámara usa radio 0.02 |
| `A.crearTrazo(esc, { n:36 })` | Trazo rojo de trayectoria. `.dibujar(f, p, alfa)`, con `f(s)` -> posición del hombro al girar s (ver prueba: reaplica pose y devuelve `k.punto('hombroD').clone()`; reaplica la pose del fotograma al final) |
| `A.girarTorso(pose, grados, { cadera: 0.5 })` | Pose con giro extra (solo giro; reparte cadera/tronco; mantiene `piernasFijas`) |
| `A.arco2D(ctx, { cx, cy, r, desde, hasta, p, texto, tx, ty })` | Arco rojo 2D (grados de pantalla, 0 = derecha, + = horario; para giro anti-horario en pantalla usa `hasta` negativo). Centro con `esc.proyectar` |
| `A.cifra(ctx, x, y, texto, size)` | Cifra roja con halo de papel |
| `A.rotuloModelo(ctx, alfa)` | Rótulo fijo «Modelo orientativo» (48 px, esquina sup. izq., y=290) |
| `A.sello(ctx, p, { lineas })` | Sello plano 8 (tinta con filo rojo) |
| `A.silueta(k)` | Tinta sin rostro |

## Cámaras probadas
- Cenital amplio (planos 1-3, 11): `A.cenital(esc, { centro:[0.1,0], altura:5.2, fov:26 })` (cuerpo entero visible; la regla mide ~120 px a esta altura: está en la hoja, se lee como detalle).
- Cenital cerca (planos 4-8): `A.cenital(esc, { centro:[hombro.x + 0.30, hombro.z], altura:3.0, fov:26 })` (en la prueba con `+0.15` y altura 2,6 el hombro quedó pegado al borde izquierdo: centrar así; regla de 0,17 m ~ 330 px).
- Plano 12: único no cenital: frontal `esc.orbita({ centro:[0,0.95,0], distancia:7, elevacion:3, fov:26 })`, karateka `colocar(0,0,0)` con `kamae`.
- Siluetas lado a lado (9-10): dos `Karateka3D`, `colocar(0,-0.55,90)` y `colocar(0,0.55,90)`, `A.cenital(esc,{centro:[0.1,0],altura:4.2})`.

## Plano a plano (30 fps)
| # | Fotogramas (inicio-fin, dur.) | Cámara | Poses/assets | Texto | Tramo |
| --- | --- | --- | --- | --- | --- |
| 1 | 0-90 (90) | Cenital amplio fija; f0 ya con todo visible (gancho) | `gyaku-zuki-hanmi`; punto hombro D (pulso único en f12-30); regla colocada a su lado, cero en el hombro | «¿Cuánto avanza tu hombro?» f0 | A |
| 2 | 90-165 (75) | Cenital amplio, leve avance | `zenkutsu-dachi` -> `oi-zuki-migi` (paso: `ancla`); estela del puño en tinta | «Oi-zuki: mismo lado, con paso» | A |
| 3 | 165-240 (75) | Cenital amplio | `gyaku-zuki-hanmi` -> `tiron-cadera` -> `gyaku-zuki-jodan` (mezclar); flecha curva roja 2D en la cadera (`esc.proyectar(k.punto('cadera'))`) | «Gyaku-zuki: brazo contrario» | A |
| 4 | 240-315 (75) | Cenital cerca; zoom 5,2 -> 3,0 | `tiron-cadera`; torso gira 0->30° con `girarTorso`; `crearTrazo` del hombro D dibuja a medida; regla visible | «Hombros 40 cm (modelo)» | A |
| 5 | 315-405 (90) | Cenital cerca | giro 0->30° (f330-375); `arco2D` 30°; regla `iluminar(0.10)` con tick; cifra pegada a la marca | «30° ≈ 10 cm» | B |
| 6 | 405-465 (60) | Misma | giro 30->45°; `iluminar(0.14)`; «14 cm» la cifra MÁS grande (size 140) | «45° ≈ 14 cm» | B |
| 7 | 465-525 (60) | Misma, corte seco | giro 45->60°; `iluminar(0.17)`; marca final | «60° ≈ 17 cm» | B |
| 8 | 525-600 (75) | Misma, fondo atenuado (velo papel alfa 0,5) | karateka quieto a 60°; cifra se atenúa; `A.sello(ctx, p)` cae en f535 | «Modelo simplificado, no medición» | B |
| 9 | 600-690 (90) | Cenital 2 siluetas lado a lado | izquierda `girarTorso(hanmi, 14)` con arco 14°; derecha en `gyaku-zuki-hanmi` tenue | «Sin cadera: ~14°» + subtítulo «giro del cuerpo, élite, n = 7» (48 px) | C |
| 10 | 690-765 (75) | Igual | derecha gira a 65-75° (`tiron-cadera` + `girarTorso`); arco amplio; NO decir «del hombro» | «Con cadera: 65–75°» | C |
| 11 | 765-855 (90) | Cenital amplio | `zenkutsu-dachi` quieto; `regla.enrollar(p)` f780-830; sin rival | «Mídelo con tu compañero» | C |
| 12 | 855-900 (45) | Frontal, única no cenital; mantener >= 1,5 s legible (45 f) | `kamae`, de frente; pregunta sobre el tatami (2D, tinta) | «¿Cuál te llega más?» | C |

Suma: 90+75+75+75+90+60+60+75+90+75+90+45 = 900.

## Reparto de tramos
- **A** (planos 1-4, f0-315, 10,5 s): hanmi, oi-zuki, gyaku-zuki, hombro/trazo. Incluye el plano 1 (gancho, cenital amplio).
- **B** (planos 5-8, f315-600, 9,5 s): cifras 30/45/60 y sello. Cámara cerca y regla; es el tramo más cargado de 2D.
- **C** (planos 9-12, f600-900, 10 s): siluetas 14° vs 65-75°, regla enrollada, cierre frontal.
Continuidad: mismo cinturón, mismo fondo papel; el plano 5 empieza con el karateka como termina el 4 (30°, misma cámara); el 9 abre cenital amplio como el 11.

## Datos permitidos
Solo dosier/locución: 30° ≈ 10, 45° ≈ 14, 60° ≈ 17 cm (hombros 40 cm, rotulado modelo); ~14° sin cadera y 65-75° con cadera (giro del cuerpo, n = 7). Sin ganador entre oi-zuki y gyaku-zuki, sin «llega X cm más», sin retrato real.

## Riesgos / observaciones del jefe
- La silueta sale marrón oscuro por la luz del dōjō (no tinta pura); aceptado para continuidad con Itosu. Si molesta, bajar `exposicion` o usar color `#14110F`.
- A esta escala, el hombro pega al borde con la cámara cerca si no se centra en `hombro.x + 0.30`; el trazo rojo del hombro (plano 4) se ve poco si el tronco lo tapa: subir `grosor` a 0.03.
- Giro del tronco: `girarTorso` mueve hombros pero la pose `gyaku-zuki-hanmi` ya trae 45° de cadera; comprobar con hoja que 30°/45°/60° son giros ABSOLUTOS desde cara-al-frente (el tramo B debe restar el giro base de la pose o partir de `P['gyaku-zuki-kiai']`). Los arcos 2D son orientativos; la cifra manda.
- Regla en metros reales: 17 cm son ~120 px en cenital amplio y ~330 px en cerca; no la uses en cenital amplio como dato legible.
- 65-75° del plano 10 puede hacer que el brazo atraviese el torso: revisar y bajar a 65° si pasa.
- Anotar todo lo dibujado fuera de `alcance.js` en «Pendiente para la biblioteca».

## Pendiente para la biblioteca
Candidatos a `animacion/3d/`: `cenital`, `crearRegla`, `crearTrazo`, `girarTorso`, `arco2D`, `rotuloModelo`, `sello` (no modificado por el jefe).
