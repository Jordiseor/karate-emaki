# Notas de montaje: carta-reyes (16 dic 2026)
- Vídeo: planos 01-08 en corte seco, 90+60+75+75+75+75+75+75 = 600 fotogramas (20,0 s), comprobados con ffprobe, 1080x1920, 30 fps, H.264 CRF 18 -preset veryfast, yuv420p. Texto ya en los planos; sin subtítulos quemados (las tarjetas cubren la voz).
- Retoques (revision-sensei): plano 7 sin el pergamino en blanco (re-render solo ese plano, 75 f); plano 8 tarjeta de cierre bajada a y=1448 y a 50 px (antes 1410/74 px), ya no tapa las manos/el obi. Plano 6 sin tocar. Fuentes en escenas3d/src/plano-07.html y plano-08.html.
- Voz: Kokoro em_santa (sid 53), `herramientas/voz-kokoro.py --locucion final/locucion.txt`, velocidades 1,4 / 1,2 x6 / 1,25. Entradas 0,12 / 3,06 / 5,06 / 7,56 / 10,06 / 12,56 / 15,06 / 17,56 s; f01 acaba en 2,66 s (no pisa el segundo 3); voz acaba en 19,86 s. Wavs en voz/f01-f08.wav.
- Música: solo animacion/musica/ (obra propia sintetizada, sin derechos): pulso.wav x0,45 + ambiente.wav x0,22 + golpe.wav x0,9 en 1,5 s (sello), fundido 0,3 s / 1,5 s. Ducking: fondo -7,8 dB bajo voz; voz +12,8 dB sobre el fondo. No hay acorde propio en el plano 7 (solo el fondo habitual).
- Nivel: -16,1 LUFS, pico real -1,4 dBFS, AAC 192 kbps 48 kHz. `reel-sin-voz.mp4` = solo música.
- Portada: fotograma 1,9 s + tarjeta «CARTA A LOS REYES» (4 palabras).
- Vigilar de oído (no puedo escuchar): «makiwara» (espeak puede leer la w a la española), «karategi», «Física», f01 a 1,4x.
- Vigilar en imagen (no en la lista): plano 1, la tarjeta «Solo pido un makiwara» cae sobre el torso; plano 5, el pergamino roza la cabeza del sensei.
