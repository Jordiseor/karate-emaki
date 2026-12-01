# Plan de escenas 3D: funakoshi-maestro (25 s, 8 planos)

Render 3D a `escala: 0.5`, 1080×1920, 30 fps; como mucho un reencuadre por plano. Fuente en `src/`, ayudas comunes en `src/maestro.js` (importar con `import * as M from './maestro.js'`; `M.iniciar()` da `{ ctx, esc, P }` con fondo papel liso).
Funakoshi SIEMPRE silueta sin rostro. Tarjetas con `M.overlay.tarjeta` (zona segura 250 arriba / 350 abajo). Probar un fotograma (`--t`) antes del clip y hoja con `animacion/lib/hoja.sh`.

## Reparto
- Jefe: plano 1 (entregado, 3,0 s) + biblioteca `src/maestro.js`.
- Tramo A (planos 2–4): 2 (4 s, 3,0–7,0), 3 (3,5 s), 4 (4 s). Ejemplos: `prueba-aulas.html`, `prueba-noche.html`, `prueba-mapa.html`.
- Tramo B (planos 5–8): 5 (3 s), 6 (3,5 s), 7 (2 s), 8 (2 s). Ejemplos: `prueba-expo.html`; transformación en `plano-01.html`.

## Convenciones comunes
- Papel #F4EFE6, tinta #1A1A1A, rojo #C8102E solo en: «1922», pizarra → karategi (`pizarra.tinte`, `M.destello`), cinturón de la silueta karategi y «¿?» de la pizarra del plano 8.
- Silueta karategi = `crearSiluetaKarategi(esc)` (tinta, cinturón ROJO: un cinturón negro no se ve en silueta negra). Maestro = `crearSiluetaPizarra` / `crearMaestro({silueta})`.
- Pizarra: `crearPizarra` (`.linea({texto,color,size,x,y})`, `.escribir(prog)`, `.pop(p)`, `.tinte(f)`). Tiza blanca = PAPEL; tiza roja = `color: M.ROJO`.
- Transformación (planos 1 y 7): `M.transformar(A, B, p)` con p 0→1 en 0,7 s + `M.destello` (golpe suave del Sonido en p = 0). Plano 1: A karategi → B pizarra; plano 7: A = pizarra-maestro → B = karategi (pasa los argumentos al revés) y la pizarra se queda (`pizarra.pop(1)`, con tiza escrita).
- Cámara base de silueta: `esc.orbita({ centro:[-0.1,0.95,0], distancia:7.2, azimut:18, elevacion:3, fov:26 })`, figura en x = -0,3 (la pizarra va a x+0,3, 0,62 m delante del maestro).

## Bucle 8 → 1
Fotograma 0 del plano 1: `crearSiluetaKarategi().colocar(-0.3, 0, 40)`, `P.kamae`, cámara base, tarjeta «¿Gran luchador? No.» ya visible, sin pizarra. El plano 8 debe acabar así: en los últimos 0,5 s la pizarra hace `pop(1→0)`, los brazos cruzados pasan a `P.kamae` con `mezclar`, rumbo 40 y la cámara llega a la base (único reencuadre). Fondo papel idéntico. Texto del plano 8 se retira antes del final.

## Planos
| Plano | Escena | Cámara | Notas |
| --- | --- | --- | --- |
| 1 (0–3) | Silueta kamae; a 1,5 s se desinfla y sale el maestro con pizarra y tiza | base fija | Hecho: `plano-01.mp4/png`, `hoja-plano-01.png` |
| 2 (3–7) | `crearSiluetaPizarra` + `crearAlumnosSentados` (3, `manos:[t0,t1,t2]`); corte a 5 s a cierre sobre la tiza (`pizarra.puntaTiza`) | orbita azimut 20, dist. 8, elev. 14, fov 30; reencuadre: cierre a 5 s | «Maestro de escuela» |
| 3 (7–10,5) | `crearNoche`: casa + farol, silueta clara `#8F9BB8` golpeando despacio (`mezclar(P.yoi,P['gyaku-zuki-kiai'],f)`), farol `encender(1→0)` hacia 2,5 s | orbita centro [0,1.6,-0.6], dist. 15, azimut 15, elev. 6, fov 34 | Letra pequeña «según él contó» ≥ 48 px |
| 4 (10,5–14,5) | Rollo (`crearRollo`) abierto con una viñeta: 3D maestro silueta + maleta (`enMano`, pose `neutra`) y encima `crearMapa().dibujar(c,{islas,ruta,pergamino,anio})`; «1922» a ~2,2 s | viñeta: centro [0.49,0.9,0], dist. 10, fov 26, maestro x 0,2 rumbo 90 | Mapa solo tinta transparente; el 3D lleva fondo papel |
| 5 (14,5–17,5) | `crearCartelExposicion` + `crearPublico` (radio 3,6, `modo:'aplaudir'`) + silueta karategi en kata (`zenkutsu-dachi`) | orbita centro [0,1.4,-1.5], dist. 14, elev. 10, fov 34 | Cartel en z -4; sin ministerio ni «primero» |
| 6 (17,5–21) | Público `rodear(p)` (3,6 → 1,7), el `lider` ofrece la mano (`ofrecer`), maleta `soltar(k,p,[x,z])` al suelo | misma que 5, un acercamiento | Sin rostros ni Kanō |
| 7 (21–23) | Transformación inversa + pizarra detrás | base | Destello rojo |
| 8 (23–25) | Karategi frontal brazos cruzados (pose propia a definir con `{...P.neutra, brazoI/D}`), pizarra a la derecha con «¿?» tiza roja; cierre del bucle | base → plano 1 | Tarjeta «¿Casualidad?» |

## Faltas de biblioteca (para incorporar a `animacion/3d/`)
Todo lo de `src/maestro.js`: `crearPizarra`, `crearSiluetaKarategi/Pizarra`, `transformar`, `destello`, `crearAlumnosSentados`, `crearFarol`, `crearNoche`, `crearMaleta`, `crearCartelExposicion`, `crearPublico`, `crearMapa`, `fondoPapel`.
