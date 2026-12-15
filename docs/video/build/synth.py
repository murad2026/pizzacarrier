"""Generates the video sound effects and background music (no third-party audio).
Usage: python3 synth.py OUT_DIR MUSIC_SECONDS"""
import numpy as np, wave, sys
SR=48000; out=sys.argv[1]; total=float(sys.argv[2])
rng=np.random.default_rng(7)
def save(name,x):
    x=np.clip(x,-1,1); st=np.stack([x,x],1)
    with wave.open(f"{out}/{name}",'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((st*32767).astype('<i2').tobytes())
def lp(x,a):
    y=np.zeros_like(x); p=0.0
    for i,v in enumerate(x): p+=a*(v-p); y[i]=p
    return y
def whoosh(dur,f0,f1,rise):
    n=int(SR*dur); t=np.arange(n)/SR; noise=rng.standard_normal(n)
    f=np.geomspace(f0,f1,n); a=1-np.exp(-2*np.pi*f/SR); y=np.zeros(n); p=q=0.0
    for i in range(n): p+=a[i]*(noise[i]-p); q+=a[i]*0.35*(p-q); y[i]=p-q
    env=np.sin(np.pi*np.clip(t/dur,0,1))**(1.5 if rise else 2.5)
    if rise: env*=np.clip(t/(dur*0.8),0,1)
    y*=env; return 0.9*y/np.abs(y).max()
save("whoosh_in.wav",whoosh(0.38,400,4500,True)); save("whoosh_out.wav",whoosh(0.32,4000,350,False))
t=np.arange(int(0.45*SR))/SR
save("buzz.wav",2*lp(0.35*np.sign(np.sin(2*np.pi*150*t))*((t<0.14)|((t>0.2)&(t<0.36)))*np.exp(-2*np.mod(t,0.2)),0.2))
t=np.arange(int(1.4*SR))/SR
save("bell.wav",(0.45*np.sin(2*np.pi*1318*t)+0.22*np.sin(2*np.pi*2636*t)+0.12*np.sin(2*np.pi*3952*t)+0.2*np.sin(2*np.pi*1975*t)*np.exp(-3*t))*np.exp(-3.2*t)*np.minimum(1,t*200))
bpm=100; beat=60/bpm; bar=4*beat; n=int(SR*total); t=np.arange(n)/SR; mix=np.zeros(n)
chords=[[60,64,67],[55,59,62],[57,60,64],[53,57,60]]; bass=[36,43,45,41]; mtof=lambda m:440*2**((m-69)/12)
saw=lambda f,tt:2*((tt*f)%1)-1
for b in range(int(np.ceil(total/bar))):
    s=int(b*bar*SR); e=min(n,int((b+1)*bar*SR)); tt=t[s:e]-b*bar
    mix[s:e]+=0.16*np.minimum(1,tt/0.25)*np.exp(-tt*0.25)*sum(saw(mtof(m),tt)+saw(mtof(m)*1.004,tt) for m in chords[b%4])/6
    for k in range(8):
        st=k*beat/2; m=(tt>=st)&(tt<st+beat/2-0.02); u=tt[m]-st; seg=mix[s:e]; seg[m]+=0.32*np.sin(2*np.pi*mtof(bass[b%4])*u)*np.exp(-u*4)
mix=lp(mix,0.18)
for k in range(int(total/beat)):
    st=int(k*beat*SR); u=np.arange(min(int(0.35*SR),n-st))/SR; mix[st:st+len(u)]+=0.55*np.sin(2*np.pi*(45+90*np.exp(-u*30))*u)*np.exp(-u*9)
    if k%2==1:
        u2=np.arange(min(int(0.2*SR),n-st))/SR; mix[st:st+len(u2)]+=0.22*rng.standard_normal(len(u2))*np.exp(-u2*22)
    hs=int((k+0.5)*beat*SR)
    if hs<n:
        u3=np.arange(min(int(0.06*SR),n-hs))/SR; h=rng.standard_normal(len(u3)); h=h-lp(h,0.5); mix[hs:hs+len(u3)]+=0.12*h*np.exp(-u3*60)
fade=np.ones(n); fo=int(1.5*SR); fade[-fo:]=np.linspace(1,0,fo); fi=int(0.3*SR); fade[:fi]=np.linspace(0,1,fi)
save("music.wav",0.8*mix*fade/np.abs(mix).max())
