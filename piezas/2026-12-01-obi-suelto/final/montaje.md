# Montaje: obi-suelto (4 dic 2026)
- Vídeo: plano-01..06 de `escenas3d/` en corte seco (45+45+54+54+48+114 = 360 fotogramas, 12,00 s), 1080x1920, 30 fps, H.264 CRF 18 -preset veryfast yuv420p; AAC 192 kbps 48 kHz.
- Bucle 6 -> 1: mismo encuadre y pose rei; el obi caído se desvanece al final y el plano 1 entra con el nudo impecable. SFX con fundido de 20 ms/100 ms en los extremos; sin música ni cola.
- Voz: Kokoro-82M em_santa (sid 53), sherpa-onnx, cadena de audio/README.md; velocidades 1,25/1,0/1,3. Entradas 0,12 / 4,86 / 8,66 s (desfase <=0,12 s); acaba en 11,45 s. Wavs en `voz/f01-f03.wav`.
- SFX sintetizados con numpy (`voz/sfx.py`, sin derechos): tela (2, 3, 5-6 s), «uy», respiración (6,9 s), «fup» a 8,5 s. Ducking de voz.py; -16,2 LUFS, pico real -1,3 dBFS. `reel-sin-voz.mp4` = mismo vídeo con solo SFX.
- Subtítulos: no se queman (texto en pantalla ya en los planos). Hoja de 8 fotogramas en `hoja.png`: se lee todo; «adiós» entra con fundido (aparece pálido en el fotograma 2).
- Portada: fotograma del plano 2 + placa «SE TE SUELTA EL OBI» (4 palabras, tinta #1A1A1A, rojo #C8102E en «EL OBI», Poppins Bold). Lleva además la tarjeta del plano 1 en la parte alta.
- Palabras a escuchar: «obi» (debe sonar o-bi, no «obí»), «Mándaselo», «adiós». Kokoro no se puede escuchar aquí: que Jorge lo oiga.
- Crédito: Kokoro-82M + sherpa-onnx (Apache 2.0), sin atribución obligatoria. Kokoro bajado de releases de GitHub a scratchpad.
