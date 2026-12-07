# Plan de animación: POV primer día con el cinturón
Jefe de animación · 7 dic 2026 · 600 fotogramas (20 s, 30 fps, 1080×1920, H.264 veryfast). Planos sin animar; solo assets y prueba.

## Estilo común
- 3D: dōjō de madera (`crearEscenario({escala:0.5})`), alumno `Karateka3D({cinturon:'blanco'})` + `crearObi(color 'blanco')`; sempai `crearSempai()` (negro, escala 1,08). Cinturón liso, un extremo con rayita de tinta.
- 2D (planos 6-10): fondo papel #F4EFE6, línea de tinta #1A1A1A, rojo #C8102E solo en flechas, tachados y números de paso (`diagrama2D` de `src/obi-dia.js`). Sin cifras ni medidas.
- Texto: `overlay.tarjeta`, 84 px (nunca <72), tinta sobre papel, visible en la franja 250-1570 px; una tarjeta cada vez, ≤5 palabras, entrada sin retraso en el plano 1 (`t0 < 0`).
- Un clip por plano: `escenas3d/escena-NN.mp4` + `escena-NN.png` (fotograma central). Escena nueva = copiar `src/prueba-assets.html` y su cabecera de imports.
- Cortes secos entre planos 1-5 (ritmo 1-2 s); transición a 2D en el plano 6 con barrido de papel de 0,3 s (2D puro, sin tocar 3D).

## Planos
| # | Fotogramas (t) | Locución | Cámara | Poses / acción | Texto (px) | Assets |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 0-59 (0-2,0 s) | «Primer día. Nadie te explicó el cinturón.» | `povCamara` (ojos mirando abajo, temblor ~0,4 mm/fotograma) | `lio-cinturon` + oscilar manos ±3° ; obi gag `poner(g 0→1, {t})` | «POV: primer día con cinturón.» 84, y 280 | povCamara, crearLazoGag |
| 2 | 60-119 (2,0-4,0) | «Chaqueta al revés.» | `povCamara` baja 0,1 (torso visto desde arriba) | `atar-cinturon`; `solapaInvertida(k,true)`; tachado rojo 2D 0,4 s sobre el escote (t 2,6-3,0 s) | «Chaqueta al revés.» 84 | solapaInvertida + tachado 2D |
| 3 | 120-164 (4,0-5,5) | «Y te sobra cinturón.» | `povCamara` baja 0,25 hasta ver tatami | `colgando` (obi `poner` 0,66, extremo largo) ; manos se rinden (`brazos` bajan); pisotón: pie sobre la cola en f 150 | «Y te sobra cinturón.» 84 | obi estado `colgando` (biblioteca) |
| 4 | 165-224 (5,5-7,5) | «Llega el sempai. Izquierda sobre derecha.» | plano medio `orbita` dist 7,6 (2 personajes) | sempai entra de x +1,6 a +0,62, `neutra`→`cierra-chaqueta` (mezclar f 0,4-1,0 s); alumno `neutra`, ojos mirando al sempai | «Sempai: el veterano.» 84 + flecha roja corta sobre la mano izquierda (2D, `esc.proyectar(k.punto('manoI'))`) | crearSempai, pose `cierra-chaqueta` |
| 5 | 225-254 (7,5-8,5) | «Y zas.» | frontal, alumno `neutra`, dist 5,2 cara de asombro (`ojos`, `cejas` 1) | obi `nudo` (`poner(0)`); mira abajo (`cabeza.inclina`) | sin tarjeta | obi nudo |
| 6 | 255-314 (8,5-10,5) | «Despacio. Centra bajo el ombligo.» | 2D | `diagrama2D.paso1(ctx,p)` p 0→1; dedo y flecha | «Despacio. Centro bajo el ombligo.» 84 | diagrama2D paso1 |
| 7 | 315-374 (10,5-12,5) | «Cruza atrás, vuelve. Extremos iguales.» | 2D | `paso2(ctx,p)` espalda arriba (cruce), frente abajo (extremos iguales) | «Cruza atrás. Extremos iguales.» 84 | paso2 |
| 8 | 375-449 (12,5-15,0) | «Derecha sobre izquierda, y por debajo.» | 2D | `paso3(ctx,p)`, flecha roja sigue el extremo | «Derecha sobre izquierda.» 84 | paso3 |
| 9 | 450-509 (15,0-17,0) | «Izquierda sobre derecha, por debajo. Tira.» | 2D | `paso4(ctx,p)`, flechas horizontales al final | «Ahora al revés. Y tira.» 84 | paso4 |
| 10 | 510-554 (17,0-18,5) | «Nudo plano. Extremos cortos.» | 2D | `comparativa(ctx,p)`: lazo (izq.) tachado en rojo, nudo plano (dcha.) | «Nudo plano. Extremos cortos.» 84 | comparativa |
| 11 | 555-599 (18,5-20,0) | «Guárdalo para tu primer día.» | 3D frontal dist 5,2 | alumno `mezclar(P['pies-juntos'],P.rei,f)` saludo; obi `nudo`; sempai al fondo asiente (`asentir`) | «Guárdalo para tu primer día.» 84 (2 líneas) | obi nudo, sempai, `rei`, `asentir` |

Nota de ritmo: planos 4+5 llevan 3 s de voz de bloque («Llega el sempai…» 5,5 s, «Y zas.» 7,5 s); si Sonido quita «Y zas.» y «Despacio.», plano 5 queda mudo con SFX y el 6 mantiene la tarjeta «Despacio.».

## Reparto en 2 tramos
- **Tramo A (3D): planos 1-5** (fotogramas 0-254, 255 f ≈ 8,5 s ≈ 6,5 min de render a escala 0,5). Usa `povCamara`, `crearLazoGag`, `solapaInvertida`, `crearSempai`.
- **Tramo B: planos 6-10 en 2D (fotogramas 255-554, render casi instantáneo) + plano 11 en 3D (555-599)**. Usa `diagrama2D` y el sempai.
- Tarjetas y tachados rojos 2D van dentro de cada plano. Lo que falte se dibuja en la escena y se apunta aquí.

## Assets (`src/obi-dia.js`; prueba en `src/prueba-assets.html`, hoja `hoja-jefe.png`)
`povCamara(esc,k,{t,temblor,baja})` · `verCabeza(k,v)` · `crearLazoGag(k).agregarA(esc)` → `.poner(g,{t})` · `crearSempai(esc,{x,z,rumbo})` · `solapaInvertida(k,on)` · `diagrama2D.{fondo,paso1..paso4,comparativa}`. Nada de `animacion/` modificado.
Decisión del nudo: el 3D de planos 1-5 y 11 no necesita nudo atado en el tutorial; el nudo plano va en 2D como pide el storyboard.

## Pendiente / avisos
- Cinturón blanco sobre gi blanco: contraste bajo en el POV (el lazo gag solo se lee por sombra y por la rayita). Propuesta: tablero oscuro tipo `tatami` o aumentar luz lateral; o cinturón amarillo solo en el plano 1 (pide Sensei).
- Cámara POV: «arriba» = delante, cámara ligeramente por delante del pecho (si no el pecho tapa el cinturón). Es un POV estilizado.
- `solapaInvertida` refleja torso y ribete dentro de la figura (no toca la biblioteca); en POV desde arriba la V queda poco visible: por eso el tachado 2D.
- Manos de `lio-cinturon` no tocan el lazo gag: el animador de tramo A debe acercarlas (brazoI/D adelante) o mover el lazo.
- Biblioteca a incorporar luego: los 5 assets anteriores (candidatos a `animacion/3d/`).
