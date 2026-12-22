# Fotogramas sueltos de prueba-assets y hoja (desde la raíz del repo): bash piezas/.../escenas3d/hoja.sh <carpeta_tmp> <salida.png>
D=piezas/2026-12-21-armas-okinawa/escenas3d; i=0
for t in 0.7 1.7 2.7 3.7 4.7 5.7 6.7 7.7 8.7 9.7 10.7 11.7 12.7; do i=$((i+1)); node animacion/render.mjs $D/src/prueba-assets.html --t $t --png $1/h$(printf %02d $i).png 2>&1 | grep -iE "error|warn|PTS" ; done
ffmpeg -y -loglevel error -i $1/h%02d.png -vf "scale=360:-1,tile=5x3:padding=6:color=white" -frames:v 1 $2
