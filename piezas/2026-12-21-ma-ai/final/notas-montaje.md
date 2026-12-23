# Notas de montaje: ma-ai (23 dic 2026)
- Vídeo: planos 01-10 en corte seco (75-75-90-75-90-105-90-90-105-105 = 900 fotogramas, 30,0 s), comprobados con ffprobe. +0,8 s de último fotograma congelado (24 f) para que la voz acabe: reel 30,8 s, 1080x1920, 30 fps, H.264 CRF 18 veryfast, faststart. Texto ya en los planos; sin subtítulos quemados.
- Retoques: ninguno en los planos. La letra «JKA» del plano 9 ya está a 48 px (`C.sello` en `src/maai.js`) y queda dentro de la zona segura: no se re-renderiza.
- Voz: Kokoro em_santa (sid 53), sherpa-onnx, `herramientas/voz-kokoro.py` con `final/locucion.txt`. Velocidad 1,0 salvo f01 1,05, f08 1,32 y f10 1,18. f09 entra a 23,4 s y f10 a 26,7 s; la voz acaba en 30,4 s, ya en el fotograma congelado. Texto íntegro; en la grafía para la voz «JKA» = «jota ka a». Wavs en `voz/f01-f10.wav`.
- Música: `animacion/musica/fondo-shotokan-3d.wav` (obra propia, licencia en su .txt), recortada a 30,8 s con fundido final, ducking bajo la voz (fondo -9,3 dB con voz; voz 14,3 dB sobre el fondo).
- Nivel: -16,1 LUFS, pico real -1,3 dBFS, AAC 192 kbps 48 kHz.
- Portada: plano 1 en t = 1,6 s sin su texto, con banda «UN PASO ATRÁS... / ¿Llegas?» (y 1330-1570, zona segura). Sin el término ma-ai.
- A escuchar (nadie lo ha oído, solo está medido): «ma-ai» (f08 y f10), «jota ka a» (f09), «¿Cuánto es un paso?» (sin comillas habladas) y f08, el más rápido.
- `final/reel-sin-voz.mp4` = solo música.
- Crédito de voz: Kokoro-82M + sherpa-onnx, Apache 2.0.
