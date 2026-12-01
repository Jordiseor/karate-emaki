# Plan de escenas 3D: podio-olimpico (35 s, 9 planos)

Jefe de animación: plano 1 entregado (`plano-01.mp4` 4,0 s + `.png` + `plano-01-hoja.png`; fuente `src/plano-01.html`). Assets propios en `src/podio.js`.

## Reparto
- **Tramo A: planos 2–5** (4,0–19,0 s). **Tramo B: planos 6–9** (19,0–35,0 s). Un clip por plano: `plano-NN.mp4` + `plano-NN.png` (central) aquí; las sub-escenas a/b del storyboard van dentro del mismo clip (corte seco o cruce de 0,15 s).

## Convenciones comunes
- Render `escala: 0.5`, 1080×1920, 30 fps. Un solo reencuadre de cámara por plano como máximo. Zona segura: 250 px arriba, 350 abajo (tarjetas con `overlay.tarjeta`, ≥72 px, una a la vez, y ≈290 para 2 líneas).
- Cabecera de cada HTML: `<script src="../../../../animacion/marca.js">` y módulo `import * as C from './podio.js'` (reexporta `U, mezclar, espejo, ponerPose, overlay, THREE, crearEscenario, cargarPoses, Karateka3D`). Copia `src/plano-01.html` como plantilla.
- Escenario del plano 1: `crearEscenario({escala:0.5, suelo:'madera', fondo:'degradado'})` + `esc.escena.fog.near=16, far=60` (sin esto la niebla lava la imagen). Tatami: `suelo:'tatami'`.
- Personas reales (Sánchez, Quintero, Shimizu, Kiyuna) = `C.silueta()` (tinta, sin rostro; mismo molde). Rival/otros: igual. Nada de escudos, aros ni logos.
- Cinturón negro, siluetas siempre `C.silueta()`; para 3D con gi normal no hay caso en esta pieza.
- Rojo `#C8102E` solo en: medalla de oro, cifra ganadora 28,06, número «1» del podio, tachones, trazo bajo «?».

## Assets (`src/podio.js`)
| Función | Uso |
| --- | --- |
| `crearPodio()` | 3 escalones 3D (`C.ALT` 0,60/0,42/0,26 m; 1.º centro, 2.º x −1,1, 3.º x +1,1); números en la cara frontal. `esc.escena.add(podio.raiz)` |
| `C.sobre(k, pose, n, {rumbo, dz, y})` | Pone la silueta en lo alto del escalón n (la altura se suma tras `ponerPose`) |
| `C.silueta()` | Karateka tinta sin rostro |
| `crearFachada()` | Silueta de pagoda genérica 3D (≈9 m ancho, 7,8 m alto, tinta cálida). `.colocar(x,y,z)`. Prueba de render pendiente en el plano 2 |
| `bandera(ctx,'esp'/'jpn',x,y,w,{t,onda,asta,alfa})` | Bandera 2D ondeando; esp = bandas rojo-amarillo-rojo sin escudo; jpn = disco rojo |
| `medalla(ctx,'oro'/'plata',x,y,r,{giro,alfa,cinta})` | Oro = rojo de marca; plata = #8A847A. `giro` en vueltas |
| `destello(ctx,x,y,r,t,{alfa})` | Rayos cálidos (van sobre el 3D, usar alfa ≤ 0,4) |
| `marcador(ctx, cols, p, {...})` | `cols=[{valor:28.06,color:'rojo',bandera:'esp'},{valor:27.88,color:'tinta',bandera:'jpn'}]`, `p` = contador 0→1 (`U.easeOut`, 1,2 s). Plano 6: 28,72 / 27,66 (sin banderas o con `bandera:'jpn'/'esp'`) |
| `fichas(ctx,t,{t0,enc})` | 8 fichas (2 kata arriba-izq. rojas al encender, 6 kumite), entran con `easeBack`; `enc` 0..8 = cuántas encendidas |
| `calendario(ctx,{lineas,tacha})` | Tarjeta-calendario con tachón rojo (`tacha` 0..1) |
| `confeti(ctx,t,{t0})`, `interrogacion(ctx,x,y,tam,p)` | Planos 7 y 9 |

## Cámaras y tiempos (propuesta)
- 1 (hecho): frontal `orbita` centro [0,1.5,0], dist 9,6→8,57 (empuje 1,12), fov 26, elev 3. Mezcla neutra→brazos-arriba 0–0,6 s.
- 2: a) `mirar` baja a la fachada (cielo cálido: fondo degradado, fachada en z −4) + cartel 2D; b) tatami cuadrado con `orbita` centro [0,0.5,0] dist 9 y empuje suave.
- 3: 2D sobre fondo papel (`fondoPapel`) o escenario difuminado; `fichas` con `enc` 0→8 en 9,3–11,0 s; letra pequeña ≥48 px.
- 4: tatami, `orbita` azimut 45, fov 26; siluetas a x ±1,6; alterna `gyaku-zuki-kiai` (mezcla desde `zenkutsu-dachi`).
- 5: 2D puro sobre papel; marcador + banderas; 1 s sin nada tras la cifra.
- 6: dos siluetas en `yoi` frente a frente (rumbo ±90); `rei` con `mezclar(pies-juntos, rei, f)`; medalla de plata.
- 7: podio completo, azimut 0→20, `confeti` desde 24,0 s; escalón 3 vacío.
- 8: mismo podio, luz bajando (`esc.luces.*.intensity` × factor) 27→31 s, `calendario` a/b.
- 9: silueta `yoi` sobre tatami, podio a oscuras detrás; `interrogacion`; `yoi`→`rei` al final.

## Avisos
- La silueta (`k.silueta`) deja un parche claro en una pierna en el lado de cámara: si molesta, mover un poco la luz o ignorarlo (se ve poco).
- Los números 2 y 3 del podio quedan fuera de plano en encuadres cerrados; no afecta.
- Si alguien necesita algo de la biblioteca que no esté, dibujarlo en el plano y apuntarlo aquí abajo.

## Faltas de biblioteca (a rellenar por los tramos)
