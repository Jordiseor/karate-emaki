# Notas de montaje: primer-dia-obi (7 dic 2026)
- Vídeo: plano-01..11 en corte seco (60+60+45+60+30+60+60+75+60+45+45 = 600 f, 20,00 s), 1080x1920, 30 fps, H.264 -preset veryfast, AAC. Revisados fotogramas de los 11 planos antes de montar (textos legibles; plano 5 sin tarjeta, como en el plan). Sin subtítulos añadidos: el texto ya está en los planos.
- Voz: Kokoro em_santa (sid 53), cadena de punto-zanshin, velocidad 1,3x (f01 y última frase 1,4x para que cupiera). Wavs en `voz/f01-f09.wav`; texto en `final/locucion-voz.txt`. Acaba en 19,65 s.
- Cambios de locución (50 -> 40 palabras habladas): quitadas «Y zas.» (plano 5 queda con SFX de tela) y «Despacio.» (la tarjeta del plano 6 se mantiene). Además, con solo eso no cabía (la voz acababa en 21,2 s): quitada también «Nudo plano. Extremos cortos.» (plano 10, solo tarjeta). Decisión del Sensei si prefiere otra: restaurarla exige subir por encima de 1,3x.
- Audio: fondo propio sintetizado con numpy (`voz/fondo.wav`, cama suave + ticks + «zas» de tela a 7,5 s), sin música con derechos. -16,1 LUFS, pico real -1,3 dBFS, voz ~26 dB sobre el fondo en tramos con voz.
- Portada: fotograma 0 (gancho «POV: primer día con cinturón.»), 1080x1920.
- Palabras a vigilar de oído (no puedo escucharlas): «sempai» (debe sonar sem-pai), «cinturón» en f01 a 1,4x, ritmo rápido de f01/última; f07 entra 0,5 s tarde (13,07 s en vez de 12,5). «obi» y «POV» no se pronuncian (POV solo en tarjeta).
- Portada v2: plano 5 (alumno entero, cinturón visible, cara de asombro) a 1080x1920 sin reescalar, con caja papel y «POV: primer día con cinturón» (Poppins Bold 108 px, «primer día» en rojo) en y 1170-1550. reel.mp4 intacto.
- La anterior (fotograma 0 cenital) queda como `portada-v1.png`.
