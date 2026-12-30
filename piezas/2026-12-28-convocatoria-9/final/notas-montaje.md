# Notas de montaje: convocatoria-9 (30 dic 2026)
- Vídeo: planos 01-08 en corte seco (90-60-60-60-60-75-60-135 = 600 f, 20,0 s), comprobados con ffprobe. Ningún plano re-renderizado. 1080x1920, 30 fps, H.264 CRF 18 veryfast, faststart. Bucle: el último fotograma es el POV a las 9:00 sin tarjeta, como el primero.
- Subtítulos quemados (texto de la voz, Inter Bold 52 px, pastilla papel): centro en y 1500; en el plano 1 en y 1180 para no tapar las manos. Van en las dos versiones.
- Voz: Kokoro em_santa (sid 53), `herramientas/voz-kokoro.py` con `final/locucion.txt`; velocidades 1,3/1,15/1,15/1,1/1,28/1,15/1,15/1,2. Wavs en `voz/f01-f08.wav`. Voz de 0,12 a 18,65 s; la frase 6 entra 0,33 s después del corte.
- Música: obra propia del estudio, capas de `animacion/musica/` (licencia: obra propia, uso libre para la cuenta; detalle en sus .txt): pulso-vivo y ambiente de base; golpe-cifra retocado de tono como caja china a contratiempo (aire de humor), tics en el giro de agujas y rebobinados, aviso de altavoz (13,5 s) y golpe en el mordisco (13,3 s). Sube en 11-13,5 s; la base se corta de 13,5 a 15,5 s.
- Nivel: reel.mp4 -16,2 LUFS, pico real -1,3 dBFS; voz unos 15 dB sobre el fondo. reel-sin-voz.mp4 (música y efectos) subido unos 6 dB para publicarlo solo. AAC 192 kbps 48 kHz.
- Portada: `final/portada.png`, plano 7 con el título «¿Convocado a las 9?» (4 palabras) sobre la tarjeta.
- A escuchar (nadie ha oído todavía el audio): «Y justo ahí… ¡tu nombre!» (la pausa y la exclamación), «abrígate y recalienta», el ritmo de la frase 1 (1,3x) y si las cajas chinas suenan a humor.
- Crédito de voz: Kokoro-82M + sherpa-onnx, Apache 2.0.
