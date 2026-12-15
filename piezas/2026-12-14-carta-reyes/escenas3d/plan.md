# Plan de animación: Carta a los Reyes de un karateka
20 s = 600 fotogramas (30 fps), 1080x1920, 8 planos. Jefe: Animador (15 dic). Assets: `src/carta.js` (prueba `src/prueba-assets.html`, hoja `hoja-jefe.png`). Salida: `escenas3d/plano-NN.mp4` + `plano-NN.png` (fotograma central). Escenas en `src/escena-NN.html` (importan `./carta.js`).

## Estilo común
- `const {ctx,esc,P,k} = C.iniciar()`: dōjō de madera, karateka cinturón AZUL (`C.CINTURON`, el mismo en todo el reel), de frente (rumbo 0), poses cargadas: osu-puno-pecho, encoge-hombros, brazos-arriba, recibir, atar-cinturon, asentir, sensei-indica, tropiezo-atras, pasar-objeto, rei, tapar-boca, mano-hara (+ yoi, neutra, pies-juntos por defecto). Render escala 0,5, de 2 en 2; fotograma `--t` antes del clip.
- Texto: `C.tarjeta(ctx,t,[líneas],{y})` (84 px, tinta con halo; por defecto y=290), cartel pequeño ≥48 px, todo entre 250 y 1570 px. Tinta #1A1A1A, papel #F4EFE6. Rojo #C8102E solo en sello, «NO» y corazón. Regalos: cajas ocre con lazo verde, calcetines verde/crema, bufanda azul petróleo/crema, libro azul marino (nunca rojo).
- Sin Math.random/Date. `overlay.tarjeta` ya anima la entrada del texto (rebote pequeño: usar `easeBack` en el 2D propio si se quiere más).
- Nada de golpear el makiwara (solo objeto quieto). Sensei = `C.crearSensei(esc)` (Karateka3D cinturón negro, de perfil, rumbo -60), sin retrato real.

## API de `src/carta.js` (import * as C from './carta.js')
| Función | Uso |
| --- | --- |
| `C.iniciar()` / `C.CAM` / `C.camara(esc,a,b,f)` | Montaje; cámaras `medio`, `cuerpo`, `cerca`, `tres4` |
| `C.crearCaja({color,lazo})` → `.poner({x,y,z,rotY,abre 0..1,escala})` | Caja con lazo; la tapa se abre hacia atrás. Todos los objetos: `esc.escena.add(o.raiz)` |
| `C.crearCalcetines()` → `.poner({x,y,z,rotY,rotZ,escala=1.5})` | Par de calcetines de rayas |
| `C.crearBufanda()` → `.poner(largo 0..1,{desde:[x,y,z],k})` | El extremo delantero sale de `desde` (la caja) en arco y se enrolla a la cara; el trasero queda fijo. largo 1 = hasta la nariz con los ojos a la vista |
| `C.crearLibro({titulo})` → `.poner({x,y,z,rotX,rotY,escala})` | «FÍSICA II» con parábola. `rotX 80` = de pie mirando a cámara; tumbado rotX 0 |
| `C.crearGi()` → `.poner({x,y,z,rotY,escala})` | Karategi blanco en peana; gira con `rotY` |
| `C.crearLavadora()` → `.poner(...)`, `.cara(p 0..1, mirada -1..1)` | Lavadora con ojos «lo sé» (p ≈ 0,55 = párpado caído) |
| `C.crearMakiwara()` → `.poner({x,y,z,rotY})` | Poste con almohadilla de paja (solo se muestra) |
| `C.crearSensei(esc)`, `C.asentir(P,t,T)` | Sensei de pie; pose que asiente lento (determinista) |
| `C.crearObiGastado(k,esc)` → `.poner(p,{sube,rotY})` | Obi azul apagado (usa `obi3d.js`): p 1 = suelto … 0 = anudado; `sube` = m que flota. Oculta el cinturón normal de `k`; `o.obi.ocultar()` lo devuelve |
| 2D `C.carta(ctx,{abre,foco,escribe:[..],sellos:[..],tachas:[..],caida,lineas})` | Pergamino emaki con la lista (4 líneas: saludo + 3 deseos), `abre` 0 = enrollado, `foco` desplaza el texto, `escribe[i]` 0..1 máquina de escribir |
| 2D `C.sello(ctx,x,y,r,p)` · `C.tacha(ctx,x,y,p)` · `C.selloCorazon(ctx,x,y,r,p)` | Sello rojo con onda de golpe, «NO» torcido, corazón |
| 2D `C.cartel` · `C.bocadillo` · `C.tarjeta` · `C.tarjetaCierre(ctx,[..],{p})` · `C.rotuloObi(ctx,{p})` | Etiqueta, bocadillo, texto, tarjeta de cierre, «Obi / el cinturón» |
Posiciones del sello en el pergamino: x = 920, y = 262+84+(i-foco)*100 (con foco 0: línea 1 en 446, línea 2 en 546, línea 3 en 646; con foco 1 la línea 1 sube a 346).

## Cámaras probadas
- `medio` (centro [0.25,1.55,0], dist 6): pergamino arriba (y 262-642) y karateka de cintura para arriba bajo él; la cabeza empieza en y≈780. Cartel «poste de golpeo» cabe a y=715. Makiwara a x=0.62.
- `cuerpo` (centro [0,1.15,0], dist 7.4): cuerpo entero, cabeza a y≈560, tarjeta a y=290 libre. Cajas en z 0.7-0.8 tapan las piernas (subir `y` si hace falta).
- `cerca` (centro [0,1.5,0], dist 3.8): cabeza y hombros; para la bufanda (probada).
- `tres4`: sin probar.

## Plano a plano (30 fps)
| # | Fotogramas (dur.) | Cámara | Poses / assets | Texto | Tramo |
| --- | --- | --- | --- | --- | --- |
| 1 | 0-90 (90) | `medio`, leve avance; f0 ya con todo (pergamino abriéndose, karateka mirando) | `osu-puno-pecho`, cara cejas 0,8 ojos 1 sonrisa 0,6; `carta` escribe línea 1, `sello` en la línea 1 hacia f45 (golpe seco); makiwara quieto entra con rebote f50 | «Solo pido un makiwara» (tarjeta y≈1420) + `cartel` «makiwara = poste de golpeo» | A |
| 2 | 90-150 (60) | `cuerpo` | Caja cae delante (easeOut); f105-120 pausa; abre; `calcetines` suben; `encoge-hombros`, cara de esperanza a resignación; `tacha` NO sobre el sello (pergamino reducido arriba o solo la tacha) | «Calcetines.» | A |
| 3 | 150-225 (75) | `medio`/`cuerpo` | `carta` foco 1, sello línea 2; `crearGi` girando 360°; karateka `brazos-arriba` o `mano-hara`; lavadora al fondo con `cara(0.55)` | «Un gi que no encoja» | A |
| 4 | 225-300 (75) | `cuerpo` a `cerca` en f240-255 | Caja nueva a la derecha; `bufanda.poner(largo)` 0 a 1 con easeOut (f235-275); ojos a cámara; parpadeo | «Una bufanda.» | A |
| 5 | 300-375 (75) | `tres4` o `cuerpo` | `carta` foco 2, sello línea 3; sensei de perfil, `asentir` lento; `bocadillo` «ya está» f330+ | «Un sensei que diga “ya está”» | B |
| 6 | 375-450 (75) | `cuerpo` | Caja pesada (color más oscuro) cae: karateka `tropiezo-atras` a media pose y vuelve; el libro sale (rotX 80, y 0,75) | «Otro libro de Física.» | B |
| 7 | 450-525 (75) | `cuerpo` | `carta` en blanco; caja vacía; `obiGastado.poner(p)` p 1 a 0 con `sube` 0,5 a 0; `atar-cinturon`; bajar música | `rotuloObi` «Obi / el cinturón» | B |
| 8 | 525-600 (75) | `medio` | Karateka `neutra` con ojos cerrados (parpadeo 1, sonrisa 0,8), abrazo al cinturón; `carta` enrollándose (`abre` 1 a 0); `selloCorazon` f550; `tarjetaCierre` quieta ≥45 f | «Mándaselo al que regala calcetines» | B |
Suma: 90+60+75+75+75+75+75+75 = 600.

## Reparto de tramos
- **A** (planos 1-4, f0-300): gancho, calcetines, gi, bufanda. Más objetos 3D.
- **B** (planos 5-8, f300-600): sensei, libro, obi, cierre. Más 2D.
Continuidad: mismo cinturón azul y luz; el pergamino baja entre planos (A termina con foco 1; B empieza con foco 2).

## Riesgos / observaciones
- Hoja `hoja-jefe.png` (8 fotogramas): assets legibles; pergamino ya no tapa la cabeza; bufanda con ojos visibles; libro legible.
- Bufanda: en la salida (largo < 0,4) la tira cruza el aire en arco y se ve plana; si hace falta tapar la nariz, bajar el 0.34 de `c.y - 0.34` en `carta.js`.
- `tropiezo-atras`: no comprobado visualmente (en la hoja sale erguido); probar en el plano 6 con `k.inclinar(-10)`.
- Hilos del obi: grupo `hilos` creado pero no añadido a la escena; el desgaste va por color apagado.
- La tarjeta «Solo pido un makiwara» a y=1380 cae sobre el torso: llevarla a 1420-1450.
- Sensei = mismo molde que el karateka con cinturón negro; si hace falta silueta, `s.silueta('#1A1A1A')`.
- Candidatos a biblioteca: `crearCaja`, `crearBufanda`, `crearLibro`, `carta`, `sello`, `tacha`.
