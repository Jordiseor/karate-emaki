# SFX y cama musical sintetizados con numpy (sin derechos). Salida: sfx.wav (18 s, estéreo 48 kHz).
import numpy as np, scipy.signal as sg, scipy.io.wavfile as w
sr=48000; D=18; N=D*sr; o=np.zeros(N); rng=np.random.default_rng(7)
def add(t,x,g=1):
    i=int(t*sr); x=x[:N-i]; o[i:i+len(x)]+=g*x
def tt(d): return np.arange(int(d*sr))/sr
def noise(d,lo,hi):
    b,a=sg.butter(2,[lo/(sr/2),hi/(sr/2)],'band'); return sg.lfilter(b,a,rng.standard_normal(int(d*sr)))
def pop(f=520):
    t=tt(.14); return np.sin(2*np.pi*(f+f*1.6*np.exp(-t/.02))*t)*np.exp(-t/.035)
def desinfla(d=.45):
    t=tt(d); f=700*np.exp(-t/.25)+120; return np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-t/.15)*.8+.3*noise(d,800,3000)*np.exp(-t/.1)
def ding():
    t=tt(1.0); return (np.sin(2*np.pi*1568*t)+.5*np.sin(2*np.pi*2349*t))*np.exp(-t/.25)
def paso(d=.09,f=420):
    n=int(d*sr); t=tt(d); b,a=sg.butter(2,f/(sr/2)); x=sg.lfilter(b,a,rng.standard_normal(n)); return x*np.exp(-t/(d/4))*1.5+.6*np.sin(2*np.pi*90*t)*np.exp(-t/.03)
def whoosh(d=.5): t=tt(d); return noise(d,300,2500)*np.sin(np.pi*t/d)**2
def respira(d=1.2): t=tt(d); return noise(d,250,1800)*np.sin(np.pi*t/d)**2*.5
def tragar(): t=tt(.18); return np.sin(2*np.pi*(180-120*t/.18)*t)*np.hanning(len(t))*.6
# burbujas
add(0.05,pop(520),.5); add(4.2,pop(600),.5); add(5.4,pop(450),.5)
add(1.0,respira(1.4),.25); add(4.6,tragar(),.5)
# ding plano 3
add(6.0,ding(),.22)
# levantarse y pasos
add(6.5,whoosh(.5),.35); add(7.3,paso(),.5); add(7.6,paso(.08,380),.4)
# rei plano 4: burbujas se apagan 8,3 / 8,8 / 9,3
for t in (8.3,8.8,9.3): add(t,desinfla(),.4)
add(8.55,whoosh(.55),.28); add(9.4,whoosh(.4),.25)
# plano 5: movimientos (sin música); el kiai lo pone la voz
for k,t in enumerate((10.7,11.1,12.0)): add(t,whoosh(.35),.3)
add(11.0,paso(),.45); add(12.1,paso(.08,380),.4)
# rei corto plano 6
add(13.35,whoosh(.4),.25); add(14.0,respira(1.2),.25)
# plano 7: burbuja vacía
add(15.7,pop(560),.45)
o/=np.abs(o).max(); o*=.5
# cama: acorde suave, solo en 0-6 y 13-18, fundida; silencio 6-8 y 10,5-13
t=np.arange(N)/sr; pad=sum(np.sin(2*np.pi*f*t)*a for f,a in ((130.8,1),(196,.7),(261.6,.5),(329.6,.35)))*(0.8+0.2*np.sin(2*np.pi*.2*t))
env=np.ones(N)
def ventana(a,b,fd=.4): 
    e=np.zeros(N); i,j=int(a*sr),int(b*sr); e[i:j]=1; k=int(fd*sr); e[i:i+k]=np.linspace(0,1,k); e[j-k:j]=np.linspace(1,0,k); return e
env=np.maximum(ventana(0,6),ventana(13,18))
env[:int(.05*sr)]*=np.linspace(0,1,int(.05*sr)); 
# cierre/inicio suaves del bucle: la cama a 0 en los extremos
env[:int(.3*sr)]*=np.linspace(0,1,int(.3*sr)); env[-int(.3*sr):]*=np.linspace(1,0,int(.3*sr))
pad=pad/np.abs(pad).max()*.12*env
o+=pad
w.write('sfx.wav',sr,(np.stack([o,o],1)/np.abs(o).max()*.5*32767).astype(np.int16))
