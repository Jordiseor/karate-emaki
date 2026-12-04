# SFX sintetizados con numpy (sin derechos). Salida: sfx.wav (12 s, estéreo 48 kHz). Sin música: el bucle no tiene cola.
import numpy as np, scipy.signal as sg, scipy.io.wavfile as w
sr=48000; D=12; N=D*sr; o=np.zeros(N); rng=np.random.default_rng(11)
def add(t,x,g=1):
    i=int(t*sr); x=x[:N-i]; o[i:i+len(x)]+=g*x
def tt(d): return np.arange(int(d*sr))/sr
def noise(d,lo,hi):
    b,a=sg.butter(2,[lo/(sr/2),hi/(sr/2)],'band'); return sg.lfilter(b,a,rng.standard_normal(int(d*sr)))
def tela(d=.5): t=tt(d); return noise(d,1500,6000)*np.sin(np.pi*t/d)**1.5
def uy(): t=tt(.16); return np.sin(2*np.pi*(520+380*t/.16)*t)*np.sin(np.pi*t/.16)*.7
def respira(d=1.0): t=tt(d); return noise(d,250,1800)*np.sin(np.pi*t/d)**2*.5
def fup(): t=tt(.18); return (np.sin(2*np.pi*(110-50*t/.18)*t)*np.exp(-t/.05)+.3*noise(.18,200,900)*np.exp(-t/.03))*1.0
def paso(d=.08): t=tt(d); return noise(d,80,500)*np.exp(-t/(d/3))
add(0.25,paso(),.25)
add(1.9,tela(.5),.5); add(2.5,tela(.35),.35)
add(3.1,tela(.5),.4); add(3.75,uy(),.45)
add(5.2,tela(.7),.6); add(6.0,tela(.5),.4)
add(6.9,respira(1.1),.5); add(7.6,paso(),.3)
add(8.45,tela(.35),.4); add(8.5,fup(),.9)
o/=np.abs(o).max()
o[:int(.02*sr)]*=np.linspace(0,1,int(.02*sr)); o[-int(.1*sr):]*=np.linspace(1,0,int(.1*sr))
w.write('sfx.wav',sr,(np.stack([o,o],1)*.5*32767).astype(np.int16))
