# Montaje: funakoshi-maestro (2 dic 2026)
- Vídeo: plano-01..08 de `escenas3d/` en corte seco (90+120+105+120+90+105+60+60 = 750 fotogramas, 25,0 s), 1080x1920, 30 fps, H.264 CRF 18 yuv420p, preset veryfast. Cuadra con el storyboard (0/3/7/10,5/14,5/17,5/21/23 s). El plano 8 acaba con la silueta del plano 1 (bucle).
- Voz: Kokoro em_santa (sid 53), velocidades 1,2/1,2/1,3/1,3/1,3/1,3/1,2/1,2. Entradas 0,12 s y +0,06 s en el resto (desfase <= 0,12 s); acaba en 24,78 s. Wavs en `voz/f01-f08.wav`; texto en `locucion.txt` (inicio | pantalla | voz). Cadena y ducking de `herramientas/voz-kokoro.py` (voz ~19,7 dB sobre el fondo).
- Música y SFX sintetizados con numpy (`voz/sfx.py`, sin derechos): acordes suaves Am-F-C-G con ascenso desde 21 s, tiza (planos 1, 2, 7, 8), golpe suave en 1,5 s y 21,0 s, grillos y viento (plano 3), murmullo (plano 5). Fondo sin voz: `reel-sin-voz.mp4`. Mezcla final -16,0 LUFS, pico real -1,3 dBFS, AAC 192 kbps 48 kHz.
- Subtítulos: no se queman; el texto en pantalla ya está en los planos. Revisados inicio, mitad y final y `hoja.png`: se lee (en el plano 4 «Okinawa» roza el borde de la pluma, legible).
- Portada: fotograma 0 + placa «MAESTRO ANTES QUE LUCHADOR» (4 palabras, tinta sobre papel). La placa tapa las piernas de la silueta.
- Palabras a vigilar al escuchar: «Funakoshi», «Okinawa», «Tokio», «karate»; Kokoro habla rápido en el plano 6 (1,3x). Sin términos japoneses con traducción pendiente.
- Crédito de voz: Kokoro-82M y sherpa-onnx (Apache 2.0); sin atribución obligatoria.
