# Montaje: age-uke (4 dic 2026)
- Vídeo: plano-01..11 de `escenas3d/` en corte seco (75+75+90+90+90+75+75+90+75+75+90 = 900 fotogramas, 30,0 s), 1080x1920, 30 fps, H.264 CRF 18 -preset veryfast yuv420p, faststart. Los planos ya traen el texto; no se queman subtítulos.
- Voz: Kokoro em_santa (sid 53) con sherpa-onnx (instalado en /tmp/kokoro desde releases de GitHub), velocidades 1,3 (plano 8: 1,4; plano 11: 1,2). Inicios de `locucion.txt`; desfase máx. +0,36 s (f11, entra 27,56 s); la voz acaba en 29,28 s. Wavs en `voz/ff01-ff11.wav`; 3.ª columna de locucion.txt = grafía para la voz.
- Audio propio sintetizado con numpy (`voz/sfx.py` -> `voz/fondo.wav`, sin derechos): cama suave con fundido antes de 26,5 s, golpes sordos 0,45 y 2,95 s (muro), «fiu» 5,8 s (desvío) y 19,5 s (paso), ticks 8,1/11,3/14,3/16,7 s. Ducking sidechain de voz.py (fondo bajado 9,6 dB con voz, fondo -3 dB). Sin música de `animacion/musica/`.
- Nivel: -16,0 LUFS integrados, pico real -1,3 dBFS, AAC 192 kbps 48 kHz.
- Portada: fotograma del plano 11 + placa «AGE-UKE: ¿MURO O DESVÍO?» (4 palabras, tinta sobre papel, rojo en DESVÍO). `hoja.png`: 8 fotogramas, textos legibles.
- Crédito de voz: Kokoro-82M (Apache 2.0) + sherpa-onnx (Apache 2.0); sin atribución obligatoria.
- Palabras a vigilar (no puedo escuchar): «a-gue u-ke», «sem-pai», «desvío/desviar», ritmo rápido en f08 (1,4x) y f01.
- Pausa de publicación vigente; hueco previsto sáb 12 dic 19:30.
- `reel-sin-voz.mp4`: mismo montaje solo con el fondo sonoro.
