# Plan de escenas 3D: age-uke (30 s, 11 planos)

Fuente: `src/plano-NN.html` + `src/comun.js` (helpers comunes; los tramos lo importan y NO lo editan: lo que les falte, lo definen en su plano y lo apuntan abajo en «Faltas»).
Salida por plano: `plano-NN.mp4` (1080x1920, 30 fps) + `plano-NN.png` (fotograma central). Render `escala: 0.5`. Un solo reencuadre de cámara por plano como máximo. Plano de referencia: `src/plano-01.html`.
Render: `node animacion/render.mjs piezas/2026-12-01-age-uke/escenas3d/src/plano-NN.html --out piezas/2026-12-01-age-uke/escenas3d/plano-NN.mp4 --png piezas/2026-12-01-age-uke/escenas3d/plano-NN.png` (1,5 s/fotograma: en segundo plano con `&`, el límite de la herramienta es 2 min). Prueba antes: `--t 1.2 --png <ruta>`. Hoja: `animacion/lib/hoja.sh plano-NN.mp4 hoja-plano-NN.png 6`.
Cuidado: el directorio temporal (scratchpad) puede compartirse con otros agentes; usa nombres de fichero propios (p.ej. `age-A-...png`).

## Reparto
- Jefe: plano 1 (hecho, 2,5 s).
- **Tramo A: planos 2–6** (2,5 + 3,0 + 3,0 + 3,0 + 2,5 = 14,0 s).
- **Tramo B: planos 7–11** (2,5 + 3,0 + 2,5 + 2,5 + 3,0 = 13,5 s).

## Tiempos (duración = `window.DURACION`, exacta del storyboard)
| Plano | Tiempo | Dur. | Cámara | Poses / contenido |
| --- | --- | --- | --- | --- |
| 1 | 0,0–2,5 | 2,5 | `CAM.cenital` fija (hecho) | defensor `neutra` rumbo 0; flecha roja grande + muro 2D; retrocede un paso (ancla) |
| 2 | 2,5–5,0 | 2,5 | `cenital` → `CAM.cenitalBaja` (reencuadre único) | como plano 1 a cámara lenta; flecha se aplasta; segundo paso atrás; marca roja «PARAR» sobre la flecha |
| 3 | 5,0–8,0 | 3,0 | `cenital` | `neutra` → `age-uke-contacto`, sin retroceder; flecha roja llega, antebrazo (línea 2D inclinada sobre el 3D) la toca y `curva2D` la desvía; `etiquetaModelo` |
| 4 | 8,0–11,0 | 3,0 | 2D sobre papel (sin 3D visible; fondo `PAPEL`) | `parDeVectores`: grande «parar», pequeña «desviar» que pulsa; `etiquetaModelo` |
| 5 | 11,0–14,0 | 3,0 | `cenital` | `age-uke-contacto`; `marcasDistancia` con `activa:'lejos'`; contacto pronto, flecha lateral muy pequeña, el puño pasa de largo de la cara |
| 6 | 14,0–16,5 | 2,5 | `cenital` (mismo montaje que 5) | `activa:'medio'`; flecha lateral algo mayor; el puño sigue recto tras el toque |
| 7 | 16,5–19,0 | 2,5 | `cenital` | `activa:'tarde'`, pegado al rostro; flecha lateral = longitud de la grande (superpuestas, como en el plano 4); `fondoRojoTenue` tras la tarjeta |
| 8 | 19,0–22,0 | 3,0 | `CAM.medio` lateral (rumbo 90, azimut 0) | `age-uke-prep` → `age-uke-final` (mezcla) con paso (`ancla`, tai sabaki); estela roja corta del antebrazo; crédito «Guía de dōjō (The Martial Way)» ≥ 48 px solo en este plano |
| 9 | 22,0–24,5 | 2,5 | `cenital` | repetición rápida del plano 3 con defensor completo; flecha lateral pequeña + «parar» grande fantasmal (`alfaG` 0,3); `etiquetaModelo` visible en el último segundo (0,8 s fundido) |
| 10 | 24,5–27,0 | 2,5 | `CAM.partida` / `medio`, separados ≈ 1 m, cámara lenta | defensor `kamae` + atacante (`crearAtacante`, blanco) en `kamae`/`gyaku-zuki-kiai` sin llegar a tocarse; `cartelAviso` ≥ 2,5 s |
| 11 | 27,0–30,0 | 3,0 | `CAM.lateral` | defensor de perfil en `age-uke-final`, flecha pequeña a su lado, pregunta sobre el tatami, 2 s legibles |
Total: 2,5 + 14,0 + 13,5 = 30,0 s.

## Convenciones (obligatorias para que unan)
- **Personaje:** `iniciar({ rumbo })` crea el defensor con cinturón `negro` (`CINT_DEF`), dōjō de madera, luz de biblioteca. Atacante: `crearAtacante(esc, x, z, rumbo)` con cinturón `blanco`. Cenital: rumbo 0 (mira abajo en pantalla, hacia el atacante, que llega desde abajo); perfil: rumbo 90.
- **Pie anclado:** SIEMPRE `poner(k, pose, ax, az)`; las poses age-uke usan piernas de zenkutsu (hidari zenkutsu, bloquea el brazo izquierdo) y no deslizan al mezclar. Mezclas: `mz(P)('age-uke-prep','age-uke-final', f)`. `neutra` es `P.neutra`.
- **Cenital:** `CAM.cenital` (elevación 86, distancia 10,5). Arriba de pantalla = −z; el defensor retrocede hacia −z. Plano de proyección: `proy(esc, k, x, 0, z)` convierte mundo→píxel para colocar flecha, muro y marcas. La niebla ya está ampliada en `iniciar()`.
- **Texto:** SOLO `tarjeta` / `pequeno` / `cartelAviso` / `overlay`. Zona segura 250 px arriba, 350 abajo; títulos ≥ 72, resto ≥ 48. Tarjeta visible desde t = 0 (`t0: -1`). Textos del storyboard, literales, ≤ 6 palabras. Tinta sobre papel; rojo solo en flechas, trayectoria del puño y dato clave. Cuidado: la tarjeta (y ≈ 290–500) no debe tapar al defensor: coloca el defensor en y ≥ 600.
- **Etiqueta «modelo simplificado»:** `etiquetaModelo(ctx)` planos 3 a 9 (en el 9 solo el último segundo, fundido por `alfa`).
- **Sin cifras ni ángulos:** nada de cm, kg, m/s, N, grados, 0,25/0,5/1, «45°». Flechas y trayectoria esquemáticas, sin escala. «Lejos / medio / tarde» son solo rótulos.
- **Desvío:** se presenta como principio de enseñanza / «una forma de verlo»; sin llamar principiante a nadie; sin atribuirlo a Nakayama ni a la JKA. En Shotokan también se enseña bloquear con firmeza (kime): no burlarse.
- **Seguridad:** el aviso obligatorio va en el **plano 10** (≥ 2,5 s legible). Sin impacto real entre karatekas: el contacto solo se ve en el esquema cenital.
- **Cortes:** 1→2 y 2→3 comparten cámara cenital; 8 acaba en `age-uke-final`, 11 empieza igual (pose coherente).
- Poses disponibles (confirmadas): `age-uke-prep`, `age-uke-contacto`, `age-uke-final`, `neutra`, `kamae`, `gyaku-zuki-kiai`. No crear poses nuevas.

## Reparto de rutas
- Tramo A escribe `src/plano-02..06.html` y `plano-0N.mp4/png`. Tramo B escribe `src/plano-07..11.html` y `plano-0N.mp4/png`. Nada fuera de `escenas3d/`.

## Faltas de biblioteca / avisos
- Helpers en `comun.js`: `curva2D`, `flecha2D`, `muro2D`, `parDeVectores`, `marcasDistancia`, `etiquetaModelo`, `cartelAviso`, `fondoRojoTenue`, `proy`, `crearAtacante`, `CAM.cenital/cenitalBaja`.
- Si hace falta un helper nuevo, defínelo en el propio plano y apúntalo aquí:
  - (tramo A) Sin helpers nuevos en comun.js. Locales: plano 2 usa cenitalBaja con centro z=-0.8 (el defensor no sube a la tarjeta) y overlay.texto para «PARAR»; planos 5-6 dibujan inline el antebrazo 2D y la flecha lateral. Pendiente menor: en el último segundo del plano 2 «PARAR» roza el muro 2D.
  - (tramo B) Ningún helper nuevo en comun.js. Definido en el propio plano: estela roja de la muñeca (plano 8: muestrea `k.punto('manoI')` en los 0,3 s previos); flechas superpuestas grande+lateral de igual longitud (plano 7); «parar» fantasma + curva (plano 9). Plano 10: atacante a ±0,6 m, `kamae`→`gyaku-zuki-kiai` mezclado solo hasta 0,45 (no se tocan), cámara `partida` con centro y 1,2. Plano 11: pregunta en una línea a y 1440 (sobre el tatami). Plano 8: cámara `medio` con centro y 1,42 y distancia 5,0 para que la tarjeta no tape la cabeza; crédito vía `pequeno` abajo. Aviso: renders en paralelo (>2) hacen caer Chrome; lanzarlos de 1 en 1.
