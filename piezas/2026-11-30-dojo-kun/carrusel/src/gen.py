# Genera diapo-0N.html (1080x1350). Render: render.py
import html
R,T,P='#C8102E','#1A1A1A','#F4EFE6'
def fig(x,y,s=1,bow=0,flip=1,guard=False):
    # silueta plana sin rasgos; (x,y)=pies
    return f'''<g transform="translate({x},{y}) scale({s*flip},{s})" fill="{T}">
<path d="M-26 0 L-10 -170 L10 -170 L26 0 L8 0 L0 -120 L-8 0Z"/>
<g transform="translate(0,-170) rotate({bow})"><path d="M-30 0 Q-34 -70 -22 -118 L22 -118 Q34 -70 30 0Z"/>
<circle cx="0" cy="-148" r="22"/><rect x="-8" y="-128" width="16" height="14"/>
{'<path d="M22 -100 L58 -60 L50 -50 L16 -84Z"/>' if guard else ''}</g></g>'''
def strip(act):  # pergamino partido
    def half(x,w,tit,n,on,lines):
        f=P if on else '#E4DCCB'; st=T if on else '#8a8374'
        ls=''.join(f'<line x1="{x+30}" x2="{x+w-30}" y1="{1180+i*14}" y2="{1180+i*14}" stroke="{st}" stroke-width="3"/>' for i in range(lines)) 
        return f'''<rect x="{x}" y="1110" width="{w}" height="190" rx="10" fill="{f}" stroke="{T}" stroke-width="{7 if on else 3}" {'' if on else 'opacity=".75"'}/>
<text x="{x+w/2}" y="1155" text-anchor="middle" font-size="34" font-weight="900" fill="{R if on else '#8a8374'}">{tit}</text>{ls}'''
    l=act in('L','B'); r=act in('R','B')
    return f'''<rect x="30" y="1128" width="1020" height="154" fill="none"/>
{half(40,490,'PARED · 5',5,l,5)}{half(550,490,'LIBRO · 20',20,r,8)}
<rect x="522" y="1100" width="36" height="210" rx="8" fill="{T}"/>'''
def label(t):
    if t=='Seguro': return f'<rect x="60" y="70" width="190" height="56" rx="28" fill="{T}"/><text x="155" y="109" text-anchor="middle" font-size="30" font-weight="900" fill="{P}">Seguro</text>'
    return f'<rect x="60" y="70" width="270" height="56" rx="28" fill="none" stroke="{T}" stroke-width="4"/><text x="195" y="109" text-anchor="middle" font-size="30" font-weight="900" fill="{T}">Según fuentes</text>'
def page(n,body,act,lab=True):
    svg=f'''<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350" font-family="'Inter',sans-serif">
<rect width="1080" height="1350" fill="{P}"/>
<rect x="14" y="14" width="1052" height="1322" fill="none" stroke="{T}" stroke-width="3"/>
{label('Según fuentes') if lab else ''}{body}{strip(act)}
<text x="1020" y="1334" text-anchor="end" font-size="24" fill="{T}" opacity=".6">{n}/6 · KARATE EMAKI</text></svg>'''
    open(f'diapo-{n:02d}.html','w').write(f'<!doctype html><html lang="es"><meta charset="utf-8"><style>html,body{{margin:0;background:{P}}}svg{{display:block}}</style><body>{svg}</body></html>')
def tx(x,y,t,s,c=T,a='middle',w=900): return f'<text x="{x}" y="{y}" text-anchor="{a}" font-size="{s}" font-weight="{w}" fill="{c}">{t}</text>'
def kanji(t): return f'<text x="540" y="1060" text-anchor="middle" font-size="46" fill="{T}" opacity=".55" font-family="\'Noto Serif CJK JP\',serif">{t}</text>'
# 1
b=tx(540,230,'Muchos dōjō Shotokan:',70)+tx(285,700,'5',300,R)+tx(805,700,'20',300,R)+tx(285,820,'cinco frases',50)+tx(285,885,'en la pared',50)+tx(805,820,'veinte,',50)+tx(805,885,'en el libro',50)
b+=f'<line x1="540" x2="540" y1="330" y2="1060" stroke="{T}" stroke-width="3" stroke-dasharray="4 14"/>'
page(1,b,'B',False)
# 2
b=fig(870,1050,1.5,bow=30).replace('<g transform','<g opacity=".16" transform',1)
b+=tx(540,230,'Dōjō kun',110)
for i,(w) in enumerate(['carácter','fiel','esfuerzo','respeto','autocontrol']):
    y=290+i*120
    b+=f'<rect x="90" y="{y}" width="640" height="96" rx="6" fill="#fffaf0" stroke="{T}" stroke-width="3"/><circle cx="130" cy="{y+48}" r="6" fill="{T}"/>'+tx(170,y+68,w,62,R,'start')
b+=tx(90,1020,'Atribuido a Funakoshi',50,T,'start')
page(2,b,'L')
# 3
b=tx(540,330,'1',300,R)+tx(540,460,'Rei ni hajimari,',72)+tx(540,545,'rei ni owaru.',72)
b+=tx(540,630,'Empieza y acaba: cortesía.',50,T,'middle',700)+kanji('空手道は礼に始まり礼に終る事を忘るな')
b+=fig(540,985,1.0,bow=40)
page(3,b,'R')
# 4
b=tx(540,330,'2',300,R)+tx(540,460,'Karate ni sente nashi.',68)+tx(540,540,'No hay primer ataque.',50,T,'middle',700)+tx(540,620,'No provoques.',56,R)
b+=kanji('空手に先手なし')+fig(250,1030,1.0)+fig(830,1030,1.0,flip=-1)
page(4,b,'R')
# 5
b=tx(540,330,'3',300,R)+tx(540,460,'Karate wa gi no tasuke.',68)+tx(540,540,'El karate apoya la justicia.',52,T,'middle',700)
b+=kanji('空手は義の補け')
b+=f'<g stroke="{T}" stroke-width="8" fill="{T}"><line x1="540" y1="720" x2="540" y2="1000"/><line x1="340" y1="760" x2="740" y2="760"/><rect x="480" y="1000" width="120" height="14"/><line x1="340" y1="760" x2="300" y2="880"/><line x1="340" y1="760" x2="380" y2="880"/><line x1="740" y1="760" x2="700" y2="880"/><line x1="740" y1="760" x2="780" y2="880"/><path d="M290 880 H390 Q380 920 340 920 Q300 920 290 880Z"/><path d="M690 880 H790 Q780 920 740 920 Q700 920 690 880Z"/></g>'
b=b.replace('<line x1="540" y1="720"','<circle cx="540" cy="720" r="16" fill="'+R+'" stroke="none"/><line x1="540" y1="720"')
page(5,b,'R')
# 6
b=tx(540,380,'¿Tu favorito?',110)+tx(540,520,'Coméntalo',86,R)+tx(540,620,'y guárdalo.',86,R)
b+=tx(540,740,'Otros estilos tienen su dōjō kun.',44,T,'middle',700)
b+=f'<path d="M300 830 h120 v150 l-60 -40 l-60 40Z" fill="none" stroke="{T}" stroke-width="8" stroke-linejoin="round"/>'
b+=f'<path d="M660 830 h120 a10 10 0 0 1 10 10 v90 a10 10 0 0 1 -10 10 h-70 l-40 40 v-40 h-10 a10 10 0 0 1 -10 -10 v-90 a10 10 0 0 1 10 -10Z" fill="none" stroke="{T}" stroke-width="8" stroke-linejoin="round"/>'
b+=fig(540,1078,1.0,bow=38).replace('<g transform','<g opacity=".9" transform',1)
page(6,b,'B',False)
