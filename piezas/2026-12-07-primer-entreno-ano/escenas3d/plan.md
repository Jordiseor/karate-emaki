# Plan de animación: POV, el primer entrenamiento del año («calentamos un poco»)
20 s = 600 fotogramas (30 fps), 1080x1920, 10 planos. Jefe: Animador (9 dic). Assets: `src/entreno.js` (prueba: `src/prueba-assets.html`, hoja: `hoja-jefe.png`). Salida: `plano-NN.mp4` + `plano-NN.png` (fotograma central). Todo con poses existentes (0 nuevas).

## Estilo común
- `crearToma({ sensei: bool })` -> `{ esc, k, P, sensei }`: escenario dōjō (madera) escala 0,5; alumno `Karateka3D({cinturon:'naranja'})` (mismo en los 10 planos y en el bucle); sensei genérico con cinturón negro (solo plano 7, cara neutra, sin rasgos de persona real).
- Tiempo GLOBAL `T` = inicio del plano + t local (como en seiza); el contador y las gotas dependen de `T`, así el tramo B continúa lo del A. Sin Math.random/Date.
- Texto: tarjeta `E.tarjeta(ctx, t, 'texto', { y: 1380 })` (84 px, tinta, ≤6 palabras, entre 250 y 1570 px). Una tarjeta cada vez. Sin kanji.
- Rojo #C8102E solo en el contador (cifras #E0263F sobre caja tinta para leerse) y la palabra «POV» de la portada.
- Humor = situación: sensei, contador, sudor. Nada de cuerpos ni karate.
- Render a escala 0,5, de 2 en 2; `--t` antes del clip. Orden: `node animacion/render.mjs <html> --t 1.0 --png x.png`.

## API de `src/entreno.js`
| Función | Uso |
| --- | --- |
| `CAMS.{medio,cerca,entero,tres4,perfil,sensei}` | Cámaras para `esc.orbita(...)` (probadas: medio, cerca, entero con azimut 60) |
| `CARAS.{seguro,aguanta,tiembla,jadea,resignada}` | Para `k.cara({...})`; `mezclarCara(a,b,f)`; `seguro` = planos 1 y 10 (+ `guino` 0..1) |
| `trote(k,P,T,v)` | neutra + rebote y balanceo de brazos (plano 3-4) |
| `sentadilla(k,P,T,periodo)` | `neutra` <-> `en-cuclillas-medio`; periodo 1,2 s (plano 5), 0,8 s (plano 6) |
| `valorContador(T)` / `contador(ctx,T,{x,y,size,tam,girando,alfa})` | Contador mm:ss determinista, 00:00 en T=4,8 y acelera; `tam` 1,4 y `girando:1` en plano 8 (cifras girando, sin sentido) |
| `sudor(ctx,esc,k,T,nivel 0..3,{size,radio})` | Gotas en la sien (anclan a `k.punto('cabeza')`); nivel: 1 plano 3, 2 plano 4-6, 3 plano 8-9 |
| `charco(ctx,x,y,p)` | Charco de sudor de dibujo (plano 8, y≈1500, p 0,8) |
| `nubeTurrones(ctx,x,y,p,{size})` | Nube con 10 turrones sin cifra (plano 2; y≈400 con la cabeza más baja) |
| `titularPortada(ctx)` | Franja papel + «POV» rojo + «CALENTAMOS UN POCO» 3 líneas 140 px (solo para el fotograma de portada, no en el plano) |
| `tarjeta(ctx,t,texto,{y})` | Tarjeta animada |

## Plano a plano (30 fps)
| # | Fotogramas (dur.) | Cámara | Pose / cara / assets | Texto | Tramo |
| --- | --- | --- | --- | --- | --- |
| 1 | 0-84 (84) | `medio` fija, algo de avance; f0 ya con todo (gancho) | `neutra`, cara `seguro`, guiño 0->1 en f66-80 | «POV: calentamos un poco.» f0 | A |
| 2 | 84-144 (60) | `cerca` (empuje suave) | `neutra` + `encoge-hombros` suave; `nubeTurrones` aparece f90-105 sobre la cabeza | «Diez días de turrón.» | A |
| 3 | 144-204 (60) | `entero` | `trote` v 0->1; contador entra a 00:00 en f144; 1 gota | «Junbi undō = calentamiento.» (3 líneas si no cabe) | A |
| 4 | 204-258 (54) | `tres4` (azimut 40->55) | `trote`, cara `aguanta`; 2 gotas; contador | «Primero, trotecito.» | A |
| 5 | 258-318 (60) | `perfil` | `sentadilla` periodo 1,2; contador; 2 gotas | «Sentadillas.» | A |
| 6 | 318-372 (54) | `perfil` + inserto cara frontal (2.º render o recuadro) | `sentadilla` periodo 0,8; cara `tiembla` | «Y unas más.» | B |
| 7 | 372-444 (72) | `sensei` (alumno de espaldas en primer plano, sensei al fondo, `colocar` ver nota) | alumno `encoge-hombros`; sensei `neutra` (brazos cruzados no existe: usar `pies-juntos` si molesta), cara `{sonrisa:0.15}` | «Un poquito más.» | B |
| 8 | 444-510 (66) | `entero` azimut 60 | `manos-rodillas`, cara `jadea`; contador `tam 1.4, girando 1`; `charco`; 3 gotas | «El contador no para.» | B |
| 9 | 510-558 (48) | `medio` | `neutra`, cara `resignada`, guiño cansado; 3 gotas; sin contador | «Feliz año nuevo.» | B |
| 10 | 558-600 (42) | `medio` idéntica al plano 1 (f0) | `neutra`, `seguro`, sin gotas ni contador; empalma en bucle con f0 | «Calentamos un poco.» | B |

Suma: 84+60+60+54+60+54+72+66+48+42 = 600.

## Reparto de tramos
- **A** (planos 1-5, f0-318, 10,6 s): gancho, turrones, trote y primera sentadilla. Crea el contador y las gotas.
- **B** (planos 6-10, f318-600, 9,4 s): sentadilla acelerada, sensei, jadeo, final y bucle. Usa `T` global para que el contador continúe (en 6 ya va por ~00:50).
- Continuidad: A termina en sentadilla de perfil y B arranca igual (misma cámara `perfil`); el plano 10 en f0 debe ser píxel a píxel el del plano 1 en f0 (misma cámara, cara `seguro`, pose neutra, `guino 0`).

## Portada
Fotograma 0 del plano 1 renderizado con `E.titularPortada(ctx)` en lugar de tarjeta (sin contador ni sensei). Probado en `hoja-jefe.png` (cuarto fotograma): cara + 3 palabras, 140 px.

## Riesgos / observaciones
- `neutra` con cámara `medio` deja la cabeza a ~y 1000-1100 px: la franja de portada (y 270-830) no la tapa. No subir la cámara.
- `manos-rodillas` de frente se lee poco (tronco 30° hacia cámara): usar azimut 60 (probado).
- Gotas: tamaño 72 px sobre cabeza de ~180 px; se ven bien en `entero` y `medio`.
- Plano 7: el sensei se coloca en `colocar(0,-2.4,180)` (mira a +Z) y el alumno `colocar(0,0.6,180)` con la cámara `sensei` desde azimut 180; sin probar en vídeo, verificar con `--t` y ajustar `x/z`. El sensei debe salir visible (si queda tapado, subir `centro[1]` o mover x a 0,5).
- Plano 6: inserto de cara no probado; alternativa simple: cámara `medio` frontal con sentadilla por detrás de la tarjeta.
- El rojo del contador es #E0263F sobre caja tinta (como `ciencia2d.cronometro`); si Jorge exige #C8102E exacto, cambiar `fillStyle` en `contador`.

## Pendiente para la biblioteca
Candidatos: `contador`, `sudor`, `charco`, `nubeTurrones`, `trote`, `sentadilla` de `entreno.js` (no modificado nada en `animacion/`).
