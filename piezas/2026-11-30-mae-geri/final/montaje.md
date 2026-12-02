# Montaje: mae-geri (2 dic 2026)
- Vídeo: plano-01..11 de `escenas3d/` en corte seco (90+105+75x7+90+90 = 900 fotogramas, 30,0 s), 1080x1920, 30 fps, H.264 CRF 18 -preset veryfast yuv420p, faststart. Los planos ya traen el texto en pantalla; no se queman subtítulos.
- Voz: Kokoro em_santa (sid 53) con sherpa-onnx, velocidades 1,4 / 1,3 x8 / 1,4 / 1,2 (plano 11). Entradas 0,12 s, luego +0,06 s (desfase máx. 0,12 s). La voz acaba en 28,95 s. Wavs en `voz/f01-f11.wav`; texto en `locucion.txt` (3.ª columna = grafía para la voz).
- Audio propio sintetizado con numpy (`voz/sfx.py` -> `voz/fondo.wav`, sin derechos): cama suave (acorde + pulso) con fundido antes de 26,5 s (plano 11 sin cola), ticks en 9,05/14,05/16,55/19,1/19,6 s, chasquido 14,3 s, «fiu» 16,65 s. Ducking sidechain de voz.py (fondo -9,5 dB con voz). Sin música de `animacion/musica/`.
- Nivel: -16,1 LUFS integrados, pico real -1,3 dBFS, AAC 192 kbps 48 kHz.
- Portada: fotograma del plano 11 + placa «MAE-GERI: ¿RODILLA BAJA?» (3 palabras, tinta sobre papel, rojo en BAJA). Hoja de contactos: `hoja.png` (6 fotogramas; textos legibles).
- Crédito de voz: Kokoro-82M (Apache 2.0) + sherpa-onnx (Apache 2.0); sin atribución obligatoria.
- Palabras a vigilar en la voz (no puedo escuchar): «mae-geri» escrito «ma-e gueri»; «JKA» escrito «jota ka a»; «snap» (inglés, puede sonar a «esnap»); «isquios»; «chudan» no se dice. Ritmo rápido en frases 1, 8 y 10 (1,4x): si suena apresurado, bajar velocidad.
- Pendiente de Jorge: pausa de publicación vigente (publicación prevista lun 7 dic).
- `reel-sin-voz.mp4`: mismo montaje con solo el fondo sonoro.
