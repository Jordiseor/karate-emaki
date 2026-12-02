# Montaje: podio-olimpico (2 dic 2026)
- Vídeo: plano-01..09 de `escenas3d/` en corte seco (1050 fotogramas, 35,00 s), 1080x1920, 30 fps, H.264 CRF 18 -preset veryfast, yuv420p, faststart. Duración final 35,00 s (storyboard 35 s).
- Voz: Kokoro em_santa (sid 53), velocidades 1,15 (f08 1,33), una frase por plano, entrada a inicio de plano + 0,06 s. Todas caben en su plano (f08 3,96 s en 4,5 s). Wavs en `voz/f01-f09.wav`. Cadena de voz.py (-16 LUFS por frase). Ducking sidechain (umbral 0,015, ratio 1,7). Texto de voz con grafía fonética: «Nipón Budokán», «Shímizu»; cifras en letra.
- Música y SFX sintetizados con numpy (`voz/sfx.py`, sin derechos, sin himnos): pad cálido + pulso 90 bpm, acentos en 0 s y 23,5 s, baja y desaparece en el plano 8, sin música en el plano 9; «shing», pasos, contador, campana, confeti, apagón. Total -15,9 LUFS integrados, pico real -3,1 dBFS, AAC 192 kbps 48 kHz.
- Subtítulos: no se queman; el texto en pantalla ya lo da cada plano (se leen en `hoja.png`).
- Portada: fotograma de 25,5 s (plano 7) + placa «ORO Y PLATA / EN TOKIO» (4 palabras). Hoja: `hoja.png`.
- Palabras a vigilar en la voz (oído de Jorge, no puedo escuchar): Nippon Budokan, Kiyou Shimizu, Sandra Sánchez, Damián Quintero; cifras 28,06 / 27,88 y años 2021/2024/2028. Kiyuna solo en pantalla.
- Crédito de voz: Kokoro-82M (Apache 2.0) con sherpa-onnx (Apache 2.0); sin atribución obligatoria.
