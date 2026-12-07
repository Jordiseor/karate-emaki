# Notas de montaje: itosu (7 dic 2026)
- Vídeo: plano-01..11 en corte seco; 90+75+90+75+105+75+90+75+90+75+60 = 900 fotogramas (30,0 s), 1080x1920, 30 fps, H.264 CRF 18 -preset veryfast, yuv420p, faststart. Texto ya en los planos; sin subtítulos quemados. Duraciones verificadas con ffprobe antes de montar (coinciden con plan.md).
- Voz: Kokoro em_santa (sid 53), velocidades 1,1-1,3 (f02 1,3; f03/f05 1,25; f06/f07 1,3; resto 1,1). Cada frase entra en el fotograma de inicio de su plano +0,06 s (desfase máx. +0,20 s en f08). Voz acaba en 29,68 s. Wavs en `voz/f01-f11.wav`; textos en `final/locucion.txt`.
- Audio propio sintetizado (`voz/sfx.py` -> `voz/fondo.wav`, numpy, sin derechos, sin música de `animacion/musica/`): cama suave que se apaga hacia 27 s, golpes sordos (f45, f285, f635, sello 24,0 s), whoosh en entradas de edificios/giro del rótulo, ticks en tarjetas. Ducking de voz.py.
- Nivel: -16,1 LUFS integrados, pico real -1,4 dBFS, AAC 192 kbps 48 kHz. Voz ~23 dB por encima del fondo en tramos con voz.
- Portada: fotograma 0 («Karate en las aulas», fila de niños + maestro), legible. Bucle: el f899 es el plano de cierre con «¿Tu primera Heian?» atenuado; sin ese texto la composición es la del f0 (comprobado: el texto del 11 se desvanece, no se ha tocado).
- Palabras a vigilar de oído (no puedo escuchar): «Itosu», «Ankō» (no está en la locución; solo en tarjeta del plano 2 si la hay), «Shuri», «Pinan» (pi-nan), «Heian» (ei-an, no «jeian»), «okinawense», «Normal» (escuela Normal), ritmo rápido en f02, f06 y f07 (1,3x). La locución dice «Hoy las practicamos»; el plan.md decía «las llamamos».
- Extra: `final/reel-sin-voz.mp4` (mismo montaje con solo el fondo).
- Crédito de voz: Kokoro-82M + sherpa-onnx, Apache 2.0, sin atribución obligatoria.
