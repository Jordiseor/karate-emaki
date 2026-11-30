# Montaje: tatami-helado (30 nov 2026)
- Vídeo: plano-01..06 de `escenas3d/` en corte seco (45+45+60+42+60+48 = 300 fotogramas, 10,0 s), 1080x1920, 30 fps, H.264 CRF 18 yuv420p, faststart. Bucle: el fotograma final repite el 0 (según storyboard).
- Voz: Kokoro em_santa (sid 53), velocidades 1,3 / 1,4 / 1,3 (máx. 1,4). Entradas 0,12 s, 6,46 s y 8,56 s (desfase <=0,12 s); la voz acaba en 9,51 s. No hizo falta congelar ningún plano. Planos 3 y 4 sin voz. Wavs en `voz/f01-f03.wav`.
- SFX sintetizados con numpy (`voz/sfx.py`, sin derechos): paso en tatami, «brrr», saltitos, pasitos de puntillas, «tilín». Sin música. Ducking (sidechain de voz.py), fundido 0,15 s al inicio y al final, -16,2 LUFS integrados, pico real <= -1 dBFS. AAC 192 kbps 48 kHz.
- Subtítulos: no se queman; el texto en pantalla ya viene en los planos. Comprobados 6 fotogramas (`hoja.png`): se leen.
- Portada: fotograma del plano 5 + placa «TATAMI HELADO» (2 palabras, tinta #1A1A1A sobre papel #F4EFE6).
- Crédito de voz: Kokoro-82M (Apache 2.0) con sherpa-onnx (Apache 2.0); sin atribución obligatoria.
- Nota: el audio dura 9,96 s frente a 10,00 s del vídeo (redondeo AAC); no afecta.
