# Notas de montaje: saludo-dojo (30 dic 2026)
- Vídeo: planos 01-11 en corte seco (75-90-75-90-75-90-90-90-75-90-60 = 900 fotogramas, 30,0 s), comprobados con ffprobe. 1080x1920, 30 fps, H.264 CRF 18 veryfast.
- Retoque: planos 6 y 7 re-renderizados una vez cada uno para que el sensei se vea mayor (cámara en `escenas3d/src/tramoB.js`: centro [0.5,0.9,-1.4]; plano 6 dist. 16,2→15,2 y azimut 56; plano 7 dist. 13 y azimut 66). En ambos se corta parte del extremo izquierdo de la fila.
- Voz: Kokoro em_santa (sid 53), sherpa-onnx, velocidad 1,0, `final/locucion.txt`. Acaba en 29,79 s. Para la voz, «dōjō» = «doyo». Wavs en `voz/f01-f11.wav`.
- Subtítulos quemados (texto de la locución), borde inferior en y = 1560. Tapan parte de las piernas en algunos planos.
- Música: `animacion/musica/fondo-shotokan-3d.wav` (obra propia del estudio, licencia en su .txt), recortada a 30 s con fundido final; fondo bajado 8,6 dB con voz; voz 13,6 dB por encima.
- Nivel: reel -16,1 LUFS (pico -1,4 dBFS); sin voz -16,3 LUFS. AAC 192 kbps 48 kHz.
- Portada: plano 2 en t = 2,5 s con «¿A quién saludas?», sin término japonés.
- A escuchar (nadie lo ha oído, solo está medido): «dōjō»/«doyo» (f01, f03, f09), «sensei» (f07), «rei» (f10), «saludáis» (f11). «shōmen» no se dice.
- Crédito de voz: Kokoro-82M + sherpa-onnx, Apache 2.0.
