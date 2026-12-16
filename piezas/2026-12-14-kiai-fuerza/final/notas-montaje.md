# Notas de montaje: kiai-fuerza (16 dic 2026)
- Vídeo: planos 01-10 en corte seco (90-90-90-120-90-90-90-75-75-90 = 900 fotogramas, 30,0 s), comprobados con ffprobe. +0,6 s de último fotograma congelado (18 f) para que la voz acabe: reel 30,6 s, 1080x1920, 30 fps, H.264 CRF 18 veryfast, faststart. Texto ya en los planos; sin subtítulos quemados.
- Retoques: plano 5 re-renderizado (el titular tapaba la cara de los muñecos hasta ~1 s): el titular entra en t=1,1 s (`src/plano-05.html`, t0 1.1); resto igual. Plano 1: el titular solo roza el pelo, no tapa la cara: sin cambios. Plano 9: texto en zona segura, sin cambios. Plano 10: solo su logo, no se añade otro.
- Voz: Kokoro em_santa (sid 53), sherpa-onnx, `herramientas/voz-kokoro.py` con `final/locucion.txt` (inicios + texto). Velocidades 1,4/1,5/1,3/1,5/1,45/1,3/1,2/1,4/1,55/1,6: el texto del storyboard no cabe a ritmo normal en 30 s, es una voz rápida. Plano 9 entra a 24,2 s y plano 10 a 27,2 s (0,3 s antes del corte; la voz 10 acaba en 30,3 s, ya en el fotograma congelado). Texto íntegro; escena 9 = «Espíritu, ímpetu, sintonía». Wavs en `voz/f01-f10.wav`.
- Música: `animacion/musica/fondo-nombre-shotokan.wav` (obra propia, licencia anotada en su .txt), ducking bajo la voz (fondo -8,9 dB con voz; voz 20,7 dB sobre el fondo).
- Nivel: -16,1 LUFS, pico real -1,4 dBFS, AAC 192 kbps 48 kHz.
- Portada: fotograma de plano 1 con banda «EL KIAI / ¿Da fuerza?» (y 1340-1580, zona segura).
- A escuchar: «kiai» (ki-ai), «siete y un quince por ciento», «ímpetu», «abdomen»; ritmo muy rápido en f02, f04, f09 y f10. `final/reel-sin-voz.mp4` = solo música.
- Crédito de voz: Kokoro-82M + sherpa-onnx, Apache 2.0.
