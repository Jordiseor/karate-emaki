#!/bin/sh
# hoja de fotogramas de prueba-assets: sh hoja.sh salida.png
cd /home/claude/karate-emaki; D=$(mktemp -d)
for i in 0 1 2 3 4 5 6 7; do node animacion/render.mjs piezas/2026-12-28-convocatoria-9/escenas3d/src/prueba-assets.html --t $i.0 --png $D/$i.png >/dev/null || exit 1; done
ffmpeg -y -loglevel error -i $D/%d.png -vf "scale=360:-1,tile=4x2:padding=6:color=black" -frames:v 1 "$1"; rm -rf $D
