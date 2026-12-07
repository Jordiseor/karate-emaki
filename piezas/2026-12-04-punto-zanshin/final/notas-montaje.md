# Notas de montaje: punto-zanshin (7 dic 2026)
- Vídeo: plano-01..12 en corte seco; fotogramas 60+75x10+90 = 900 (30,0 s), 1080x1920, 30 fps, H.264 CRF 18 -preset veryfast, yuv420p, faststart. Texto ya en los planos; sin subtítulos quemados. Comprobados inicio, f450 y f899: se leen.
- Voz: Kokoro em_santa (sid 53), sherpa-onnx, velocidades 1,1-1,25 (f06 1,25; f04 1,2; f07 1,2; f01/f08 1,15; resto 1,1). Entradas = fotograma del plan.md + 0,06 s; f02 entra +0,30 s (f01 acaba en 2,38 s). Voz acaba en 28,72 s. Wavs en `voz/f01-f12.wav`.
- Audio propio sintetizado (`voz/fondo.wav`, numpy, sin derechos, sin música de `animacion/musica/`): cama suave que se apaga antes de 25,5 s (sin cola en la pregunta final), ticks en marcador/regla/casillas/ojo, fiu en freno y giro, golpe sordo del sello a 22,3 s. Ducking sidechain de voz.py.
- Nivel: -16,1 LUFS integrados, pico real -1,3 dBFS, AAC 192 kbps 48 kHz. Voz muy por encima del fondo (~26 dB en tramos con voz).
- Portada: fotograma 0 (gancho «¿Llegó y no hay punto?» + marcador 0), 1080x1920, sin placa añadida.
- Palabras a vigilar de oído (no puedo escuchar): «zanshin» (dicha como «zanshin» tal cual; debe sonar san-shin), «karate», «Mano: frena», «centímetros», ritmo rápido en f06 (1,25x) y f04. WKF y kumite no se pronuncian en la locución.
- Crédito de voz: Kokoro-82M + sherpa-onnx, Apache 2.0, sin atribución obligatoria. Sin logo añadido.
- Extra: `final/reel-sin-voz.mp4` (mismo montaje con solo el fondo).
