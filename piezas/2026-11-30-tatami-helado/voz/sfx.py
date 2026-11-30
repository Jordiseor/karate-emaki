import numpy as np, scipy.signal as sg, scipy.io.wavfile as w
sr=48000; N=int(10*sr); o=np.zeros(N); rng=np.random.default_rng(3)
def add(t,x,g=1):
    i=int(t*sr); x=x[:N-i]; o[i:i+len(x)]+=g*x
def step(d=.09,f=420):
    n=int(d*sr); t=np.arange(n)/sr; x=rng.standard_normal(n); b,a=sg.butter(2,f/(sr/2)); x=sg.lfilter(b,a,x)
    return x*np.exp(-t/(d/4))*1.5 + .6*np.sin(2*np.pi*90*t)*np.exp(-t/.03)
def tap(): return step(.04,2500)*.5
def brr(d=.9):
    n=int(d*sr); t=np.arange(n)/sr; x=rng.standard_normal(n); b,a=sg.butter(2,[300/(sr/2),2200/(sr/2)],'band'); x=sg.lfilter(b,a,x)
    return x*(0.5+0.5*np.sign(np.sin(2*np.pi*22*t)))*np.hanning(n)*.7+.2*np.sin(2*np.pi*(180+15*np.sin(2*np.pi*22*t))*t)*np.hanning(n)
add(1.0,step(),.8); add(.2,brr(.5),.0)
add(1.75,brr(1.1),.45)
for k in range(8): add(3.1+k*.25,step(.07,500+60*(k%2)*5),.55)
add(3.3,brr(.8),.25)
for k in range(7): add(5.1+k*.2,tap(),.6)
for t in (6.9,): 
    tt=np.arange(int(.6*sr))/sr; add(t,(np.sin(2*np.pi*1760*tt)+.5*np.sin(2*np.pi*2637*tt))*np.exp(-tt/.12),.12)
for t in (8.8,9.1): add(t,step(.07),.0)
add(9.5,step(.09),.4)
o/=np.abs(o).max(); o*=.5
w.write('sfx.wav',sr,(np.stack([o,o],1)*32767).astype(np.int16))
