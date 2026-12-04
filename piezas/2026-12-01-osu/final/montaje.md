# Montaje: osu (4 dic 2026)
- Vídeo: plano-01..10 de `escenas3d/` en corte seco, 1080x1920, 30 fps, 750 fotogramas = 25,0 s, H.264 CRF 18 -preset veryfast yuv420p, faststart. Textos ya en los planos; no se queman subtítulos. Plano 3 re-renderizado (4 dic) con `node animacion/render.mjs` desde `src/plano-03.html` (DURACION 2,5): ahora 75 fotogramas, sin alargar con fotograma repetido.
- Voz: Kokoro em_santa (sid 53), sherpa-onnx, velocidad 1,3 en todas las frases. Inicios del storyboard (0,0/3,1/5,1/7,6/10,1/12,6/15,6/18,6/21,1/23,2 s), desfase máx. 0,12 s; la voz acaba en 24,44 s. Wavs en `voz/f01-f10.wav`; `final/locucion.txt` (3.ª columna = grafía para la voz).
- Audio propio sintetizado con numpy (`voz/sfx.py` -> `voz/fondo.wav`, sin derechos): cama suave + pulso con fundido final, ticks en cada cambio de plano, chasquido breve 7,55 s y «fiu» 18,7 s. Sin música de `animacion/musica/`. Ducking -8,8 dB con voz (fondo -9,5 dB).
- Nivel: -16,2 LUFS integrados, pico real -1,4 dBFS, AAC 192 kbps 48 kHz.
- Portada: fotograma del plano 1 + placa «¿QUÉ SIGNIFICA OSU?» (3 palabras). `hoja.png`: 8 fotogramas, textos legibles.
- Palabras a escuchar (no puedo oír): «¡Osu!» (grafía tal cual; debe sonar «osu» o «os»), «kumité», «ohayo gozaimas», «dóyo» (grafía de dōjō), «Hipótesis». Frase 1 a 1,3x (0,12-1,99 s): si suena apresurada, bajar velocidad.
- No hay «¡osu!» de fondo (el storyboard lo pedía en planos 1, 3 y 4): no se sintetiza voz extra.
- Crédito de voz: Kokoro-82M (Apache 2.0) + sherpa-onnx (Apache 2.0). Pausa de publicación vigente.
- `reel-sin-voz.mp4`: mismo montaje con solo el fondo sonoro.

- Cambio 4 dic: remontado con el plano 3 nuevo (750 fotogramas, 25,0 s). Se reutiliza la pista de audio ya mezclada (voz `voz/ff*.wav` sin regenerar), copiada sin recodificar: -16,2 LUFS. `hoja.png` regenerada; portada sin cambios.
