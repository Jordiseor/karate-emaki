# Genera diapo-0N.html (1080x1350). Figuras: fig/*.png (render 3D, ver genfig.py). Render: render.py
R,T,P='#C8102E','#1A1A1A','#F4EFE6'
CAS=['Se te olvida el siguiente movimiento','«Otra vez» por décima vez','Zapatillas fuera del tatami',
'Piernas dormidas tras el mokusō','Respondes «¡Osu!» sin saber qué','Otagai ni rei… y te saludas a ti',
'Llegas tarde: esperas en la puerta','El cinturón se desata en pleno kata','El sempai corrige solo tu postura']
CSS=f'''html,body{{margin:0;background:{P}}}body{{width:1080px;height:1350px;position:relative;overflow:hidden;font-family:'Inter','Helvetica Neue',Arial,sans-serif;color:{T}}}
.b{{position:absolute;left:14px;top:14px;right:14px;bottom:14px;border:3px solid {T}}}
.a{{position:absolute}} .h{{font-weight:900;line-height:1.02}}
.cab{{left:60px;top:55px;font-size:48px;font-weight:800}}
.ft{{left:60px;bottom:40px;font-size:26px;opacity:.6;font-weight:700}}
.fig{{position:absolute;width:421px;height:650px;overflow:hidden;border:5px solid {T};border-radius:26px;background:#d9c9ac}}
.fig img{{position:absolute;width:421px;left:0;top:-56px}}
.cell{{position:absolute;width:318px;height:326px;border:5px solid {T};border-radius:14px;background:#FBF8F1;box-sizing:border-box;display:flex;align-items:center;justify-content:center;text-align:center;padding:14px;font-size:48px;font-weight:900;line-height:1.05}}
.sello{{position:absolute;border:12px solid {R};color:{R};border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:900;opacity:.92;box-sizing:border-box}}
.card{{position:absolute;left:60px;right:60px;top:150px;border:6px solid {T};border-radius:22px;background:#FBF8F1;padding:40px 230px 36px 50px;box-sizing:border-box}}
.card .t{{font-size:70px;font-weight:900;line-height:1.02}} .card .s{{margin-top:22px;font-size:48px;font-weight:700;line-height:1.12}}
.k{{color:{R}}}
.bub{{position:absolute;background:#FBF8F1;border:5px solid {T};border-radius:40px;font-weight:900;display:flex;align-items:center;justify-content:center}}
'''
def page(n,body):
    open(f'diapo-{n:02d}.html','w').write(f'<!doctype html><html lang="es"><meta charset="utf-8"><style>{CSS}</style><body><div class="b"></div>{body}<div class="a ft">KARATE EMAKI · {n}/7</div></body></html>')
def stamp(x,y,s,rot=-14,t='✓'):
    return f'<div class="sello" style="left:{x}px;top:{y}px;width:{s}px;height:{s}px;font-size:{s*.62}px;transform:rotate({rot}deg)">{t}</div>'
def fig(n,x,y,flip=False,extra=''):
    return f'<div class="fig" style="left:{x}px;top:{y}px;{extra}"><img src="fig/{n}.png" style="{"transform:scaleX(-1)" if flip else ""}"></div>'
CAB='<div class="a cab">En muchos clubes pasa…</div>'
# 1 portada
mini=''.join(f'<div style="position:absolute;left:{60+c*170}px;top:{490+r*170}px;width:160px;height:160px;border:5px solid {T};border-radius:12px;background:#FBF8F1"></div>' for r in range(3) for c in range(3))
page(1,CAB+f'<div class="a h" style="left:60px;top:150px;font-size:150px;width:960px">Bingo del <span class="k">dōjō</span> 2026.</div>'+mini+
 stamp(300,730,300,-22,'✓')+f'<div class="a" style="left:60px;top:1090px;width:540px;font-size:58px;font-weight:800;line-height:1.08">5 casillas: ya eres de los nuestros.</div>'+fig('rotulador',620,600))
# 2 cartón
g=''
stm=''
for i,t in enumerate(CAS):
    x=51+(i%3)*(318+14);y=170+(i//3)*(326+12)
    g+=f'<div class="cell" style="left:{x}px;top:{y}px">{t}</div>'
    if i in(0,2,4): stm+=stamp(x+212,y+250,96,[-12,10,-8][[0,2,4].index(i)])
page(2,CAB+g+stm)
# 3-6 ampliadas
def amp(n,t,s,sx,sy,body):
    page(n,CAB+f'<div class="card" style="top:150px"><div class="t">{t}</div><div class="s">{s}</div></div>'+stamp(sx,sy,180,-14)+body)
amp(3,'Se te olvida el <span class="k">siguiente movimiento.</span>','Y miras al de delante.',820,110,
 fig('duda',620,600)+'<div class="bub" style="left:440px;top:640px;width:150px;height:150px;font-size:110px;color:'+R+'">?</div>')
amp(4,'<span class="k">Zapatillas</span> fuera del tatami.','En el dōjō se entra sin zapatos de calle.',820,110,
 fig('descalzo',620,600)+f'''<svg class="a" style="left:60px;top:1060px" width="520" height="160" viewBox="0 0 520 160"><g transform="translate(0,0)" fill="#FBF8F1" stroke="{T}" stroke-width="7" stroke-linejoin="round"><path d="M14 118 L14 52 Q14 40 28 40 L70 40 Q82 78 120 86 L180 96 Q212 102 212 118Z"/><path d="M8 118 L8 136 Q8 142 16 142 L204 142 Q220 142 220 126 L220 118Z" fill="{T}"/><path d="M86 58 L100 70 M104 66 L118 78 M122 74 L136 86" fill="none"/><path d="M14 80 L52 80" fill="none"/></g><g transform="translate(270,0)" fill="#FBF8F1" stroke="{T}" stroke-width="7" stroke-linejoin="round"><path d="M14 118 L14 52 Q14 40 28 40 L70 40 Q82 78 120 86 L180 96 Q212 102 212 118Z"/><path d="M8 118 L8 136 Q8 142 16 142 L204 142 Q220 142 220 126 L220 118Z" fill="{T}"/><path d="M86 58 L100 70 M104 66 L118 78 M122 74 L136 86" fill="none"/><path d="M14 80 L52 80" fill="none"/></g></svg>''')
amp(5,'Respondes <span class="k">«¡Osu!»</span> sin saber qué.','Osu: sí, haré lo posible.',820,110,
 fig('osu',620,600)+'<div class="bub" style="left:60px;top:660px;width:470px;height:190px;font-size:100px;color:'+R+'">¡Osu!</div>'
 +f'<div class="bub" style="left:130px;top:920px;width:360px;height:140px;font-size:56px;border-style:dashed;border-radius:70px">¿…?</div>')
amp(6,'<span class="k">Otagai ni rei…</span> y te saludas a ti.','Otagai ni rei: saludo entre compañeros.',820,110,
 fig('rei',90,600)+fig('rei',520,600,True,'opacity:.9;')+f'<div class="a" style="left:507px;top:600px;width:6px;height:650px;background:{T}"></div>')
# 7 cierre (5 casillas sueltas, sin línea): cartón mini 3x3 con 5 sellos en línea (diagonal 3 + ... se muestra fila central y columna: 5 casillas en cruz no es línea; usamos fila 1 + fila 2 parcial)
cells=[(r,c) for r in range(3) for c in range(3)]
sel=[(0,0),(0,1),(1,2),(2,0),(2,1)]  # cruz: fila y columna centrales (5 casillas, línea de bingo)
mc=''.join(f'<div style="position:absolute;left:{70+c*150}px;top:{330+r*150}px;width:138px;height:138px;border:5px solid {T};border-radius:10px;background:#FBF8F1"></div>' for r,c in cells)
st=''.join(f'<div class="sello" style="left:{70+c*150+14}px;top:{330+r*150+14}px;width:110px;height:110px;font-size:70px;border-width:9px;transform:rotate({(i*7)%17-8}deg)">✓</div>' for i,(r,c) in enumerate(sel))
page(7,'<div class="a h" style="left:60px;top:70px;font-size:100px;width:960px">Haz captura y <span class="k">tacha</span> tus casillas.</div>'
 +mc+st
 +f'<div class="a" style="left:60px;top:810px;width:520px;font-size:56px;font-weight:800;line-height:1.1">Envíasela a tu compañero de fila.</div>'
 +f'<div class="a" style="left:60px;top:1020px;width:540px;font-size:58px;font-weight:900;color:{R}">¿Cuántas tienes?</div>'
 +f'<div class="a" style="left:60px;top:1120px;font-size:50px;font-weight:700;line-height:1.2;opacity:.8">♡ guarda<br>➤ comparte</div>'
 +fig('senala',620,600))
