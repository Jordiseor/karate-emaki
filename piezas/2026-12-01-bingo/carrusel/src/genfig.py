# Genera fig/<nombre>.html (escena 3D, un fotograma) ; render: node animacion/render.mjs fig/x.html --t 0 --png fig/x.png
import sys
FIGS={ # nombre: (pose, cara, rumbo, cam centro y, dist)
 'rotulador':('pasar-objeto',dict(sonrisa=.8,cejas=.4),20),
 'duda':('levantarse-vacilando',dict(sonrisa=0,cejas=1,asimetria=.6,mirada=[.8,0]),10),
 'descalzo':('pie-tatami-frio',dict(sonrisa=.5,cejas=.3,guino=0),0),
 'osu':('brazos-arriba',dict(grito=.8,sonrisa=.3,cejas=1,ojos=1),0),
 'rei':('rei',dict(sonrisa=.3),0),
 'senala':('mano-hara',dict(sonrisa=.9,cejas=.6),-25),
}
for n,(p,c,r) in FIGS.items():
    cara=','.join(f'{k}:{v}' for k,v in c.items())
    open(f'fig/{n}.html','w').write(f'''<!doctype html><html><meta charset="utf-8"><style>html,body{{margin:0}}canvas{{display:block}}</style>
<body><canvas id="c" width="1080" height="1920"></canvas>
<script src="../../../../../animacion/marca.js"></script>
<script type="module">
import {{ crearEscenario }} from '../../../../../animacion/3d/escenario.js';
import {{ Karateka3D, cargarPoses }} from '../../../../../animacion/3d/karateka3d.js';
const ctx=document.getElementById('c').getContext('2d');
const esc=crearEscenario({{escala:0.5,fondo:'degradado',suelo:'tatami'}});
const k=new Karateka3D({{cinturon:'blanco'}});esc.escena.add(k.raiz);const P=cargarPoses();
k.colocar(0,0,{r});
window.DURACION=1;
window.render=(t)=>{{k.aplicarPose(P['{p}']);k.cara({{{cara}}});
esc.orbita({{centro:[0,1.0,0],distancia:5.2,azimut:0,elevacion:3,fov:26}});esc.dibujar(ctx);}};
</script></body></html>''')
