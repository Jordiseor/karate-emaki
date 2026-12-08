# Notas de montaje: alcance-zuki (8 dic 2026)
- Vídeo: planos 01-12 en corte seco, ffprobe: 90+75+75+75+90+60+60+75+90+75+90+45 = 900 f (30 s), 1080x1920, 30 fps; sin re-render. H.264 CRF 18 -preset veryfast; reel.mp4 con AAC 192 kbps. Sin subtítulos quemados (texto en los planos). Vistos inicio, 14,5 s y plano 12: se leen.
- Voz: Kokoro em_santa (sid 53), velocidades 1,15-1,5 (f11 1,5; f05/f08/f10 1,3; f03/f09 1,25; f12 1,2; resto 1,15). Voz acaba en 29,71 s. Recorte único: f11 pierde «con tu compañero» (ya está en la tarjeta); ningún dato ni la aclaración «orientativo» recortados. Wavs en `voz/f01-f12.wav`. Grafía para la voz: «Oi-suki», «Guiaku-suki».
- Fondo propio (`voz/fondo.wav`, numpy, sin derechos, sin `animacion/musica/`): cama suave que se apaga a 29,5 s y ticks en cambios de plano. Ducking: fondo -9,8 dB en tramos con voz; voz 26 dB sobre el fondo (>=15).
- Nivel: -16,1 LUFS integrados, pico real -0,8 dBFS.
- Portada: plano 12 (karateka a cámara) con banda de papel y título «¿Cuánto avanza / tu hombro?» (118 px, Inter ExtraBold, y 1300-1570). La banda tapa los pies un poco.
- Palabras a vigilar de oído (no puedo escuchar): «Oi-suki», «Guiaku-suki» (gyaku), «treinta/sesenta» a 1,3x, f11 a 1,5x (ritmo rápido), «orientativo».
- Crédito: Kokoro-82M + sherpa-onnx, Apache 2.0. Extra: `reel-sin-voz.mp4`, `locucion.txt` (inicio | pantalla | voz).
