# Notas de montaje: kiba-dachi (7 dic 2026)
- Vídeo: plano-01..08 de `escenas3d/` en corte seco (90x6 + 105x2 = 750 fotogramas, 25,00 s), 1080x1920, 30 fps, H.264 CRF 18 -preset veryfast. Los planos ya traen el texto; sin subtítulos quemados. Cuadra con el storyboard, no hizo falta re-render.
- Voz: Kokoro em_santa (sid 53), velocidad 1,25, inicios 0/3/6/9/12/15/18/21,6 s (`locucion.txt`; `locucion-kokoro.txt` con la grafía «kiba dachi»). Desfase máx. +0,12 s; la voz acaba en 23,60 s. Wavs en `voz/ff01-ff08.wav`.
- Audio propio sintetizado (`voz/sfx.py` -> `voz/fondo.wav`, sin derechos, sin música de `animacion/musica/`): cama suave, tap 1,4 s, ding 9,9 s, clic 24,0 s. Ducking: fondo -9,7 dB con voz. Nivel -16,1 LUFS, pico real -1,4 dBFS, AAC 192 kbps.
- Portada: fotograma 0 (gancho, texto legible). `reel-sin-voz.mp4`: mismo montaje solo con fondo.
- Palabras a vigilar de oído: «kiba dachi» (ki-ba da-chi), «empújalas», ritmo algo rápido (1,25x) en f01 y f07.
- Crédito de voz: Kokoro-82M + sherpa-onnx (Apache 2.0), sin atribución obligatoria. Pausa de publicación vigente (mié 16 dic 19:30).
