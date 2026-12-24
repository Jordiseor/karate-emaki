# Notas de montaje: armas-okinawa (23 dic 2026)
- Vídeo: planos 01-13 en corte seco (72-78-78-90-78-60-114-78-78-78-84-78-84 = 1050 fotogramas, 35,0 s), comprobados con ffprobe. +0,3 s de último fotograma congelado (9 f) para que la voz respire: reel 35,3 s, 1080x1920, 30 fps, H.264 CRF 18 veryfast, faststart. Texto ya en los planos; sin subtítulos quemados.
- Retoques: ningún plano re-renderizado. «Fuentes» ya está a 54 px (>= 48). Los años 1509, 1609, 1613/1657 y 1879 se leen.
- Voz: Kokoro em_santa (sid 53), sherpa-onnx, `herramientas/voz-kokoro.py` con `final/locucion.txt`. Velocidades 1,2/1,15/1,45/1,15/1,3/1,15/1,38/1,25/1,6/1,15/1,2/1,15/1,15. Texto íntegro, sin recortes; todas las frases entran a menos de 0,15 s de su marca; la voz acaba en 34,9 s. Wavs en `voz/f01-f13.wav`.
- Música: `voz/fondo-armas.wav`, mezcla de capas propias de `animacion/musica/` (pulso y ambiente en bucle, golpe de madera en el sello a 13,2 s, golpes cortos a 5,8 y 22,6 s; licencias en los .txt de esa carpeta), fundido final desde 32,8 s, ducking bajo la voz (fondo -9,5 dB con voz; voz 14,7 dB sobre el fondo). No lleva los SFX de pincel, pasos, susurro ni papel del storyboard, y la música no sube en el plano 13.
- Nivel: -16,1 LUFS, pico real -1,3 dBFS, AAC 192 kbps 48 kHz.
- Portada: fotograma del plano 1 renderizado sin la tarjeta de gancho, con banda «¿ARMAS PROHIBIDAS? / ¿Dato o leyenda?» (y 1330-1580, zona segura).
- A escuchar: «Satsuma», «Funakoshi», los años «1509», «1609» y «1879»; ritmo rápido en f03 (1609) y f09 (1879, a 1,6). `final/reel-sin-voz.mp4` = solo música.
- Crédito de voz: Kokoro-82M + sherpa-onnx, Apache 2.0.
- 24 dic: plano 3 re-renderizado, tarjeta "1609: ¿otra prohibición?"
