# Notas de montaje: campeonato-1957 (9 dic 2026)
- Vídeo: planos 01-12 en corte seco (72+72+60+66+54+75+51+90+78+102+90+90 = 900 f, 30,0 s), fotogramas comprobados con ffprobe contra plan.md (todos cuadran, sin re-render). 1080x1920, 30 fps, H.264 CRF 18 -preset veryfast, yuv420p, faststart. Texto ya en los planos; sin subtítulos quemados. Vistos f0, f450 y f899.
- Voz: Kokoro em_santa (sid 53), herramientas/voz-kokoro.py; velocidades 1,1-1,4. Entradas = inicio de plano + 0,06 s, sin desfases; voz acaba en 25,78 s. Wavs en `voz/f01-f11.wav`; texto de voz en `final/locucion-voz.txt`. Grafías: «jota ka a» (JKA), «Ol Yapán» (All Japan), años dichos «el cuarenta y ocho» / «el cincuenta y siete» (con «mil novecientos…» no cabían en el plano).
- Audio propio sintetizado (`voz/fondo.wav`, numpy, sin derechos, sin `animacion/musica/`): cama suave que se apaga a 29 s, golpe sordo de tatami en 0 s, pincel en 1948 y «20 oct», murmullo en el plano 7, ticks de iconos. Ducking de voz.py: fondo -9 dB bajo la voz; voz 16,6 dB sobre el fondo.
- Nivel: -16,2 LUFS integrados, pico real -1,3 dBFS, AAC 192 kbps 48 kHz.
- Portada: fotograma 12 (plano 1, «1957» ya caído) con banda de papel «FUNAKOSHI / 6 meses antes» (130 y 96 px, Inter ExtraBold, tinta) en y 860-1190. Silueta, sin retrato.
- Logo plano 12: `editor.md` no define ningún logo; no añadido.
- A vigilar de oído (no puedo escuchar): «Funakoshi», «Nakayama», «jota ka a», «Ol Yapán», «Kata y kumite», ritmo de f03 (1,4x) y f05 (1,35x).
- Visto: el título del plano 8 («4 pruebas: kata y kumite») parece de unos 40 px en f450 (puede ser el pop de entrada); revisar si queda <48 px.
- Crédito de voz: Kokoro-82M + sherpa-onnx, Apache 2.0. Extra: `final/reel-sin-voz.mp4` (solo fondo).
