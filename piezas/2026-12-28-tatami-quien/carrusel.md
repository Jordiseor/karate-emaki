# Carrusel: ¿Quién es quién alrededor del tatami?

Carrusel de Instagram 4:5 (1080×1350), 6 diapositivas. Publicación prevista: lun 25 ene 2027, 18:00.
Ficheros en `carrusel/`; `hoja.png` es la hoja de contactos.

## Orden y textos

| # | Fichero | Texto en pantalla |
| --- | --- | --- |
| 1 | `diap-01.png` | «¿Quién decide el punto?» · «Más gente de la que crees» |
| 2 | `diap-02.png` | «Rojo o azul: sorteo» · «AO (azul)» · «AKA (rojo)» · «Sin cinturón de grado» |
| 3 | `diap-03.png` | «El árbitro dirige» · «Para el combate y da el punto» · «shushin (árbitro)» |
| 4 | `diap-04.mp4` (imagen fija: `diap-04.png`) | «Dos jueces hacen punto» · «2» · «PUNTO» · «4 fukushin (jueces)» · «Sistema WKF de cuatro jueces» |
| 5 | `diap-05.png` | «El kansa vigila las reglas» · «kansa (supervisor)» · «silbato» · «La mesa: puntos y tiempo» |
| 6 | `diap-06.png` | «¿Punto sin marcar? Pide vídeo» · «No en todas las competiciones» · «Guárdalo. ¿Quién te faltaba?» |

Vídeo de la 4: H.264, 30 fps, 4 s, AAC, con `animacion/musica/ambiente.wav` (obra propia del estudio) a volumen bajo. Se entiende sin sonido.

## Ajuste de montaje

El salmón del tatami (aprox. RGB 249,161,112) se ha pasado a rojo (224,86,70) por tono, con el mismo filtro en las 6 diapositivas y en todos los fotogramas del vídeo. Sin re-render; `escenas/` queda intacta, así que un nuevo render necesitaría repetir el ajuste.

## Avisos

- Antes de programar: revisar el boletín WKF 2027 (CRC Bulletin DEC 03 2026). El contenido sale del reglamento 2026.01.
- El contador «n/6» mide 34 px, por debajo de los 48 px. El resto de textos cumple el mínimo. Corregirlo pide re-render.
- Diapositiva 3: la imagen dice «da el punto» y el storyboard «puntúa». No se ha cambiado.
- Diapositiva 4: las banderas levantadas se ven como rectángulos rojos planos, sin mástil visible.
- Mesa: se ven cuatro personas en la 1 y la 5, y en la 6 aparece además el juez de vídeo con pantalla. Comprobar que es lo que se quiere.
- Sin verificar en el dosier: lado de AKA respecto al árbitro, mesa enfrente del árbitro y posición de las banderas.
